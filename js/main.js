/* ─────────────────────────────────────────

1. MOBILE NAVIGATION TOGGLE
Toggles the mobile dropdown menu open/closed
and swaps the hamburger icon.
───────────────────────────────────────── */
(function initMobileNav() {
const hamburgerBtn = document.getElementById('hamburgerBtn');
const mobileMenu = document.getElementById('mobileMenu');

if (!hamburgerBtn || !mobileMenu) return;

hamburgerBtn.addEventListener('click', () => {
const isOpen = mobileMenu.classList.toggle('open');


// Swap icon: bars ↔ xmark
hamburgerBtn.innerHTML = isOpen
? '<i class="fa fa-xmark"></i>'
: '<i class="fa fa-bars"></i>';

// Accessibility
hamburgerBtn.setAttribute('aria-expanded', isOpen);


});

// Close menu when any link inside it is clicked
mobileMenu.querySelectorAll('a').forEach(link => {
link.addEventListener('click', () => {
mobileMenu.classList.remove('open');
hamburgerBtn.innerHTML = '<i class="fa fa-bars"></i>';
hamburgerBtn.setAttribute('aria-expanded', false);
});
});
})();

/* ─────────────────────────────────────────
3. SMOOTH SCROLL FALLBACK
Handles browsers that don’t support
CSS scroll-behavior: smooth.
───────────────────────────────────────── */
(function initSmoothScroll() {
if ('scrollBehavior' in document.documentElement.style) return;

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
anchor.addEventListener('click', function (e) {
const target = document.querySelector(this.getAttribute('href'));
if (!target) return;
e.preventDefault();
target.scrollIntoView({ behavior: 'smooth' });
});
});
})();
