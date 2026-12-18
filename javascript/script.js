document.querySelectorAll('.nav a, .link, .project, .touch').forEach((link) => {
    link.addEventListener('click', (event) => {
        const targetId = new URL(link.href, window.location.href).hash;
        const target = targetId ? document.querySelector(targetId) : null;

        if (!target) {
            return;
        }

        event.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        window.history.pushState(null, '', targetId);
    });
});

const menuToggle = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.nav');

if (menuToggle && navigation) {
    menuToggle.addEventListener('click', () => {
        const isOpen = navigation.classList.toggle('nav-open');
        menuToggle.setAttribute('aria-expanded', String(isOpen));
    });

    navigation.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', () => {
            navigation.classList.remove('nav-open');
            menuToggle.setAttribute('aria-expanded', 'false');
        });
    });
}
