// ══════════════════════════════════════════════════════════════
//  IMAGE ARRAYS
// ══════════════════════════════════════════════════════════════

const centerImages = [
    'images/work1.jpg',
    'images/work2.jpeg',
    'images/work3.jpg',
    'images/work4.jpg',
    'images/work5.jpeg',
    'images/work6.jpeg'
];

const leftImages = [
    'images/work7.jpeg',
    'images/work8.jpeg',
    'images/work9.jpeg',
    'images/work10.jpeg'
];

const rightImages = [
    'images/work11.jpeg',
    'images/work12.jpeg',
    'images/work13.jpeg',
    'images/work14.jpeg'
];


// ══════════════════════════════════════════════════════════════
//  SLIDER STATE
// ══════════════════════════════════════════════════════════════

const sliders = {
    center: { index: 0, auto: null, images: centerImages, slideshowId: 'centerSlideshow', dotsId: 'centerDots', counterId: 'currentSlide' },
    left:   { index: 0, auto: null, images: leftImages,   slideshowId: 'leftSlideshow',   dotsId: 'leftDots',   counterId: 'leftCurrent'  },
    right:  { index: 0, auto: null, images: rightImages,  slideshowId: 'rightSlideshow',  dotsId: 'rightDots',  counterId: 'rightCurrent' }
};


// ══════════════════════════════════════════════════════════════
//  UPDATE SLIDER
// ══════════════════════════════════════════════════════════════

function updateSlider(side) {
    const s      = sliders[side];
    const slides = document.querySelectorAll(`#${s.slideshowId} .slide`);
    const dots   = document.querySelectorAll(`#${s.dotsId} .dot`);

    slides.forEach((el, i) => el.classList.toggle('active', i === s.index));
    dots.forEach((el, i)   => el.classList.toggle('active', i === s.index));
    document.getElementById(s.counterId).textContent = s.index + 1;
}


// ══════════════════════════════════════════════════════════════
//  CHANGE SLIDE
// ══════════════════════════════════════════════════════════════

function changeSlider(side, dir) {
    const s = sliders[side];
    s.index = (s.index + dir + s.images.length) % s.images.length;
    updateSlider(side);
    resetAuto(side);
}

function changeWork(dir)       { changeSlider('center', dir); }
function changeMini(side, dir) { changeSlider(side, dir);     }


// ══════════════════════════════════════════════════════════════
//  GO TO SPECIFIC SLIDE
// ══════════════════════════════════════════════════════════════

function goToWork(i)     { sliders.center.index = i; updateSlider('center'); resetAuto('center'); }
function goMini(side, i) { sliders[side].index  = i; updateSlider(side);    resetAuto(side);     }


// ══════════════════════════════════════════════════════════════
//  AUTOPLAY
// ══════════════════════════════════════════════════════════════

function resetAuto(side) {
    clearInterval(sliders[side].auto);
    const interval = side === 'center' ? 4000 : 3500;
    sliders[side].auto = setInterval(() => changeSlider(side, 1), interval);
}

resetAuto('center');
resetAuto('left');
resetAuto('right');


// ══════════════════════════════════════════════════════════════
//  LIGHTBOX
// ══════════════════════════════════════════════════════════════

let lbImages = [];
let lbIndex  = 0;

function openLightbox(side, index) {
    if      (side === 'center') lbImages = centerImages;
    else if (side === 'left')   lbImages = leftImages;
    else                        lbImages = rightImages;

    lbIndex = index;

    const img = document.getElementById('lightboxImg');
    img.src             = lbImages[lbIndex];
    img.style.opacity   = '1';
    img.style.transform = 'scale(1)';

    document.getElementById('lbCurrent').textContent = lbIndex + 1;
    document.getElementById('lbTotal').textContent   = lbImages.length;
    document.getElementById('lightbox').classList.add('open');
    document.body.style.overflow = 'hidden';
}

function closeLightbox() {
    document.getElementById('lightbox').classList.remove('open');
    document.body.style.overflow = 'auto';
}

function changeLightbox(dir) {
    lbIndex = (lbIndex + dir + lbImages.length) % lbImages.length;

    const img = document.getElementById('lightboxImg');
    img.style.opacity   = '0';
    img.style.transform = 'scale(0.94)';

    setTimeout(() => {
        img.src             = lbImages[lbIndex];
        img.style.opacity   = '1';
        img.style.transform = 'scale(1)';
        document.getElementById('lbCurrent').textContent = lbIndex + 1;
    }, 180);
}

document.getElementById('lightbox').addEventListener('click', function(e) {
    if (e.target === this) closeLightbox();
});

document.addEventListener('keydown', function(e) {
    const lb = document.getElementById('lightbox');
    if (lb.classList.contains('open')) {
        if (e.key === 'ArrowRight') changeLightbox(1);
        if (e.key === 'ArrowLeft')  changeLightbox(-1);
        if (e.key === 'Escape')     closeLightbox();
    }
});


// ══════════════════════════════════════════════════════════════
//  WHATSAPP CONTACT FORM
// ══════════════════════════════════════════════════════════════

window.addEventListener('load', function () {

    const form = document.getElementById('contactForm');

    if (!form) {
        console.error('contactForm not found');
        return;
    }

    form.addEventListener('submit', function (e) {
        e.preventDefault();

        // GET VALUES
        const name    = document.getElementById('name').value.trim();
        const email   = document.getElementById('email').value.trim();
        const subject = document.getElementById('subject').value.trim();
        const message = document.getElementById('message').value.trim();

        // VALIDATE
        if (!name || !email || !subject || !message) {
            alert('Please fill all fields.');
            return;
        }

        // BUILD WHATSAPP MESSAGE
        const whatsappMessage =
            '🔔 *NEW CONTACT FORM SUBMISSION*\n\n' +
            '👤 *Name:* '    + name    + '\n' +
            '📧 *Email:* '   + email   + '\n' +
            '📌 *Subject:* ' + subject + '\n' +
            '💬 *Message:* ' + message + '\n\n' +
            '_Sent from V Branding & Advertising Website_';

        // ENCODE FOR URL
        const encodedMessage = encodeURIComponent(whatsappMessage);

        // OWNER NUMBER WITH COUNTRY CODE
        const ownerNumber = '919361681427';

        // OPEN WHATSAPP
        const whatsappURL = 'https://wa.me/' + ownerNumber + '?text=' + encodedMessage;
        window.open(whatsappURL, '_blank');

        // CLEAR FORM
        form.reset();

        // GO TO THANK YOU PAGE AFTER 2 SECONDS
        setTimeout(function () {
            window.location.href = 'thankyou.html';
        }, 2000);
    });
});