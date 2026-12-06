
/* =========================
   NAVBAR SCROLL EFFECT
========================= */

const navbar = document.getElementById("navbar");

if (navbar) {

    function updateNavbar() {

        if (window.scrollY > 50) {
            navbar.classList.add("scrolled");
        } else {
            navbar.classList.remove("scrolled");
        }

    }

    window.addEventListener("scroll", updateNavbar, {
        passive: true
    });

    updateNavbar();

}


/* =========================
   TYPING ANIMATION
========================= */

const typing = document.getElementById("typing");

const words = [
    "Multimedia Designer",
    "UI/UX Designer",
    "Creative Developer"
];

if (typing) {

    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    function typeEffect() {

        const currentWord = words[wordIndex];

        if (isDeleting) {

            charIndex--;

        } else {

            charIndex++;

        }

        typing.textContent = currentWord.substring(0, charIndex);

        let speed = isDeleting ? 50 : 100;

        // Pause after completing a word
        if (!isDeleting && charIndex === currentWord.length) {

            speed = 1500;
            isDeleting = true;

        }

        // Move to the next word
        else if (isDeleting && charIndex === 0) {

            isDeleting = false;

            wordIndex++;

            if (wordIndex >= words.length) {
                wordIndex = 0;
            }

            speed = 400;

        }

        setTimeout(typeEffect, speed);

    }

    typeEffect();

}


/* =========================
   SCROLL REVEAL ANIMATION
========================= */

const revealElements = document.querySelectorAll(

    ".about, " +
    ".section-title, " +
    ".image-card, " +
    ".about-content, " +
    ".skill-card, " +
    ".project-card, " +
    ".video-card, " +
    ".project-info, " +
    ".academic-card, " +
    ".timeline-item, " +
    ".contact-card, " +
    ".social-links, " +
    ".contact-buttons"

);

if ("IntersectionObserver" in window) {

    const observer = new IntersectionObserver(

        (entries, observer) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("show");

                    observer.unobserve(entry.target);

                }

            });

        },

        {
            threshold: 0.12
        }

    );

    revealElements.forEach(element => {

        element.classList.add("hidden");

        observer.observe(element);

    });

} else {

    // Keep content visible on browsers
    // that do not support IntersectionObserver.

    revealElements.forEach(element => {

        element.classList.add("show");

    });

}


/* =========================
   MOBILE NAVIGATION
========================= */

const navLinks = document.querySelectorAll(".nav-links a");

navLinks.forEach(link => {

    link.addEventListener("click", () => {

        navLinks.forEach(item => {

            item.classList.remove("active");

        });

        link.classList.add("active");

    });

});


/* =========================
   CURRENT YEAR
========================= */

const footerYear = document.querySelector("footer");

if (footerYear) {

    const yearText = footerYear.querySelector("p:nth-child(2)");

    if (yearText) {

        yearText.textContent =
            `© ${new Date().getFullYear()} All Rights Reserved`;

    }

}
