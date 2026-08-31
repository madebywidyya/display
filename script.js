const nav = document.querySelector("nav");
const menuBtn = document.querySelector(".menu-btn");

menuBtn.addEventListener("click", () => {
  nav.classList.toggle("open");
});

document.querySelectorAll("nav a, .scrap-btn").forEach(link => {
  link.addEventListener("click", (e) => {
    const target = link.dataset.target || link.getAttribute("href");
    if (target && target.startsWith("#")) {
      e.preventDefault();
      document.querySelector(target)?.scrollIntoView({ behavior: "smooth" });
      nav.classList.remove("open");
    }
  });
});

document.querySelectorAll(".open-page").forEach(button => {
  button.addEventListener("click", () => {
    button.textContent = "coming soon ♡";
    setTimeout(() => button.textContent = "open page →", 1600);
  });
});

const papers = document.querySelectorAll(".paper");
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
    }
  });
}, { threshold: 0.12 });

papers.forEach(paper => {
  paper.classList.add("reveal");
  observer.observe(paper);
});
