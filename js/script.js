/* ================= MOBILE MENU ================= */
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');
const navOverlay = document.getElementById('navOverlay');

function setMenu(open) {
    if (!hamburger || !navMenu) return;
    hamburger.classList.toggle('active', open);
    navMenu.classList.toggle('active', open);
    if (navOverlay) navOverlay.classList.toggle('active', open);
    document.body.classList.toggle('menu-open', open);
    hamburger.setAttribute('aria-expanded', open);
    hamburger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    document.body.style.overflow = open ? 'hidden' : '';
}
const closeMenu = () => setMenu(false);

if (hamburger) hamburger.addEventListener('click', () => setMenu(!navMenu.classList.contains('active')));
if (navOverlay) navOverlay.addEventListener('click', closeMenu);
if (navMenu) navMenu.querySelectorAll('a').forEach(a => a.addEventListener('click', closeMenu));
window.addEventListener('resize', () => { if (window.innerWidth > 768) closeMenu(); });
document.addEventListener('keydown', e => {
    if (e.key === 'Escape') { closeMenu(); closeLightbox(); }
});

/* ================= SMOOTH SCROLL FOR ANCHORS ================= */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const id = this.getAttribute('href');
        if (id.length > 1) {
            const el = document.querySelector(id);
            if (el) { e.preventDefault(); el.scrollIntoView({ behavior: 'smooth', block: 'start' }); closeMenu(); }
        }
    });
});

/* ================= STANDARDS MENU ================= */
function toggleStandards() {
    const menu = document.getElementById('standardsMenu');
    if (!menu) return;
    const show = menu.style.display !== 'flex';
    menu.style.display = show ? 'flex' : 'none';
    if (show) menu.style.flexDirection = 'column';
}

/* ================= BACK TO TOP ================= */
const backBtn = document.getElementById('backToTop');
if (backBtn) {
    window.addEventListener('scroll', () => {
        backBtn.style.display = (window.scrollY > 200) ? 'block' : 'none';
    }, { passive: true });
}
function scrollToTop() { window.scrollTo({ top: 0, behavior: 'smooth' }); }

/* ================= READ MORE ================= */
function toggleMore(btn) {
    const more = btn.parentElement.querySelector('.more-text');
    const open = more.style.display !== 'block';
    more.style.display = open ? 'block' : 'none';
    btn.innerText = open ? 'Show Less' : 'Read More';
    btn.setAttribute('aria-expanded', open);
}

/* ================= LIGHTBOX ================= */
function openLightbox(img) {
    const box = document.getElementById('lightbox');
    if (!box) return;
    document.getElementById('lightbox-img').src = img.src;
    box.style.display = 'flex';
}
function closeLightbox() {
    const box = document.getElementById('lightbox');
    if (box) box.style.display = 'none';
}
document.querySelectorAll('.gallery-section img').forEach(img => {
    img.addEventListener('keydown', e => { if (e.key === 'Enter') openLightbox(img); });
});

/* ================= VIDEO SLIDER ================= */
const slider = document.querySelector('.video-slider');
function slideLeft()  { if (slider) slider.scrollBy({ left: -450, behavior: 'smooth' }); }
function slideRight() { if (slider) slider.scrollBy({ left: 450, behavior: 'smooth' }); }
