document.addEventListener('DOMContentLoaded', () => {
    const carousels = document.querySelectorAll('[data-carousel]');

    carousels.forEach(carousel => {
        const slides = carousel.querySelectorAll('.carousel-slide');
        const prevBtn = carousel.querySelector('[data-prev]');
        const nextBtn = carousel.querySelector('[data-next]');

        if (!slides.length) return;

        let index = 0;

        const showSlide = (i) => {
            index = (i + slides.length) % slides.length;
            slides.forEach((slide, idx) => {
                slide.classList.toggle('is-active', idx === index);
            });
        };

        showSlide(0);

        prevBtn?.addEventListener('click', () => showSlide(index - 1));
        nextBtn?.addEventListener('click', () => showSlide(index + 1));
    });
});