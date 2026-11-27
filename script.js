
// Mobile Navigation

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.setAttribute("aria-expanded", "false");

menuBtn.addEventListener("click", () => {
    const opened = navLinks.classList.toggle("open");

    menuBtn.setAttribute("aria-expanded", opened);

    menuBtn.innerHTML = opened
        ? '<i class="fa-solid fa-xmark"></i>'
        : '<i class="fa-solid fa-bars"></i>';
});

document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        menuBtn.setAttribute("aria-expanded", "false");
        menuBtn.innerHTML = '<i class="fa-solid fa-bars"></i>';
    });
});


// Typing Animation

const words = [
    "Networking",
    "Network Security",
    "IT Infrastructure",
    "Software Development"
];

const typing = document.getElementById("typing");

let wordIndex = 0;
let charIndex = 0;
let deleting = false;

function typeEffect() {

    const currentWord = words[wordIndex];

    if (deleting) {
        charIndex--;
    } else {
        charIndex++;
    }

    typing.textContent = currentWord.substring(0, charIndex);

    let speed = deleting ? 50 : 100;

    if (!deleting && charIndex === currentWord.length) {
        deleting = true;
        speed = 1800;
    }

    else if (deleting && charIndex === 0) {
        deleting = false;
        wordIndex = (wordIndex + 1) % words.length;
        speed = 400;
    }

    setTimeout(typeEffect, speed);
}

const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;

if (!reducedMotion) {
    typeEffect();
}


// Scroll Animation

if (!reducedMotion && "IntersectionObserver" in window) {

    const cards = document.querySelectorAll(".card");

    const observer = new IntersectionObserver(entries => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                observer.unobserve(entry.target);
            }

        });

    }, {
        threshold: 0.1
    });

    cards.forEach(card => {
        card.classList.add("reveal");
        observer.observe(card);
    });
}


// Certificate Image Viewer

const imageViewer = document.getElementById("imageViewer");
const viewerImage = document.getElementById("viewerImage");
const closeViewer = document.getElementById("closeViewer");

document.querySelectorAll(".certificate img").forEach(img => {

    img.tabIndex = 0;

    function openImage() {

        if (img.naturalWidth === 0) {
            return;
        }

        viewerImage.src = img.src;
        viewerImage.alt = img.alt;

        imageViewer.showModal();
    }

    img.addEventListener("click", openImage);

    img.addEventListener("keydown", event => {
        if (event.key === "Enter") {
            openImage();
        }
    });

});

closeViewer.addEventListener("click", () => {
    imageViewer.close();
});

imageViewer.addEventListener("click", event => {

    if (event.target === imageViewer) {
        imageViewer.close();
    }

});


// Scroll To Top

const scrollTopBtn = document.getElementById("scrollTop");

window.addEventListener("scroll", () => {

    scrollTopBtn.classList.toggle(
        "show",
        window.scrollY > 400
    );

});

scrollTopBtn.addEventListener("click", () => {

    window.scrollTo({
        top: 0,
        behavior: reducedMotion ? "auto" : "smooth"
    });

});


// Active Navigation Link

const sections = document.querySelectorAll("section[id]");
const links = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {

    let current = "home";

    sections.forEach(section => {

        if (window.scrollY >= section.offsetTop - 150) {
            current = section.id;
        }

    });

    links.forEach(link => {

        link.classList.toggle(
            "active",
            link.getAttribute("href") === "#" + current
        );

    });

});


// Automatic Copyright Year

document.getElementById("year").textContent =
    new Date().getFullYear();
