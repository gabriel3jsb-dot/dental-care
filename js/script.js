window.addEventListener("scroll", () => {
  const reveals = document.querySelectorAll(".reveal");

  reveals.forEach((el) => {
    const windowHeight = window.innerHeight;
    const elementTop = el.getBoundingClientRect().top;

   if (elementTop < windowHeight - 100) {
  el.classList.add("active");
} else {
  el.classList.remove("active");
}
  });
});

const menuToggle = document.getElementById("menu-toggle");
const navMenu = document.getElementById("nav-menu");
const overlay = document.getElementById("overlay");

function openMenu() {
  navMenu.classList.add("active");
  overlay.classList.add("active");
}

function closeMenu() {
  navMenu.classList.remove("active");
  overlay.classList.remove("active");
}

menuToggle.addEventListener("click", openMenu);
overlay.addEventListener("click", closeMenu);

document.querySelectorAll("#nav-menu a").forEach(link => {
  link.addEventListener("click", closeMenu);
});
