document.querySelectorAll(".card").forEach(card => {

    let rect;

    let targetX = 0, targetY = 0;
    let currentX = 0, currentY = 0;

    let shadowX = 0, shadowY = 0;
    let currentShadowX = 0, currentShadowY = 0;

    const lerp = (start, end, factor) => start + (end - start) * factor;

    function animate() {

        // 🎯 smooth tilt
        currentX = lerp(currentX, targetX, 0.12);
        currentY = lerp(currentY, targetY, 0.12);

        // 🌫️ smooth shadow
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

        // 🧭 tilt target
        targetX = ((x - centerX) / rect.width) * 12;
        targetY = ((y - centerY) / rect.height) * -12;

        // 🌫️ shadow target
        shadowX = (x - centerX) / 18;
        shadowY = (y - centerY) / 18;

        // 💡 NEW: glowing hotspot position (Apple-style light follow)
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