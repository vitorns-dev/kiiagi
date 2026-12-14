const header = document.querySelector(".header");
const botaoMenu = document.querySelector(".header__toggle");

botaoMenu.addEventListener("click", function () {
  header.classList.toggle("aberto");
});
