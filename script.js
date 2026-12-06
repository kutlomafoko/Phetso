
/* ==================================
   FLOWER SURPRISE
================================== */

const petalContainer = document.getElementById("petal-container");
const particleContainer = document.getElementById("particle-container");
const butterflyContainer = document.getElementById("butterfly-container");
const heartContainer = document.getElementById("heart-container");

const revealBtn = document.getElementById("revealBtn");
const message = document.getElementById("message");

const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;


/* ==================================
   FALLING PETALS
================================== */

function createPetal() {

    const petal = document.createElement("div");

    petal.className = "petal";

    const flowers = ["✿", "❀", "✾", "❋"];

    petal.textContent =
        flowers[Math.floor(Math.random() * flowers.length)];

    petal.style.left = Math.random() * 100 + "vw";

    petal.style.fontSize =
        (12 + Math.random() * 18) + "px";

    const duration = 7 + Math.random() * 7;

    petal.style.animationDuration = duration + "s";

    petalContainer.appendChild(petal);

    setTimeout(() => petal.remove(), duration * 1000);
}


/* ==================================
   GLOWING PARTICLES
================================== */

function createParticle() {

    const particle = document.createElement("div");

    particle.className = "particle";

    particle.style.left = Math.random() * 100 + "vw";
    particle.style.top = Math.random() * 100 + "vh";

    particle.style.animationDelay =
        Math.random() * 5 + "s";

    particleContainer.appendChild(particle);
}


/* ==================================
   FLYING BUTTERFLIES
================================== */

function createButterfly() {

    const butterfly = document.createElement("div");

    butterfly.className = "butterfly";

    butterfly.textContent = "🦋";

    butterfly.style.left = Math.random() * 75 + "vw";
    butterfly.style.top = Math.random() * 65 + "vh";

    butterfly.style.animationDelay =
        Math.random() * -10 + "s";

    butterflyContainer.appendChild(butterfly);
}


/* ==================================
   FLOATING HEARTS
================================== */

function createHeart() {

    const heart = document.createElement("div");

    heart.className = "floating-heart";

    const hearts = ["💜", "♡", "♥"];

    heart.textContent =
        hearts[Math.floor(Math.random() * hearts.length)];

    heart.style.left = Math.random() * 100 + "vw";

    const duration = 5 + Math.random() * 4;

    heart.style.animationDuration = duration + "s";

    heartContainer.appendChild(heart);

    setTimeout(() => heart.remove(), duration * 1000);
}


/* ==================================
   HEART BURST
================================== */

function heartBurst() {

    for (let i = 0; i < 18; i++) {

        const heart = document.createElement("div");

        heart.className = "floating-heart";
        heart.textContent = "💜";

        heart.style.left =
            (35 + Math.random() * 30) + "vw";

        heart.style.bottom = "25%";

        heart.style.fontSize =
            (15 + Math.random() * 20) + "px";

        const duration = 2 + Math.random() * 2;

        heart.style.animationDuration = duration + "s";

        heartContainer.appendChild(heart);

        setTimeout(() => heart.remove(), duration * 1000);
    }
}


/* ==================================
   OPEN THE SPECIAL MESSAGE
================================== */

revealBtn.addEventListener("click", () => {

    const opened = message.classList.toggle("revealed");

    if (opened) {

        revealBtn.innerHTML = "Your Surprise Is Open ♡";

        heartBurst();

        message.scrollIntoView({
            behavior: reducedMotion ? "auto" : "smooth",
            block: "center"
        });

    } else {

        revealBtn.innerHTML =
            'Open Your Surprise <span>✧</span>';

    }

});


/* ==================================
   START ANIMATIONS
================================== */

if (!reducedMotion) {

    // Initial flower petals
    for (let i = 0; i < 18; i++) {
        createPetal();
    }

    // Continuous falling petals
    setInterval(createPetal, 650);

    // Glowing particles
    for (let i = 0; i < 30; i++) {
        createParticle();
    }

    // Butterflies
    for (let i = 0; i < 4; i++) {
        createButterfly();
    }

    // Floating hearts
    setInterval(createHeart, 2500);

}

