document.addEventListener('DOMContentLoaded', function() {
  const burgerMenu = document.querySelector('.burger__menu');
  const mainMenu = document.querySelector('.header__nav');
  const navLinks = document.querySelectorAll('.header__link');
  const modal = document.getElementById('dialog-id');
  const openButton = document.querySelectorAll('[data-modal-open="dialog-id"]');
  const closeButton = document.querySelector('.button__modal');
  const body = document.querySelector('body');
  let scrollPosition = 0;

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

  function openModal() {
    scrollPosition = window.pageYOffset;
    document.documentElement.dataset.scrollY = scrollPosition;
    document.documentElement.classList.add('no-scroll');
    document.documentElement.style.top = `-${scrollPosition}px`;
    modal.showModal();
  }

  function closeModal() {
    const scrollY = parseInt(document.documentElement.dataset.scrollY || '0');
    document.documentElement.classList.remove('no-scroll');
    document.documentElement.style.top = '';
    window.scrollTo({
    top: parseInt(document.documentElement.dataset.scrollY || '0'),
    behavior: 'instant'
    });
    modal.close();
    delete document.documentElement.dataset.scrollY;
  }

  openButton.forEach(button => {
    button.addEventListener('click', openModal);
  });

  if (closeButton) {
    closeButton.addEventListener('click', closeModal);
  }

  if (modal) {
    modal.addEventListener('click',
      function(e) {
        if (e.target === modal) {
          closeModal();
        }
      });
  }

  document.addEventListener('keydown',
    function(e) {
      if (e.key === 'Escape' && modal && modal.open) {
        closeModal();
      }
    });

  function saveAccordionState(openItemId) {
    localStorage.setItem('faqOpenAccordion', openItemId);
  }

  function loadAccordionState() {
    return localStorage.getItem('faqOpenAccordion');
  }

  function closeAllAccordions() {
    const allItems = document.querySelectorAll('.faq__accordion-item');
    allItems.forEach(item => {
        item.removeAttribute('open');
    });
  }

  function openAccordion(item) {
    closeAllAccordions();
    item.setAttribute('open', '');
    const itemId = Array.from(document.querySelectorAll('.faq__accordion-item')).indexOf(item);
    saveAccordionState(itemId.toString());
  }

  function initAccordion() {
    const accordionItems = document.querySelectorAll('.faq__accordion-item');
    const savedOpenItem = loadAccordionState();
    closeAllAccordions();
    
    if (savedOpenItem !== null && savedOpenItem !== '') {
        const itemIndex = parseInt(savedOpenItem);
        if (itemIndex >= 0 && itemIndex < accordionItems.length) {
            accordionItems[itemIndex].setAttribute('open', '');
        }
    } else {
        accordionItems[0].setAttribute('open', '');
        saveAccordionState('0');
    }
    
    accordionItems.forEach((item, index) => {
        const summary = item.querySelector('.faq__accordion-button');
        summary.addEventListener('click', (e) => {
            e.preventDefault();
            
            if (item.hasAttribute('open')) {
                closeAllAccordions();
                saveAccordionState('');
            } else {
                openAccordion(item);
            }
        });
    });
  }

  document.addEventListener('DOMContentLoaded', function() {
    initAccordion();
  });

  if (document.readyState === 'interactive' || document.readyState === 'complete') {
    initAccordion();
  }

  const container = document.querySelector('.portfolio__slider-container');

  let touchStartX = 0;
  let touchEndX = 0;

  container.addEventListener('mousemove', (e) => {
    const rect = container.getBoundingClientRect();
    const mouseX = e.clientX - rect.left;
    const zoneWidth = rect.width * 0.3;
    
    container.classList.remove('left-hover', 'right-hover');
    
    if (mouseX < zoneWidth) {
      container.classList.add('left-hover');
    } else if (mouseX > rect.width - zoneWidth) {
      container.classList.add('right-hover');
    }
  });

  container.addEventListener('mouseleave', () => {
    container.classList.remove('left-hover', 'right-hover');
  });

  container.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].screenX;
  }, { passive: true });

  container.addEventListener('touchend', (e) => {
    touchEndX = e.changedTouches[0].screenX;
    handleSwipe();
  }, { passive: true });

  function handleSwipe() {
    const swipeThreshold = 50;
    const diff = touchStartX - touchEndX;
    
    container.classList.remove('left-hover', 'right-hover');
    
    if (Math.abs(diff) > swipeThreshold) {
      if (diff > 0) {
        container.classList.add('right-hover');
      } else {
        container.classList.add('left-hover');
      }
    }
    
    setTimeout(() => {
      container.classList.remove('left-hover', 'right-hover');
    }, 100000);
  }
});