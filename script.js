
const menu = document.getElementById("menu");
const navLinks = document.getElementById("navLinks");

// Mobile navigation
menu.addEventListener("click", () => {
    navLinks.classList.toggle("show");

    menu.textContent = navLinks.classList.contains("show")
        ? "✕"
        : "☰";
});

// Close menu after clicking a link
document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("show");
        menu.textContent = "☰";
    });
});

// Reveal animation on scroll
const revealItems = document.querySelectorAll(
    ".section, .project, .skill, .contact"
);

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.15
});

revealItems.forEach(item => {
    item.classList.add("reveal");
    observer.observe(item);
});

// Active navigation
const allSections = document.querySelectorAll("section[id]");
const allLinks = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {
    let current = "";

    allSections.forEach(section => {
        if (window.scrollY >= section.offsetTop - 180) {
            current = section.id;
        }
    });

    allLinks.forEach(link => {
        link.classList.toggle(
            "active",
            link.getAttribute("href") === "#" + current
        );
    });
});

console.log("Welcome to Sneha's Portfolio!");
