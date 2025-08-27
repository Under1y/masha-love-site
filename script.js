// Массив с признаниями в любви для сердец
const loveMessages = [
    "Я люблю тебя! ❤️",
    "Ты - мое счастье! 💕",
    "Без тебя я не могу! 💖",
    "Ты - мое вдохновение! ✨",
    "Люблю каждую твою улыбку! 😊",
    "Ты - мое солнце! 🌟",
    "С тобой я счастлив! 💝",
    "Ты - мое все! 💗",
    "Люблю тебя всем сердцем! 💓",
    "Ты - мое чудо! 🎀",
    "С тобой каждый день особенный! 🌈",
    "Ты - моя любовь! 💘",
    "Без тебя нет жизни! 💙",
    "Ты - мое сокровище! 💎",
    "Люблю тебя вечно! 💜",
    "Ты - мое счастье! 🍀",
    "С тобой я летаю! 🦋",
    "Ты - моя мечта! 🌙",
    "Люблю каждую секунду с тобой! ⏰",
    "Ты - мое будущее! 🔮",
    "С тобой все возможно! 🚀",
    "Ты - мое вдохновение! 🎨",
    "Люблю твою доброту! 🌸",
    "Ты - мое чудо! 🎪",
    "С тобой я дома! 🏠",
    "Ты - мое сердце! 💞",
    "Люблю твою душу! 🕊️",
    "Ты - мое счастье! 🎉"
];

// Эмодзи сердец для разнообразия
const heartEmojis = ['❤️', '💕', '💖', '💗', '💓', '💘', '💝', '💞', '💟', '💌', '💋', '💎', '💍', '💐', '🌹', '🌸', '🌺', '🌻', '🌼', '🌷'];

// Функция для получения случайного элемента из массива
function getRandomElement(array) {
    return array[Math.floor(Math.random() * array.length)];
}

// Функция для получения случайного числа в диапазоне
function getRandomNumber(min, max) {
    return Math.random() * (max - min) + min;
}

// Функция для создания падающего сердца
function createFallingHeart() {
    const heart = document.createElement('div');
    heart.className = 'falling-heart';
    
    // Случайная позиция по горизонтали
    const startX = getRandomNumber(0, window.innerWidth);
    
    // Случайный размер сердца
    const size = getRandomNumber(1.5, 3);
    
    // Случайное сообщение или эмодзи
    const content = Math.random() > 0.5 ? getRandomElement(loveMessages) : getRandomElement(heartEmojis);
    
    heart.style.left = startX + 'px';
    heart.style.fontSize = size + 'rem';
    heart.textContent = content;
    
    // Случайная задержка анимации
    heart.style.animationDelay = getRandomNumber(0, 0.5) + 's';
    
    // Случайная продолжительность падения
    const duration = getRandomNumber(2, 4);
    heart.style.animationDuration = duration + 's';
    
    document.getElementById('heart-container').appendChild(heart);
    
    // Удаляем сердце после завершения анимации
    setTimeout(() => {
        if (heart.parentNode) {
            heart.parentNode.removeChild(heart);
        }
    }, duration * 1000 + 500);
}

// Функция для запуска дождя сердец
function startHeartRain() {
    const button = document.getElementById('heart-rain-btn');
    const container = document.getElementById('heart-container');
    
    // Очищаем предыдущие сердца
    container.innerHTML = '';
    
    // Меняем текст кнопки
    button.textContent = '💕 Дождь идет! 💕';
    button.disabled = true;
    
    // Запускаем создание сердец
    const heartInterval = setInterval(() => {
        createFallingHeart();
    }, 100); // Создаем сердце каждые 100мс
    
    // Останавливаем дождь через 10 секунд
    setTimeout(() => {
        clearInterval(heartInterval);
        button.textContent = '💕 Запустить дождь сердец 💕';
        button.disabled = false;
        
        // Очищаем все сердца через некоторое время
        setTimeout(() => {
            container.innerHTML = '';
        }, 4000);
    }, 10000);
}

