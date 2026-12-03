
function openSurprise() {

    // Hide the home screen
    document.getElementById("home-screen").classList.add("hidden");

    // Show the love letter screen
    document.getElementById("letter-screen").classList.remove("hidden");

    // Start floating hearts
    startHearts();

    // Start romantic background music
    const music = document.getElementById("bg-music");

    music.volume = 0.4;

    music.play().catch(error => {
        console.log("Music playback needs user interaction.");
    });

    // Scroll to top
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}


// FLOATING HEARTS

function startHearts() {

    const container = document.getElementById("floating-hearts");

    const heartSymbols = ["❤️", "💕", "💗", "💖", "💘", "💞"];

    setInterval(() => {

        const heart = document.createElement("div");

        heart.classList.add("floating-heart");

        heart.innerHTML = heartSymbols[
            Math.floor(Math.random() * heartSymbols.length)
        ];

        heart.style.left = Math.random() * 100 + "vw";

        heart.style.fontSize = (15 + Math.random() * 25) + "px";

        heart.style.animationDuration = (5 + Math.random() * 5) + "s";

        container.appendChild(heart);

        setTimeout(() => {
            heart.remove();
        }, 10000);

    }, 500);
}

/* OPEN THE HANDWRITTEN LOVE LETTER */

function openLoveLetter() {
    document.getElementById("love-letter-popup")
        .classList.remove("hidden");

    document.body.style.overflow = "hidden";
}

/* CLOSE THE LOVE LETTER */

function closeLoveLetter() {
    document.getElementById("love-letter-popup")
        .classList.add("hidden");

    document.body.style.overflow = "auto";
}

/* REVEAL THE SECRET SURPRISE */

function revealSecret() {
    const secret = document.getElementById("secret-content");

    secret.classList.remove("hidden");

    // Make the surprise heart disappear after clicking
    document.querySelector(".secret-heart").style.display = "none";

    // Create a burst of floating hearts
    for (let i = 0; i < 25; i++) {
        createSurpriseHeart();
    }

    // Scroll to the surprise
    setTimeout(() => {
        secret.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
    }, 300);
}

/* SURPRISE HEART ANIMATION */

function createSurpriseHeart() {
    const heart = document.createElement("div");

    heart.innerHTML = ["❤️", "💗", "💕", "💖"][
        Math.floor(Math.random() * 4)
    ];

    heart.style.position = "fixed";
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.top = Math.random() * 100 + "vh";
    heart.style.fontSize = "25px";
    heart.style.pointerEvents = "none";
    heart.style.zIndex = "200";
    heart.style.transition = "all 2s ease";

    document.body.appendChild(heart);

    setTimeout(() => {
        heart.style.transform =
            "translateY(-200px) scale(1.5)";
        heart.style.opacity = "0";
    }, 100);

    setTimeout(() => {
        heart.remove();
    }, 2200);
}