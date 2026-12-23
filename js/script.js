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


/* ================= CHRISTMAS SNOW (reacts to mouse / touch) ================= */
/* To turn the snow off after the holidays, set SNOW_ENABLED to false. */
(function () {
    const SNOW_ENABLED = true;
    if (!SNOW_ENABLED) return;
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const canvas = document.createElement('canvas');
    canvas.setAttribute('aria-hidden', 'true');
    canvas.style.cssText = 'position:fixed;top:0;left:0;width:100%;height:100%;pointer-events:none;z-index:5000';
    document.body.appendChild(canvas);

    const ctx = canvas.getContext('2d');
    const RADIUS = 130;               // how far the pointer pushes snow
    const flakes = [];
    const mouse = { x: -9999, y: -9999, vx: 0, vy: 0 };
    let w = 0, h = 0, wind = 0;

    function makeFlake(anywhere) {
        const r = 1.5 + Math.random() * 3.5;
        return {
            r: r,
            x: Math.random() * w,
            y: anywhere ? Math.random() * h : -r * 2,
            speed: 0.4 + r * 0.3,
            sway: 0.3 + Math.random() * 0.8,
            phase: Math.random() * Math.PI * 2,
            alpha: 0.7 + Math.random() * 0.3,
            px: 0, py: 0
        };
    }

    function resize() {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        w = window.innerWidth;
        h = window.innerHeight;
        canvas.width = w * dpr;
        canvas.height = h * dpr;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        const target = Math.min(w < 600 ? 60 : 140, Math.round(w * h / 9000));
        while (flakes.length < target) flakes.push(makeFlake(true));
        flakes.length = Math.min(flakes.length, target);
    }

    function pointerMove(e) {
        if (mouse.x > -9000) {
            mouse.vx = e.clientX - mouse.x;
            mouse.vy = e.clientY - mouse.y;
        }
        mouse.x = e.clientX;
        mouse.y = e.clientY;
    }
    function pointerAway() { mouse.x = -9999; mouse.y = -9999; mouse.vx = mouse.vy = 0; }

    window.addEventListener('pointermove', pointerMove, { passive: true });
    window.addEventListener('pointerup', function (e) { if (e.pointerType === 'touch') pointerAway(); }, { passive: true });
    window.addEventListener('pointercancel', pointerAway, { passive: true });
    document.addEventListener('mouseleave', pointerAway);
    window.addEventListener('resize', resize);

    function frame() {
        ctx.clearRect(0, 0, w, h);

        const windTarget = Math.max(-1.5, Math.min(1.5, mouse.vx * 0.05));
        wind += (windTarget - wind) * 0.05;
        mouse.vx *= 0.9;
        mouse.vy *= 0.9;

        for (let i = 0; i < flakes.length; i++) {
            const f = flakes[i];

            const dx = f.x - mouse.x, dy = f.y - mouse.y;
            const d2 = dx * dx + dy * dy;
            if (d2 < RADIUS * RADIUS && d2 > 0.01) {
                const d = Math.sqrt(d2);
                const force = Math.pow(1 - d / RADIUS, 2);
                f.px += (dx / d) * force * 1.4 + mouse.vx * 0.03 * force;
                f.py += (dy / d) * force * 1.4 + mouse.vy * 0.03 * force;
            }
            f.px = Math.max(-6, Math.min(6, f.px)) * 0.93;
            f.py = Math.max(-6, Math.min(6, f.py)) * 0.93;

            f.phase += 0.015;
            f.x += Math.sin(f.phase) * f.sway * 0.5 + wind + f.px;
            f.y += f.speed + f.py;

            if (f.y > h + f.r) { const n = makeFlake(false); f.x = n.x; f.y = n.y; f.px = f.py = 0; }
            if (f.x < -f.r) f.x = w + f.r;
            else if (f.x > w + f.r) f.x = -f.r;

            /* soft blue edge keeps flakes visible on light sections, white core on dark ones */
            ctx.globalAlpha = 0.35 * f.alpha;
            ctx.fillStyle = '#6f9cc4';
            ctx.beginPath(); ctx.arc(f.x, f.y, f.r + 1, 0, 6.2832); ctx.fill();
            ctx.globalAlpha = f.alpha;
            ctx.fillStyle = '#ffffff';
            ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, 6.2832); ctx.fill();
        }
        ctx.globalAlpha = 1;
        requestAnimationFrame(frame);
    }

    resize();
    requestAnimationFrame(frame);
})();