// Функция для скрытия приветственной открытки
function hideWelcomeCard() {
    const welcomeCard = document.getElementById('welcome-card');
    const mainContent = document.getElementById('main-content');
    
    // Добавляем класс для анимации скрытия
    welcomeCard.classList.add('hidden');
    
    // Показываем основной контент
    setTimeout(() => {
        mainContent.classList.remove('hidden');
        
        // Добавляем анимацию появления для элементов стихотворения
        const poemLines = document.querySelectorAll('.poem p');
        poemLines.forEach((line, index) => {
            setTimeout(() => {
                line.style.opacity = '1';
            }, index * 100);
        });
    }, 800);
}

// Функция для добавления эффекта пульсации кнопке
function addPulseEffect(button) {
    button.style.animation = 'pulse 2s infinite';
}

// Функция для удаления эффекта пульсации
function removePulseEffect(button) {
    button.style.animation = '';
}

// Обработчик события загрузки страницы
document.addEventListener('DOMContentLoaded', function() {
    // Добавляем пульсацию к кнопке открытия сердца
    const openHeartBtn = document.getElementById('open-heart');
    addPulseEffect(openHeartBtn);
    
    // Обработчик клика по кнопке открытия сердца
    openHeartBtn.addEventListener('click', function() {
        hideWelcomeCard();
        removePulseEffect(this);
    });
    
    // Обработчик клика по кнопке дождя сердец
    const heartRainBtn = document.getElementById('heart-rain-btn');
    heartRainBtn.addEventListener('click', startHeartRain);
    
    // Добавляем hover эффект для карточек причин
    const reasonCards = document.querySelectorAll('.reason-card');
    reasonCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
    
    // Добавляем анимацию появления для основного контента
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Наблюдаем за секциями для анимации появления
    const sections = document.querySelectorAll('section');
    sections.forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(30px)';
        section.style.transition = 'all 0.8s ease';
        observer.observe(section);
    });
    
    // Добавляем эффект параллакса для фона
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const parallax = document.querySelector('body');
        const speed = scrolled * 0.5;
        
        parallax.style.backgroundPosition = `center ${speed}px`;
    });
    
    // Добавляем анимацию для заголовков при скролле
    const titleObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animation = 'fadeInUp 1s ease forwards';
            }
        });
    }, { threshold: 0.5 });
    
    const titles = document.querySelectorAll('h2, h3');
    titles.forEach(title => {
        title.style.opacity = '0';
        titleObserver.observe(title);
    });
});

// Добавляем CSS анимацию пульсации
const style = document.createElement('style');
style.textContent = `
    @keyframes pulse {
        0% { transform: scale(1); }
        50% { transform: scale(1.05); }
        100% { transform: scale(1); }
    }
`;
document.head.appendChild(style);

// Функция для добавления случайных эффектов к сердцам
function addRandomEffects(heart) {
    // Случайный цвет
    const colors = ['#ff6b6b', '#ee5a24', '#ff9ff3', '#f368e0', '#ff6b9d', '#c44569'];
    heart.style.color = getRandomElement(colors);
    
    // Случайное вращение
    const rotation = getRandomNumber(-180, 180);
    heart.style.transform = `rotate(${rotation}deg)`;
    
    // Случайная прозрачность
    const opacity = getRandomNumber(0.7, 1);
    heart.style.opacity = opacity;
}

// Улучшенная функция создания сердца с эффектами
function createFallingHeart() {
    const heart = document.createElement('div');
    heart.className = 'falling-heart';
    
    const startX = getRandomNumber(0, window.innerWidth);
    const size = getRandomNumber(1.5, 3);
    const content = Math.random() > 0.5 ? getRandomElement(loveMessages) : getRandomElement(heartEmojis);
    
    heart.style.left = startX + 'px';
    heart.style.fontSize = size + 'rem';
    heart.textContent = content;
    heart.style.animationDelay = getRandomNumber(0, 0.5) + 's';
    
    const duration = getRandomNumber(2, 4);
    heart.style.animationDuration = duration + 's';
    
    // Добавляем случайные эффекты
    addRandomEffects(heart);
    
    document.getElementById('heart-container').appendChild(heart);
    
    setTimeout(() => {
        if (heart.parentNode) {
            heart.parentNode.removeChild(heart);
        }
    }, duration * 1000 + 500);
}
