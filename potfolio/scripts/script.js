document.addEventListener('DOMContentLoaded', function() {
  const burgerMenu = document.querySelector('.burger__menu');
  const mainMenu = document.querySelector('.header__links-list');

  burgerMenu.addEventListener('click', function() {
    burgerMenu.classList.toggle('active');
    mainMenu.classList.toggle('active');
  });
});