// Slideshow (only run if there are slides)
const slides = document.querySelectorAll('.slide');
if (slides.length > 0) {
    let currentIndex = 0;
    slides[currentIndex].classList.add('active');

    setInterval(() => {
        slides[currentIndex].classList.remove('active');
        slides[currentIndex].classList.add('exit-left');

        currentIndex = (currentIndex + 1) % slides.length;

        slides[currentIndex].classList.remove('exit-left');
        slides[currentIndex].classList.add('active');
    }, 10000);
}

// Close an open menu when another opens, on an outside click, or on Escape.
const menus = document.querySelectorAll('.nav-item details');

menus.forEach(menu => {
    menu.addEventListener('toggle', () => {
        if (!menu.open) return;
        menus.forEach(other => {
            if (other !== menu) other.open = false;
        });
    });
});

document.addEventListener('click', event => {
    menus.forEach(menu => {
        if (!menu.contains(event.target)) menu.open = false;
    });
});

document.addEventListener('keydown', event => {
    if (event.key !== 'Escape') return;
    const openMenu = [...menus].find(menu => menu.open && menu.contains(event.target));
    if (openMenu) {
        openMenu.open = false;
        openMenu.querySelector('summary').focus();
    }
});
