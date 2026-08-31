const menuButton = document.querySelector(".menu-button");
const mobileMenu = document.querySelector(".mobile-menu");
const mobileClose = document.querySelector(".mobile-close");

const mobileLinks = document.querySelectorAll(".mobile-menu a");


function openMenu() {

  mobileMenu.classList.add("active");

  document.body.style.overflow = "hidden";

}


function closeMenu() {

  mobileMenu.classList.remove("active");

  document.body.style.overflow = "";

}


menuButton.addEventListener("click", openMenu);

mobileClose.addEventListener("click", closeMenu);


mobileLinks.forEach(link => {

  link.addEventListener("click", closeMenu);

});


document.addEventListener("keydown", event => {

  if (event.key === "Escape") {

    closeMenu();

  }

});


/* ================= SCROLL REVEAL ================= */

const revealElements = document.querySelectorAll(
  ".project-card, .stack-category, .process-item, .about-text, .contact-box"
);


const observer = new IntersectionObserver(
  entries => {

    entries.forEach(entry => {

      if (entry.isIntersecting) {

        entry.target.classList.add("visible");

        observer.unobserve(entry.target);

      }

    });

  },
  {
    threshold: 0.08
  }
);


revealElements.forEach(element => {

  element.classList.add("reveal");

  observer.observe(element);

});


/* ================= CURRENT YEAR ================= */

const yearElement = document.querySelector(".footer-container p");

if (yearElement) {

  yearElement.innerHTML =
    `© ${new Date().getFullYear()} Gustavo.dev`;

}