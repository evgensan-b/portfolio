document.addEventListener('DOMContentLoaded', function() {
  const burgerMenu = document.querySelector('.burger__menu');
  const mainMenu = document.querySelector('.header__nav');

  burgerMenu.addEventListener('click', function() {
    burgerMenu.classList.toggle('active');
    mainMenu.classList.toggle('active');
  });
});

// document.addEventListener('DOMContentLoaded', function() {
//   const burgerMenu = document.querySelector('.burger__menu');
//   const nav = document.querySelector('.nav');
//   const body = document.body;
//   const headerLinks = document.querySelectorAll('.header__link');
  
//   // Функция плавной прокрутки к якорю
//   function smoothScrollToAnchor(event) {
//     event.preventDefault();
    
//     const targetId = this.getAttribute('href');
//     const targetElement = document.querySelector(targetId);
    
//     if (targetElement) {
//       const headerHeight = document.querySelector('header')?.offsetHeight || 0;
//       const targetPosition = targetElement.offsetTop - headerHeight;
      
//       window.scrollTo({
//         top: targetPosition,
//         behavior: 'smooth'
//       });
//     }
//   }
  
//   // Функция открытия меню
//   function openMenu() {
//     burgerMenu.classList.add('active');
//     nav.classList.add('active');
//     body.classList.add('no-scroll');
    
//     // Добавляем обработчик для закрытия по клику вне меню
//     setTimeout(() => {
//       document.addEventListener('click', handleClickOutside);
//     }, 100);
//   }
  
//   // Функция закрытия меню
//   function closeMenu() {
//     burgerMenu.classList.remove('active');
//     nav.classList.remove('active');
//     body.classList.remove('no-scroll');
    
//     // Убираем обработчик
//     document.removeEventListener('click', handleClickOutside);
//   }
  
//   // Функция переключения меню
//   function toggleMenu() {
//     if (nav.classList.contains('active')) {
//       closeMenu();
//     } else {
//       openMenu();
//     }
//   }
  
//   // Закрытие меню при клике вне области
//   function handleClickOutside(event) {
//     const isClickInsideNav = nav.contains(event.target);
//     const isClickOnBurger = burgerMenu.contains(event.target);
    
//     if (!isClickInsideNav && !isClickOnBurger) {
//       closeMenu();
//     }
//   }
  
//   // Закрытие меню при клике на ссылку
//   function handleLinkClick(event) {
//     if (window.innerWidth <= 768) {
//       // Плавное закрытие меню перед прокруткой
//       closeMenu();
//     }
    
//     // Плавная прокрутка к якорю
//     smoothScrollToAnchor.call(this, event);
//   }
  
//   // Инициализация событий
//   burgerMenu.addEventListener('click', function(event) {
//     event.stopPropagation();
//     toggleMenu();
//   });
  
//   // Обработчики для ссылок
//   headerLinks.forEach(link => {
//     link.addEventListener('click', handleLinkClick);
//   });
  
//   // Закрытие меню при нажатии Escape
//   document.addEventListener('keydown', function(event) {
//     if (event.key === 'Escape' && nav.classList.contains('active')) {
//       closeMenu();
//     }
//   });
  
//   // Автоматическое закрытие меню при ресайзе
//   window.addEventListener('resize', function() {
//     if (window.innerWidth > 768 && nav.classList.contains('active')) {
//       closeMenu();
//     }
//   });
  
//   // Предотвращаем всплытие события клика внутри меню
//   nav.addEventListener('click', function(event) {
//     event.stopPropagation();
//   });
// });