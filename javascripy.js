const navbar = document.getElementById("navbar");

window.addEventListener("scroll", () => {
    navbar.classList.toggle("scrolled", window.scrollY > 50);
});

const words = [
    "Multimedia Designer",
    "UI/UX Designer",
    "Creative Developer"
];

let wordIndex = 0;
let charIndex = 0;
let currentWord = "";
let isDeleting = false;

const typing = document.getElementById("typing");

function type() {

    currentWord = words[wordIndex];

    if (!isDeleting) {
        typing.textContent = currentWord.substring(0, charIndex++);
    } else {
        typing.textContent = currentWord.substring(0, charIndex--);
    }

    let speed = 100;

    if (!isDeleting && charIndex === currentWord.length + 1) {
        speed = 1500;
        isDeleting = true;
    }

    if (isDeleting && charIndex === 0) {
        isDeleting = false;
        wordIndex = (wordIndex + 1) % words.length;
    }

    setTimeout(type, isDeleting ? 50 : speed);
}

type();

const reveals = document.querySelectorAll(".about, .section-title, .image-card, .about-content, .skill-card");

const observer = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if(entry.isIntersecting){

            entry.target.classList.add("show");

        }

    });

},{
    threshold:0.15
});

reveals.forEach(el=>{

    el.classList.add("hidden");

    observer.observe(el);

});

// PROJECT REVEAL ANIMATION


const projectItems = document.querySelectorAll(
    ".project-card, .video-card, .project-info"
);


const projectObserver = new IntersectionObserver(entries=>{


    entries.forEach(entry=>{


        if(entry.isIntersecting){

            entry.target.classList.add("show");

        }


    });


},{
    threshold:0.2
});



projectItems.forEach(item=>{


    item.classList.add("hidden");


    projectObserver.observe(item);


});

const academicCards = document.querySelectorAll(".academic-card");

academicCards.forEach(card => {

    card.classList.add("hidden");

    observer.observe(card);

});

const timelineItems = document.querySelectorAll(".timeline-item");

timelineItems.forEach(item => {

    item.classList.add("hidden");

    observer.observe(item);

});

const contactItems = document.querySelectorAll(
".contact-card, .social-links, .contact-buttons"
);

contactItems.forEach(item=>{

    item.classList.add("hidden");

    observer.observe(item);

});

