// NEXORA | Interactive elements
const menuToggle = document.querySelector("#menuToggle");
const navLinks = document.querySelector("#navLinks");

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.textContent = isOpen ? "×" : "☰";
});

document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.textContent = "☰";
  });
});

// Simple testimonial carousel for small screens and desktop.
const reviewGrid = document.querySelector("#reviewGrid");
const nextReview = document.querySelector("#nextReview");
const prevReview = document.querySelector("#prevReview");
let reviewIndex = 0;

function rotateReviews(direction) {
  const cards = [...reviewGrid.children];
  reviewIndex = (reviewIndex + direction + cards.length) % cards.length;
  cards.forEach((card, index) => {
    card.style.order = String((index - reviewIndex + cards.length) % cards.length);
  });
}
nextReview.addEventListener("click", () => rotateReviews(1));
prevReview.addEventListener("click", () => rotateReviews(-1));

// Update active navigation link while scrolling.
const sections = document.querySelectorAll("main section[id], header[id]");
const navItems = document.querySelectorAll(".nav-links a");
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      navItems.forEach((item) => {
        item.classList.toggle("active", item.getAttribute("href") === `#${entry.target.id}`);
      });
    }
  });
}, { rootMargin: "-35% 0px -55% 0px" });
sections.forEach((section) => observer.observe(section));
