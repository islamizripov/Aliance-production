const navbar = document.querySelector(".navbar");
const logoUse = document.querySelector(".header-logo use"); // <- правильный селектор

window.addEventListener("scroll", () => {
  const scrolled = window.scrollY > 1;

  navbar.classList.toggle("navbar-light", scrolled);

  if (scrolled) {
    logoUse.setAttribute("href", "img/sprite.svg#logo-light");
  } else {
    logoUse.setAttribute("href", "img/sprite.svg#logo");
  }
});
