/* =========================================================
   EDITLAB MAIN SCRIPT (REWRITTEN + FIXED)
   ========================================================= */

/* ================= CARD 3D SYSTEM ================= */

document.querySelectorAll(".card").forEach(card => {

    let rect;

    let targetX = 0, targetY = 0;
    let currentX = 0, currentY = 0;

    let shadowX = 0, shadowY = 0;
    let currentShadowX = 0, currentShadowY = 0;

    const lerp = (start, end, factor) => start + (end - start) * factor;

    function animate() {

        currentX = lerp(currentX, targetX, 0.12);
        currentY = lerp(currentY, targetY, 0.12);

        currentShadowX = lerp(currentShadowX, shadowX, 0.12);
        currentShadowY = lerp(currentShadowY, shadowY, 0.12);

        card.style.transform = `
            perspective(900px)
            rotateX(${currentY}deg)
            rotateY(${currentX}deg)
            translateY(-6px)
        `;

        card.style.boxShadow = `
            ${-currentShadowX}px ${-currentShadowY}px 30px rgba(0,0,0,0.45),
            0 12px 30px rgba(0,0,0,0.35),
            inset 0 1px 0 rgba(255,255,255,0.05)
        `;

        requestAnimationFrame(animate);
    }

    card.addEventListener("mousemove", (e) => {

        rect = card.getBoundingClientRect();

        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        targetX = ((x - centerX) / rect.width) * 12;
        targetY = ((y - centerY) / rect.height) * -12;

        shadowX = (x - centerX) / 18;
        shadowY = (y - centerY) / 18;

        card.style.setProperty("--x", `${(x / rect.width) * 100}%`);
        card.style.setProperty("--y", `${(y / rect.height) * 100}%`);
    });

    card.addEventListener("mouseleave", () => {
        targetX = 0;
        targetY = 0;
        shadowX = 0;
        shadowY = 0;
    });

    animate();
});


/* ================= LESSON SYSTEM ================= */

const modal = document.getElementById("lessonModal");
const modalTitle = document.getElementById("modalTitle");
const modalText = document.getElementById("modalText");
const closeBtn = document.getElementById("closeModal");

const prevBtn = document.getElementById("prevLesson");
const nextBtn = document.getElementById("nextLesson");

const modalContent = document.querySelector(".modal-content");

const lessons = [
    {
        title: "Cuts & Trimming",
        content: "Cutting is the foundation of editing. Use cuts to remove mistakes and keep clips clean and engaging."
    },
    {
        title: "Transitions",
        content: "Transitions help move between clips smoothly. Don’t overuse them — clean cuts are often better."
    },
    {
        title: "Changing Size",
        content: "Resize clips to fit your frame. Use scaling carefully to avoid quality loss."
    }
];

let currentIndex = 0;


/* ================= NAV BUTTON STATE ================= */

function updateNavButtons() {
    const atStart = currentIndex === 0;
    const atEnd = currentIndex === lessons.length - 1;

    prevBtn.disabled = atStart;
    nextBtn.disabled = atEnd;

    prevBtn.style.opacity = atStart ? "0.3" : "1";
    nextBtn.style.opacity = atEnd ? "0.3" : "1";

    prevBtn.style.pointerEvents = atStart ? "none" : "auto";
    nextBtn.style.pointerEvents = atEnd ? "none" : "auto";
}


/* ================= SWIPE SYSTEM ================= */

function setTransform(x, scale = 1, scaleY = 1, rotate = 0, opacity = 1, blur = 0) {
    modalContent.style.transform =
        `translateX(${x}px) scale(${scale}, ${scaleY}) rotateY(${rotate}deg)`;

    modalContent.style.opacity = opacity;
    modalContent.style.filter = `blur(${blur}px)`;
}

function swipe(direction, updateContent) {

    modalContent.style.transition =
        "transform 0.18s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.18s ease, filter 0.18s ease";

    setTransform(direction * 160, 1.15, 0.9, direction * -10, 0.3, 3);

    modalContent.getBoundingClientRect();

    requestAnimationFrame(() => {

        updateContent();

        modalContent.style.transition = "none";

        setTransform(direction * -100, 1.08, 0.95, direction * 6, 0.2, 2);

        modalContent.getBoundingClientRect();

        requestAnimationFrame(() => {

            modalContent.style.transition =
                "transform 0.42s cubic-bezier(0.16, 1.25, 0.3, 1), opacity 0.35s ease, filter 0.35s ease";

            setTransform(0, 1, 1, 0, 1, 0);

            updateNavButtons();
        });
    });
}


/* ================= LESSON CONTROL ================= */

function resetLessonModal() {
    modalContent.style.transition = "none";
    modalContent.style.transform = "translateX(0px) scale(1) rotateY(0deg)";
    modalContent.style.opacity = "1";
    modalContent.style.filter = "blur(0px)";
}

function openLesson(index) {
    modalTitle.textContent = lessons[index].title;
    modalText.textContent = lessons[index].content;
}


