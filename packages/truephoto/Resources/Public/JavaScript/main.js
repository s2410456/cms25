console.log('WE LOVE TYPO3');
/*Bilder erscheinen Hauptseite*/
document.addEventListener("DOMContentLoaded", () => {
    const images = document.querySelectorAll('.frame-type-gallery .gallery-item img');

    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("is-visible");
                    observer.unobserve(entry.target); // nur 1x animieren
                }
            });
        },
        { threshold: 0.15 }
    );

    images.forEach((img) => observer.observe(img));
});
/*SprücheMask*/
document.addEventListener('DOMContentLoaded', () => {
    console.log("hallo");
    document.querySelectorAll('.banner').forEach((banner) => {
        const quoteEl = banner.querySelector('.js-quote');
        const listEl  = banner.querySelector('.js-quote-list');
        if (!quoteEl || !listEl) return;

        const items = Array.from(listEl.querySelectorAll('.quote-item'))
            .map(el => (el.textContent || '').trim())
            .filter(Boolean);

        if (!items.length) return;

        quoteEl.textContent = items[Math.floor(Math.random() * items.length)];
    });
});







