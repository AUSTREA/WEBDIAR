document.addEventListener('DOMContentLoaded', () => {
    // 1. Asegurar autoplay en el video del Hero (index.html)
    const heroVideo = document.querySelector('.hero-bg-video');
    if (heroVideo) {
        heroVideo.muted = true; // Obligatorio para autoplay en móviles
        heroVideo.play().catch(() => {
            // Si el navegador bloquea el autoplay (ej. ahorro de batería), queda el poster
            console.info('Autoplay pausado por el navegador; se muestra imagen poster.');
        });
    }

    // 2. En novedades.html: si el usuario reproduce un video, pausar los demás
    const galleryVideos = document.querySelectorAll('.card video');
    galleryVideos.forEach(video => {
        video.addEventListener('play', () => {
            galleryVideos.forEach(otherVideo => {
                if (otherVideo !== video && !otherVideo.paused) {
                    otherVideo.pause();
                }
            });
        });
    });
});