document.addEventListener('DOMContentLoaded', function() {
  const burgerMenu = document.querySelector('.burger__menu');
  const mainMenu = document.querySelector('.header__nav');
  const navLinks = document.querySelectorAll('.header__link');
  const body = document.querySelector('body');

  burgerMenu.addEventListener('click', function() {
    burgerMenu.classList.toggle('active');
    mainMenu.classList.toggle('active');

      if (burgerMenu.classList.contains('active')) {
      body.classList.add('no-scroll');
    } else {
      body.classList.remove('no-scroll');
    }
  });

  navLinks.forEach(link => {
    link.addEventListener('click', function(event) {
      mainMenu.classList.remove('active');
      burgerMenu.classList.remove('active');
      body.classList.remove('no-scroll');
    });
  });
});