const header = document.getElementById("header");
const menuIcon = document.getElementById("menu-icon");
const menuIsClosedIcon = document.getElementById("menu-is-closed-icon");
const menuIsOpenIcon = document.getElementById("menu-is-open-icon");
const mobileMenu = document.getElementById("menu")

menuIsOpenIcon.classList.add("js-hidden-toggle-menu");
mobileMenu.classList.add("js-hidden-toggle-menu");

menuIcon.addEventListener("click", function() {
  header.classList.toggle("js-colours-toggle-menu");
  menuIsClosedIcon.classList.toggle("js-hidden-toggle-menu");
  menuIsOpenIcon.classList.toggle("js-hidden-toggle-menu");
  mobileMenu.classList.toggle("js-hidden-toggle-menu");
});