/* ================= CARD CLICK ================= */

document.querySelectorAll(".card").forEach((card, index) => {

    card.addEventListener("click", () => {

        currentIndex = index;
        modal.classList.remove("hidden");

        resetLessonModal();
        openLesson(currentIndex);
        updateNavButtons();
    });
});


/* ================= NAVIGATION ================= */

nextBtn.addEventListener("click", () => {
    if (currentIndex >= lessons.length - 1) return;

    currentIndex++;

    swipe(1, () => openLesson(currentIndex));
});

prevBtn.addEventListener("click", () => {
    if (currentIndex <= 0) return;

    currentIndex--;

    swipe(-1, () => openLesson(currentIndex));
});

closeBtn.addEventListener("click", () => {
    modal.classList.add("hidden");
});


/* ================= NAV POPUPS ================= */

const navModal = document.getElementById("navModal");
const navModalTitle = document.getElementById("navModalTitle");
const navModalText = document.getElementById("navModalText");
const closeNavModal = document.getElementById("closeNavModal");

const navHome = document.getElementById("navHome");
const navLessons = document.getElementById("navLessons");
const navAbout = document.getElementById("navAbout");

function openNavPopup(type) {

    const data = {
        home: {
            title: "Home",
            text: "Welcome to EditLab — a clean, interactive learning space for video editing basics."
        },
        lessons: {
            title: "Lessons",
            text: "Click the cards on the page to open interactive lessons with animations and navigation."
        },
        about: {
            title: "About EditLab",
            text: "EditLab was created by DangerEditz. The goal is simple: make video editing easy, visual, and fun."
        }
    };

    navModalTitle.textContent = data[type].title;
    navModalText.textContent = data[type].text;

    navModal.classList.remove("hidden");
}

navHome.addEventListener("click", () => openNavPopup("home"));
navLessons.addEventListener("click", () => openNavPopup("lessons"));
navAbout.addEventListener("click", () => openNavPopup("about"));

closeNavModal.addEventListener("click", () => {
    navModal.classList.add("hidden");
});


/* ================= CLICK OUTSIDE / ESC ================= */

window.addEventListener("click", (e) => {
    if (e.target === modal) modal.classList.add("hidden");
    if (e.target === navModal) navModal.classList.add("hidden");
});

document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
        modal.classList.add("hidden");
        navModal.classList.add("hidden");
        settingsPanel.classList.add("hidden");
    }
});


/* ================= PROGRESS SYSTEM ================= */

const progressBar = document.querySelector(".progress-bar");
const cards = document.querySelectorAll(".card");

let visitedCards = new Set();

cards.forEach((card, index) => {

    if (!card.dataset.id) card.dataset.id = index;

    card.addEventListener("click", () => {
        visitedCards.add(card.dataset.id);
        updateProgress();
        localStorage.setItem("visitedCards", JSON.stringify([...visitedCards]));
    });
});

const saved = JSON.parse(localStorage.getItem("visitedCards") || "[]");
visitedCards = new Set(saved);

function updateProgress() {
    const percent = (visitedCards.size / cards.length) * 100;
    progressBar.style.width = percent + "%";
}

updateProgress();


/* ================= SETTINGS SYSTEM (FIXED) ================= */

const settingsBtn = document.querySelector(".nav-settings-btn");
const settingsPanel = document.getElementById("settingsPanel");

const accentPicker = document.getElementById("accentPicker");
const glowToggle = document.getElementById("glowToggle");
const resetBtn = document.querySelector(".reset-btn");

/* toggle panel */
settingsBtn?.addEventListener("click", () => {
    settingsPanel.classList.toggle("hidden");
});

/* accent */
const savedAccent = localStorage.getItem("accent");

if (savedAccent) {
    document.documentElement.style.setProperty("--accent", savedAccent);
    accentPicker.value = savedAccent;
} else {
    accentPicker.value = "#4da3ff";
}

accentPicker?.addEventListener("input", (e) => {
    document.documentElement.style.setProperty("--accent", e.target.value);
    localStorage.setItem("accent", e.target.value);
});

/* glow */
const glowState = localStorage.getItem("glow");

if (glowState === "off") {
    document.body.classList.add("no-glow");
    glowToggle.checked = false;
} else {
    glowToggle.checked = true;
}

glowToggle?.addEventListener("change", () => {
    if (glowToggle.checked) {
        document.body.classList.remove("no-glow");
        localStorage.setItem("glow", "on");
    } else {
        document.body.classList.add("no-glow");
        localStorage.setItem("glow", "off");
    }
});

/* reset */
resetBtn?.addEventListener("click", () => {

    localStorage.removeItem("accent");
    localStorage.removeItem("glow");
    localStorage.removeItem("visitedCards");

    document.documentElement.style.setProperty("--accent", "#4da3ff");
    document.body.classList.remove("no-glow");

    accentPicker.value = "#4da3ff";
    glowToggle.checked = true;

    visitedCards.clear();
    updateProgress();

    alert("Settings reset!");
});