
/* SMOOTH SCROLL */
function scrollToSection(id) {
  const el = document.getElementById(id);
  if (el) {
    el.scrollIntoView({ behavior: "smooth" });
  }
}

/* STICKY HEADER */
window.addEventListener("scroll", () => {
  const header = document.getElementById("header");
  if (header) {
    header.classList.toggle("scrolled", window.scrollY > 50);
  }
});

/* ACTIVE LINK HIGHLIGHT (FIXED & IMPROVED) */
window.addEventListener("scroll", () => {
  const links = document.querySelectorAll(".nav-links a");

  links.forEach(link => {
    const section = document.querySelector(link.getAttribute("href"));

    if (!section) return;

    const scrollPos = window.scrollY + 120;

    if (
      section.offsetTop <= scrollPos &&
      section.offsetTop + section.offsetHeight > scrollPos
    ) {
      link.classList.add("active-link");
    } else {
      link.classList.remove("active-link");
    }
  });
});

/* TYPING EFFECT (STABLE VERSION) */
const text = ["Business Analyst", "Project Manager", "Data Enthusiast"];
let i = 0;
let j = 0;
let isDeleting = false;

function type() {
  const typing = document.getElementById("typing");
  if (!typing) return;

  const current = text[i];

  typing.textContent = current.substring(0, j);

  if (!isDeleting) {
    j++;
  } else {
    j--;
  }

  let speed = isDeleting ? 60 : 100;

  if (!isDeleting && j === current.length) {
    isDeleting = true;
    speed = 1000;
  }

  if (isDeleting && j === 0) {
    isDeleting = false;
    i = (i + 1) % text.length;
  }

  setTimeout(type, speed);
}

type();

/* DARK MODE TOGGLE (SAFE VERSION) */
const toggle = document.getElementById("darkModeToggle");

if (toggle) {
  toggle.addEventListener("click", () => {
    document.body.classList.toggle("dark");
  });
}
