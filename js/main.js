const slides = document.querySelectorAll('.slide');
const dots = document.querySelectorAll('.dot');
const prevBtn = document.querySelector('.prev');
const nextBtn = document.querySelector('.next');
const navToggle = document.querySelector('.nav-toggle');
const navMenu = document.querySelector('.nav-menu');
const navToggleInput = document.querySelector('.nav-toggle-input');
let currentSlide = 0;

function closeMobileNavigation() {
    if (!navToggle || !navMenu) {
        return;
    }

    navMenu.classList.remove('is-open');
    navToggle.classList.remove('is-open');
    if (navToggleInput) {
        navToggleInput.checked = false;
    }
    navToggle.setAttribute('aria-expanded', 'false');
    navToggle.setAttribute('aria-label', 'Open navigation');
}

function toggleMobileNavigation(toggle = navToggle) {
    if (!toggle || !navMenu) {
        return;
    }

    const isOpen = navMenu.classList.toggle('is-open');

    toggle.classList.toggle('is-open', isOpen);
    if (navToggleInput) {
        navToggleInput.checked = isOpen;
    }
    toggle.setAttribute('aria-expanded', String(isOpen));
    toggle.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
}

window.toggleMobileNavigation = toggleMobileNavigation;

if (navToggle && navMenu) {
    const syncMobileNav = () => {
        const isMobile = window.matchMedia('(max-width: 768px)').matches;

        navToggle.style.display = isMobile ? 'flex' : '';

        if (!isMobile) {
            closeMobileNavigation();
        }
    };

    syncMobileNav();
    window.addEventListener('resize', syncMobileNav);

    navMenu.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', closeMobileNavigation);
    });
}

function showSlide(index) {
    if (!slides.length || !dots.length) {
        return;
    }

    slides.forEach(slide => slide.classList.remove('active'));
    dots.forEach(dot => dot.classList.remove('active'));

    slides[index].classList.add('active');
    dots[index].classList.add('active');
}

function nextSlide() {
    currentSlide = (currentSlide + 1) % slides.length;
    showSlide(currentSlide);
}

function prevSlide() {
    currentSlide = (currentSlide - 1 + slides.length) % slides.length;
    showSlide(currentSlide);
}

if (slides.length && dots.length && prevBtn && nextBtn) {
    nextBtn.addEventListener('click', nextSlide);
    prevBtn.addEventListener('click', prevSlide);

    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            currentSlide = index;
            showSlide(currentSlide);
        });
    });

    setInterval(nextSlide, 6000);
}

const newsletterForm = document.getElementById('newsletterForm');

if (newsletterForm) {
    newsletterForm.addEventListener('submit', function(e) {
        e.preventDefault();

        const name = this.querySelector('input[type="text"]').value;
        const email = this.querySelector('input[type="email"]').value;

        if (name && validateEmail(email)) {
            alert('Thank you for subscribing!');
            this.reset();
        }
    });
}

function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const targetSelector = this.getAttribute('href');
        const target = targetSelector && targetSelector !== '#'
            ? document.querySelector(targetSelector)
            : null;

        if (!target) {
            return;
        }

        e.preventDefault();
        target.scrollIntoView({
            behavior: 'smooth'
        });
    });
});

function openModal(id) {
    const modal = document.getElementById(id);

    if (!modal) {
        return;
    }

    modal.style.display = 'flex';
    document.body.style.overflow = 'hidden';
}

function closeModal(id) {
    const modal = document.getElementById(id);

    if (!modal) {
        return;
    }

    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
}

function openSingleUnitModal() {
    openModal('singleUnitModal');
}

function closeSingleUnitModal() {
    closeModal('singleUnitModal');
}

function openGymModal() {
    openModal('gymModal');
}

function closeGymModal() {
    closeModal('gymModal');
}

function openStudyModal() {
    openModal('studyModal');
}

function closeStudyModal() {
    closeModal('studyModal');
}

function openPoolModal() {
    openModal('poolModal');
}

function closePoolModal() {
    closeModal('poolModal');
}

window.addEventListener('click', function(event) {
    const singleUnitModal = document.getElementById('singleUnitModal');
    const gymModal = document.getElementById('gymModal');
    const studyModal = document.getElementById('studyModal');
    const poolModal = document.getElementById('poolModal');
    if (singleUnitModal && event.target == singleUnitModal) {
        closeSingleUnitModal();
    }
    if (gymModal && event.target == gymModal) {
        closeGymModal();
    }
    if (studyModal && event.target == studyModal) {
        closeStudyModal();
    }
    if (poolModal && event.target == poolModal) {
        closePoolModal();
    }
});

const contactForm = document.getElementById('contactForm');

if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();

        const firstName = this.firstName.value.trim();
        const lastName  = this.lastName.value.trim();
        const email     = this.email.value.trim();
        const inquiry   = this.inquiry.value;
        const message   = this.message.value.trim();

        if (!firstName || !lastName) { alert('Please enter your full name.'); return; }
        if (!validateEmail(email))   { alert('Please enter a valid email address.'); return; }
        if (!inquiry)                { alert('Please select an inquiry type.'); return; }
        if (!message)                { alert('Please add a message before submitting.'); return; }

        this.style.display = 'none';
        document.getElementById('formSuccess').style.display = 'block';
    });
}

function changeLanguage(lang) {
    alert('Language changed to ' + lang);
}
