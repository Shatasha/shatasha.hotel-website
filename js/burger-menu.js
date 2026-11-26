// ==================== БУРГЕР-МЕНЮ ====================
document.addEventListener('DOMContentLoaded', function() {
  const navbarToggler = document.querySelector('.navbar-toggler');
  const navbarCollapse = document.querySelector('.navbar-collapse');
  
  if (navbarToggler && navbarCollapse) {
    // Инициализация атрибутов
    navbarToggler.setAttribute('aria-expanded', 'false');
    
    // Обработчик клика по бургер-кнопке
    navbarToggler.addEventListener('click', function(e) {
      e.stopPropagation();
      
      const isExpanded = navbarToggler.getAttribute('aria-expanded') === 'true';
      
      if (isExpanded) {
        // Закрываем меню
        navbarCollapse.classList.remove('show');
        navbarToggler.setAttribute('aria-expanded', 'false');
      } else {
        // Открываем меню
        navbarCollapse.classList.add('show');
        navbarToggler.setAttribute('aria-expanded', 'true');
      }
    });
    
    // Закрываем меню при клике на ссылку
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
      link.addEventListener('click', function() {
        navbarCollapse.classList.remove('show');
        navbarToggler.setAttribute('aria-expanded', 'false');
      });
    });
    
    // Закрываем меню при клике вне его области
    document.addEventListener('click', function(event) {
      if (navbarCollapse.classList.contains('show') &&
          !event.target.closest('.navbar-collapse') &&
          !event.target.closest('.navbar-toggler')) {
        navbarCollapse.classList.remove('show');
        navbarToggler.setAttribute('aria-expanded', 'false');
      }
    });
    
    // Закрываем меню при нажатии Escape
    document.addEventListener('keydown', function(event) {
      if (event.key === 'Escape' && navbarCollapse.classList.contains('show')) {
        navbarCollapse.classList.remove('show');
        navbarToggler.setAttribute('aria-expanded', 'false');
      }
    });
  }
  
  // ==================== АДАПТИВНОСТЬ ====================
  function checkScreenSize() {
    const screenWidth = window.innerWidth;
    const navbarToggler = document.querySelector('.navbar-toggler');
    const navbarCollapse = document.querySelector('.navbar-collapse');
    
    if (screenWidth <= 1200) {
      // На мобильных - показываем бургер
      if (navbarToggler) {
        navbarToggler.style.display = 'block';
      }
      // Сбрасываем состояние меню при изменении размера
      if (navbarCollapse) {
        navbarCollapse.classList.remove('show');
      }
    } else {
      // На десктопе - скрываем бургер, показываем обычное меню
      if (navbarToggler) {
        navbarToggler.style.display = 'none';
      }
      if (navbarCollapse) {
        navbarCollapse.classList.remove('show');
      }
    }
  }
  
  // Проверяем размер экрана при загрузке и изменении размера
  checkScreenSize();
  window.addEventListener('resize', checkScreenSize);
});