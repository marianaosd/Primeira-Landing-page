const hamburgerBtn = document.getElementById('hamburgerBtn');
const navLinks     = document.getElementById('navLinks');
const menuOverlay  = document.getElementById('menuOverlay');
const navLinkItems = document.querySelectorAll('.nav-link');

/* Abre o menu mobile */
function openMenu() {
    navLinks.classList.add('open');
    menuOverlay.classList.add('active');
    hamburgerBtn.classList.add('active');
    hamburgerBtn.setAttribute('aria-expanded', 'true');
    hamburgerBtn.setAttribute('aria-label', 'Fechar menu');
    document.body.style.overflow = 'hidden';
}

/* Fecha o menu mobile */
function closeMenu() {
    navLinks.classList.remove('open');
    menuOverlay.classList.remove('active');
    hamburgerBtn.classList.remove('active');
    hamburgerBtn.setAttribute('aria-expanded', 'false');
    hamburgerBtn.setAttribute('aria-label', 'Abrir menu');
    document.body.style.overflow = '';
}

/* Alterna entre abrir e fechar (toggle)*/
function toggleMenu() {
    const isOpen = navLinks.classList.contains('open');
    isOpen ? closeMenu() : openMenu();
}

hamburgerBtn.addEventListener('click', toggleMenu);

menuOverlay.addEventListener('click', closeMenu);

navLinkItems.forEach(link => {
    link.addEventListener('click', closeMenu);
});

window.addEventListener('resize', () => {
    if (window.innerWidth > 768) {
        closeMenu();
    }
});
