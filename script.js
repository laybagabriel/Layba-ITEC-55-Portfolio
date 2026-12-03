// Greetings
const hour = new Date().getHours();
let greeting = "Good evening!";
if (hour < 12) greeting = "Good morning!";
else if (hour < 18) greeting = "Good afternoon!";
document.getElementById("greeting").textContent = greeting;

// Mobile menu toggle
const toggle = document.querySelector(".nav-toggle");
const links = document.querySelector(".nav-links");

toggle.addEventListener("click", () => {
    const isOpen = links.classList.toggle("open");
    toggle.setAttribute("aria-expanded", isOpen);
});

// Close the menu after tapping a link
links.querySelectorAll("a").forEach((link) =>
    link.addEventListener("click", () => {
        links.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
    })
);
// fade effect on sections as they scroll
const sections = document.querySelectorAll(".section");
sections.forEach((s) => s.classList.add("reveal"));

const observer = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                observer.unobserve(entry.target);
            }
        });
    },
    { threshold: 0.12 }
);

sections.forEach((s) => observer.observe(s));
// highlight the menu link for the section currently on screen
const navLinks = links.querySelectorAll("a");

function updateActiveLink() {
    let current = "";
    sections.forEach((section) => {
        if (section.getBoundingClientRect().top <= window.innerHeight * 0.4) {
            current = section.id;
        }
    });
    navLinks.forEach((link) => {
        link.classList.toggle("active", link.getAttribute("href") === "#" + current);
    });
}

window.addEventListener("scroll", updateActiveLink, { passive: true });
updateActiveLink();