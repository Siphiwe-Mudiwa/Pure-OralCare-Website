/* ═══════════════════════════════════════════════════════════════
PureBrush — main.js
Sections:

1. Mobile Navigation Toggle
1. Product Carousel Dots
1. Smooth Scroll (fallback for older browsers)
═══════════════════════════════════════════════════════════════ */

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
2. PRODUCT CAROUSEL DOTS
Clicking a dot marks it active.
Extend this to swap visible product cards
if you add a full carousel later.
───────────────────────────────────────── */
(function initCarouselDots() {
const dots = document.querySelectorAll('.dot-nav .dot');

dots.forEach((dot, index) => {
dot.addEventListener('click', () => {
// Remove active from all
dots.forEach(d => d.classList.remove('active'));
// Set clicked dot active
dot.classList.add('active');


// ── EXTEND HERE ──────────────────────────
// When you have multiple product "pages",
// use `index` to show/hide the right set:
//
// const pages = document.querySelectorAll('.products-page');
// pages.forEach((p, i) => {
// p.style.display = (i === index) ? 'grid' : 'none';
// });
// ─────────────────────────────────────────
});


});
})();

/* ─────────────────────────────────────────
3. SMOOTH SCROLL FALLBACK
Handles browsers that don’t support
CSS scroll-behavior: smooth.
───────────────────────────────────────── */
(function initSmoothScroll() {
// CSS handles smooth scroll natively via html { scroll-behavior: smooth }
// This JS fallback fires only when CSS support is absent.
if ('scrollBehavior' in document.documentElement.style) return;

document.querySelectorAll('a[href^=”#”]').forEach(anchor => {
anchor.addEventListener('click', function (e) {
const target = document.querySelector(this.getAttribute('href'));
if (!target) return;
e.preventDefault();
target.scrollIntoView({ behavior: 'smooth' });
});
});
})();
