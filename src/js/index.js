// Импортируем веб-компоненты
import './components/header.js';
import './components/post-card.js';
import './components/theme-toggle.js';

// Данные постов
const blogPosts = [
    {
        id: 3,
        title: "HTML-in-Canvas: границы возможного",
        date: "22 декабря 2026",
        imageUrl: "src/picture/posts/post4-light.webp",
        darkImageUrl: "src/picture/posts/post4.webp",
        excerpt: "В докладе расскажу, как подружить привычный HTML и canvas с помощью нового API из Chrome. Пройдём весь путь на примере сборки редактора постеров — посмотрим, какую работу браузер возьмёт на себя, а какую логику всё равно придётся реализовывать самим.",
        links: [
            { label: "Слайды", url: "reports/html-in-canvas/index.html" }
        ]
    },
     {
        id: 3,
        title: "Бросаем якорь. Новая эра нативных тултипов и поповеров",
        date: "9 июля 2026",
        imageUrl: "src/picture/posts/post3.webp",
        darkImageUrl: "src/picture/posts/post3-dark.webp",
        excerpt: "Поговорим о том, как Anchor Position API навсегда избавляет нас от вычислений координат и сторонних библиотек для позиционирования всплывающих элементов.",
        links: [
            { label: "Слайды", url: "reports/anchor-position/index.html" },
            {label: "Видео", url: "https://vkvideo.ru/video-227426787_456239094?list=ln-NWInPGARaZEWfpHcQq"}
        ]
    },
    {
        id: 2,
        title: "Анимации без js",
        date: "26 июня 2025",
        imageUrl: "src/picture/posts/post2.webp",
        darkImageUrl: "src/picture/posts/post2-dark.webp",
        excerpt: "Современный CSS: мощные анимации без JavaScript — от плавных попапов до скролл-эффектов. Разбираем новые свойства и фишки, которые заменяют JS.",
        links: [
            { label: "Слайды", url: "reports/animation-without-js/index.html" },
            { label: "Видео", url: "https://my.mts-link.ru/MTC/489022046/record-new/96552483" }
        ]
    },
    {
        id: 1,
        title: "Css-анимации. Изнутри браузера",
        date: "22 апреля 2024",
        imageUrl: "src/picture/posts/post1.webp",
        darkImageUrl: "src/picture/posts/post1-dark.webp",
        excerpt: "Расскажу какие процессы запускает браузер при отрисовке страницы, что происходит при анимации. Сколько стоит анимация тех или иных свойств. Покажу демку и как дебажить эти процессы",
        links: [
            { label: "Слайды", url: "reports/css-triggers/index.html" },
            { label: "Видео", url: "https://vkvideo.ru/video-225485687_456239017" }
        ]
    },
];

// Инициализация приложения
document.addEventListener('DOMContentLoaded', () => {
    const postsContainer = document.getElementById('blog-posts');

    // Рендерим посты
    blogPosts.forEach(post => {
        const liElement = document.createElement('li');
        liElement.classList.add('post-item')

        const postElement = document.createElement('blog-post-card');
        postElement.setAttribute('title', post.title);
        postElement.setAttribute('date', post.date);
        postElement.setAttribute('image-url', post.imageUrl);
        postElement.setAttribute('dark-image-url', post.darkImageUrl || post.imageUrl);
        postElement.setAttribute('excerpt', post.excerpt);
        postElement.setAttribute('links', JSON.stringify(post.links));

        liElement.appendChild(postElement);
        postsContainer.appendChild(liElement);
    });
});
