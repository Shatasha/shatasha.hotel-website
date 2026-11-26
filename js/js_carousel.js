document.addEventListener('DOMContentLoaded', function () {
    // Проверяем, есть ли карусель на странице
    const carousel = document.querySelector('.carousel-testimonials');
    if (!carousel) return; // Если карусели нет, выходим

    const slides = document.querySelectorAll('input[name="slides"]');
    const prevButton = document.querySelector('.prev-button');
    const nextButton = document.querySelector('.next-button');
    const slidesContainer = document.querySelector('.slides');
    let currentSlide = 0;
    let autoSlideInterval;

    // Функция для перехода к конкретному слайду
    function goToSlide(slideIndex) {
        // Останавливаем автопрокрутку
        stopAutoSlide();

        // Устанавливаем нужный radio button
        slides[slideIndex].checked = true;
        currentSlide = slideIndex;

        // Обновляем навигацию
        updateNavigation();

        // Перезапускаем автопрокрутку через 5 секунд
        setTimeout(startAutoSlide, 5000);
    }

    // Функция для перехода к следующему слайду
    function goToNextSlide() {
        const nextSlide = currentSlide === slides.length - 1 ? 0 : currentSlide + 1;
        goToSlide(nextSlide);
    }

    // Функция для перехода к предыдущему слайду
    function goToPrevSlide() {
        const prevSlide = currentSlide === 0 ? slides.length - 1 : currentSlide - 1;
        goToSlide(prevSlide);
    }

    // Функция для обновления кнопок навигации
    function updateNavigation() {
        const prevSlide = currentSlide === 0 ? slides.length - 1 : currentSlide - 1;
        const nextSlide = currentSlide === slides.length - 1 ? 0 : currentSlide + 1;

        prevButton.setAttribute('for', `slide-${prevSlide + 1}`);
        nextButton.setAttribute('for', `slide-${nextSlide + 1}`);
    }

    // Функция для запуска автопрокрутки
    function startAutoSlide() {
        // Останавливаем предыдущий интервал, если он есть
        stopAutoSlide();

        // Убираем CSS анимацию
        slidesContainer.style.animation = 'none';

        // Запускаем JavaScript интервал
        autoSlideInterval = setInterval(() => {
            goToNextSlide();
        }, 5000); // 5 секунд
    }

    // Функция для остановки автопрокрутки
    function stopAutoSlide() {
        if (autoSlideInterval) {
            clearInterval(autoSlideInterval);
            autoSlideInterval = null;
        }
    }

    // Обработчики для кликов мышкой по кнопкам
    prevButton.addEventListener('click', function (e) {
        e.preventDefault();
        goToPrevSlide();
    });

    nextButton.addEventListener('click', function (e) {
        e.preventDefault();
        goToNextSlide();
    });

    // Обработчики для клавиатуры (стрелки влево/вправо)
    document.addEventListener('keydown', function (e) {
        if (e.key === 'ArrowLeft') {
            goToPrevSlide();
        } else if (e.key === 'ArrowRight') {
            goToNextSlide();
        }
    });

    // Свайпы для мобильных устройств
    let touchStartX = 0;
    let touchEndX = 0;

    carousel.addEventListener('touchstart', function (e) {
        touchStartX = e.changedTouches[0].screenX;
        stopAutoSlide(); // Останавливаем при начале свайпа
    });

    carousel.addEventListener('touchend', function (e) {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe();
        setTimeout(startAutoSlide, 5000); // Перезапускаем через 5 секунд
    });

    function handleSwipe() {
        const swipeThreshold = 50; // минимальная дистанция свайпа

        if (touchEndX < touchStartX - swipeThreshold) {
            // Свайп влево - следующий слайд
            goToNextSlide();
        } else if (touchEndX > touchStartX + swipeThreshold) {
            // Свайп вправо - предыдущий слайд
            goToPrevSlide();
        }
    }

    // Следим за изменениями radio кнопок
    slides.forEach((slide, index) => {
        slide.addEventListener('change', function () {
            if (this.checked) {
                currentSlide = index;
                updateNavigation();
                stopAutoSlide();
                setTimeout(startAutoSlide, 5000);
            }
        });
    });

    // Останавливаем автопрокрутку при наведении
    carousel.addEventListener('mouseenter', stopAutoSlide);
    carousel.addEventListener('mouseleave', function () {
        setTimeout(startAutoSlide, 1000);
    });

    // Инициализация
    updateNavigation();
    startAutoSlide(); // Запускаем автопрокрутку

    console.log('Carousel script loaded successfully with manual control');
});


