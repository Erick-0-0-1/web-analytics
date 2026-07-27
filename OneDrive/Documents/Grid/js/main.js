const slides = document.querySelectorAll('.slide');
const dots = document.querySelectorAll('.dot');
const prevBtn = document.querySelector('.prev');
const nextBtn = document.querySelector('.next');
let currentSlide = 0;

function showSlide(index) {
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

nextBtn.addEventListener('click', nextSlide);
prevBtn.addEventListener('click', prevSlide);

dots.forEach((dot, index) => {
    dot.addEventListener('click', () => {
        currentSlide = index;
        showSlide(currentSlide);
    });
});

setInterval(nextSlide, 6000);

document.getElementById('newsletterForm').addEventListener('submit', function(e) {
    e.preventDefault();

    const name = this.querySelector('input[type="text"]').value;
    const email = this.querySelector('input[type="email"]').value;

    if (name && validateEmail(email)) {
        alert('Thank you for subscribing!');
        this.reset();
    }
});

function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

function openSingleUnitModal() {
    document.getElementById('singleUnitModal').style.display = 'flex';
    document.body.style.overflow = 'hidden';
}

function closeSingleUnitModal() {
    document.getElementById('singleUnitModal').style.display = 'none';
    document.body.style.overflow = 'auto';
}

function openGymModal() {
    document.getElementById('gymModal').style.display = 'flex';
    document.body.style.overflow = 'hidden';
}

function closeGymModal() {
    document.getElementById('gymModal').style.display = 'none';
    document.body.style.overflow = 'auto';
}

function openStudyModal() {
    document.getElementById('studyModal').style.display = 'flex';
    document.body.style.overflow = 'hidden';
}

function closeStudyModal() {
    document.getElementById('studyModal').style.display = 'none';
    document.body.style.overflow = 'auto';
}

function openPoolModal() {
    document.getElementById('poolModal').style.display = 'flex';
    document.body.style.overflow = 'hidden';
}

function closePoolModal() {
    document.getElementById('poolModal').style.display = 'none';
    document.body.style.overflow = 'auto';
}

window.onclick = function(event) {
    const singleUnitModal = document.getElementById('singleUnitModal');
    const gymModal = document.getElementById('gymModal');
    const studyModal = document.getElementById('studyModal');
    const poolModal = document.getElementById('poolModal');
    if (event.target == singleUnitModal) {
        closeSingleUnitModal();
    }
    if (event.target == gymModal) {
        closeGymModal();
    }
    if (event.target == studyModal) {
        closeStudyModal();
    }
    if (event.target == poolModal) {
        closePoolModal();
    }
}

document.getElementById('contactForm').addEventListener('submit', function(e) {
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

function changeLanguage(lang) {
    alert('Language changed to ' + lang);
}
