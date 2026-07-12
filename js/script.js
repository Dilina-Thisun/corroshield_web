/* ================= MOBILE HAMBURGER MENU ================= */
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');
const navOverlay = document.getElementById('navOverlay');

function openMenu() {
    hamburger.classList.add('active');
    navMenu.classList.add('active');
    navOverlay.classList.add('active');
    document.body.style.overflow = 'hidden'; // stop background scroll while menu open
}

function closeMenu() {
    hamburger.classList.remove('active');
    navMenu.classList.remove('active');
    navOverlay.classList.remove('active');
    document.body.style.overflow = '';
}

if (hamburger) {
    hamburger.addEventListener('click', () => {
        const isOpen = navMenu.classList.contains('active');
        isOpen ? closeMenu() : openMenu();
    });
}

if (navOverlay) {
    navOverlay.addEventListener('click', closeMenu);
}

// close menu when a nav link is tapped (mobile)
if (navMenu) {
    navMenu.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', closeMenu);
    });
}

// auto-close the drawer if screen is resized back to desktop
window.addEventListener('resize', () => {
    if (window.innerWidth > 768) {
        closeMenu();
    }
});

/* ================= SMOOTH SCROLL FOR ANCHOR LINKS ================= */
// works for any link on the page pointing to a same-page section, e.g. href="#contact"
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const targetId = this.getAttribute('href');
        if (targetId.length > 1) {
            const targetEl = document.querySelector(targetId);
            if (targetEl) {
                e.preventDefault();
                targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
                closeMenu();
            }
        }
    });
});


/* ================= STANDARDS MENU TOGGLE ================= */
function toggleStandards() {
    let menu = document.getElementById("standardsMenu");

    if (menu.style.display === "flex") {
        menu.style.display = "none";
    } else {
        menu.style.display = "flex";
        menu.style.flexDirection = "column";
    }
}


// Show button when scroll down
window.onscroll = function () {
    let btn = document.getElementById("backToTop");

    if (document.body.scrollTop > 200 || document.documentElement.scrollTop > 200) {
        btn.style.display = "block";
    } else {
        btn.style.display = "none";
    }
};

// Scroll to top
function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}



function toggleMore(btn) {
    let card = btn.parentElement;
    let moreText = card.querySelector(".more-text");

    if (moreText.style.display === "block") {
        moreText.style.display = "none";
        btn.innerText = "Read More";
    } else {
        moreText.style.display = "block";
        btn.innerText = "Show Less";
    }
}



// OPEN LIGHTBOX
function openLightbox(img) {
    const lightbox = document.getElementById("lightbox");
    const lightboxImg = document.getElementById("lightbox-img");

    lightbox.style.display = "flex";
    lightboxImg.src = img.src;
}

// CLOSE LIGHTBOX
function closeLightbox() {
    document.getElementById("lightbox").style.display = "none";
}


const slider = document.querySelector('.video-slider');

function slideLeft(){
    slider.scrollBy({
        left:-450,
        behavior:'smooth'
    });
}

function slideRight(){
    slider.scrollBy({
        left:450,
        behavior:'smooth'
    });
}