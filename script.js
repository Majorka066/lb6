alert("JS подключен!");
// === ФУНКЦИЯ ЗАГРУЗКИ ЦИТАТЫ ===
// Резервные цитаты — на случай падения API
const backupQuotes = [
    "Каждый день — шанс стать лучше.",
    "Трудности — это ступеньки вверх.",
    "Сильный не тот, кто не падает, а тот, кто поднимается.",
    "Успех любит терпеливых."
];

// Случайная локальная цитата
function getBackupQuote() {
    return backupQuotes[Math.floor(Math.random() * backupQuotes.length)];
}

// === ФУНКЦИЯ ЗАГРУЗКИ ЦИТАТЫ ===
async function loadQuote() {
    const quoteBox = document.getElementById('modal-quote');
    if (!quoteBox) return;

    quoteBox.textContent = 'Загрузка...';

    try {
        const res = await fetch('https://api.quotable.io/random');

        // Важная проверка
        if (!res.ok) throw new Error("API error");

        const data = await res.json();

        // Безопасная проверка
        if (!data || !data.content) throw new Error("Bad JSON");

        quoteBox.textContent = data.content;

    } catch (err) {
        // Резервный вариант
        quoteBox.textContent = getBackupQuote();
    }
}




// === ОЖИДАНИЕ ПОЛНОЙ ЗАГРУЗКИ DOM ===
document.addEventListener('DOMContentLoaded', () => {

    // ================== Кнопка "Наверх" ==================
    const backToTopBtn = document.getElementById('backToTop');

    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 300) {
            backToTopBtn.classList.add('show');
        } else {
            backToTopBtn.classList.remove('show');
        }
    });

    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });



    // ================== Аккордеон ==================
    const accordionHeaders = document.querySelectorAll('.accordion-header');

    accordionHeaders.forEach(header => {
        header.addEventListener('click', () => {
            const item = header.parentElement;
            const content = item.querySelector('.accordion-content');
            const isActive = item.classList.contains('active');

            document.querySelectorAll('.accordion-item').forEach(i => {
                i.classList.remove('active');
                i.querySelector('.accordion-content').style.maxHeight = null;
            });

            if (!isActive) {
                item.classList.add('active');
                content.style.maxHeight = content.scrollHeight + 'px';
            }
        });
    });



    // ================== Фильтрация галереи ==================
    const filterBtns = document.querySelectorAll('.filter-btn');
    const galleryItems = document.querySelectorAll('.gallery-item');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filter = btn.dataset.filter;

            galleryItems.forEach(item => {
                if (filter === 'all' || item.dataset.category === filter) {
                    item.style.display = 'block';
                } else {
                    item.style.display = 'none';
                }
            });
        });
    });



    // ================== Замена части картинок на случайные ==================
    const images = document.querySelectorAll('.gallery-item img');

    images.forEach((img, index) => {
        if (index % 2 === 0) {
            img.src = `https://picsum.photos/400/300?random=${Math.random()}`;
        }
    });



    // ================== Модальное окно ==================
    const modal = document.getElementById('modal');
    const modalImg = document.getElementById('modal-img');
    const closeModal = document.querySelector('.close-modal');

    images.forEach(img => {
        img.addEventListener('click', () => {
            modal.style.display = 'block';
            modalImg.src = img.src;

            loadQuote();
        });
    });

    closeModal.addEventListener('click', () => {
        modal.style.display = 'none';
    });

    modal.addEventListener('click', (e) => {
        if (e.target === modal) modal.style.display = 'none';
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.style.display === 'block') {
            modal.style.display = 'none';
        }
    });



    // ================== Переключатель темы ==================
    const themeBtn = document.getElementById('themeToggle');
    if (themeBtn) {
        const savedTheme = localStorage.getItem('theme') || 'light';
        document.documentElement.setAttribute('data-theme', savedTheme);
        updateTheme(savedTheme);

        themeBtn.addEventListener('click', () => {
            const current = document.documentElement.getAttribute('data-theme');
            const next = current === 'dark' ? 'light' : 'dark';

            document.documentElement.setAttribute('data-theme', next);
            localStorage.setItem('theme', next);
            updateTheme(next);
        });
    }

}); 

// === ФУНКЦИЯ ОБНОВЛЕНИЯ ТЕКСТА КНОПКИ ТЕМЫ ===
function updateTheme(theme) {
    const themeBtn = document.getElementById('themeToggle');
    if (!themeBtn) return;

    themeBtn.textContent = theme === 'dark'
        ? '☀️ Светлая тема'
        : '🌙 Тёмная тема';
}
