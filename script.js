/*==================== SHOW MENU ====================*/
const navMenu = document.getElementById('nav-menu'),
    navToggle = document.getElementById('nav-toggle'),
    navClose = document.getElementById('nav-close')

/*===== MENU SHOW =====*/
/* Validate if constant exists */
if (navToggle) {
    navToggle.addEventListener('click', () => {
        navMenu.classList.add('show-menu')
    })
}

/*===== MENU HIDDEN =====*/
/* Validate if constant exists */
if (navClose) {
    navClose.addEventListener('click', () => {
        navMenu.classList.remove('show-menu')
    })
}

/*==================== REMOVE MENU MOBILE ====================*/
const navLink = document.querySelectorAll('.nav-link')

function linkAction() {
    const navMenu = document.getElementById('nav-menu')
    // When we click on each nav-link, we remove the show-menu class
    navMenu.classList.remove('show-menu')
}
navLink.forEach(n => n.addEventListener('click', linkAction))

/*==================== CHANGE BACKGROUND HEADER ====================*/
function scrollHeader() {
    const header = document.getElementById('header')
    // When the scroll is greater than 80 viewport height, add the scroll-header class to the header tag
    if (this.scrollY >= 80) header.classList.add('scroll-header'); else header.classList.remove('scroll-header')
}
window.addEventListener('scroll', scrollHeader)

/*==================== SCROLL SECTIONS ACTIVE LINK ====================*/
const sections = document.querySelectorAll('section[id]')

function scrollActive() {
    const scrollY = window.pageYOffset

    sections.forEach(current => {
        const sectionHeight = current.offsetHeight
        const sectionTop = current.offsetTop - 100;
        sectionId = current.getAttribute('id')

        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            document.querySelector('.nav-menu a[href*=' + sectionId + ']').classList.add('active-link')
        } else {
            document.querySelector('.nav-menu a[href*=' + sectionId + ']').classList.remove('active-link')
        }
    })
}
window.addEventListener('scroll', scrollActive)

/*==================== SHOW SCROLL UP ====================*/
function scrollUp() {
    const scrollUp = document.getElementById('scroll-up');
    // When the scroll is higher than 560 viewport height, add the show-scroll class to the a tag with the scroll-top class
    if (this.scrollY >= 560) scrollUp.classList.add('show-scroll'); else scrollUp.classList.remove('show-scroll')
}
window.addEventListener('scroll', scrollUp)

/*==================== SCROLL REVEAL ANIMATION ====================*/
function reveal() {
    var reveals = document.querySelectorAll(".reveal");

    for (var i = 0; i < reveals.length; i++) {
        var windowHeight = window.innerHeight;
        var elementTop = reveals[i].getBoundingClientRect().top;
        var elementVisible = 100;

        if (elementTop < windowHeight - elementVisible) {
            reveals[i].classList.add("active");
        }
    }
}
window.addEventListener("scroll", reveal);

// Trigger reveal on load
reveal();

// Add 'reveal' class to sections for animation
document.addEventListener('DOMContentLoaded', () => {
    // Add header id dynamically since it was missing in HTML but expected by JS
    document.querySelector('header').setAttribute('id', 'header');

    const elementsToReveal = document.querySelectorAll('.section-title, .section-subtitle, .about-data, .skills-content, .project-card, .services-content, .contact-data, .contact-form, .hero-data, .hero-image');
    elementsToReveal.forEach((el, index) => {
        el.classList.add('reveal');
        // Add slightly different delays for stagger effect
        el.style.transitionDelay = `${(index % 3) * 0.15}s`;
    });

    // Initial trigger
    setTimeout(reveal, 100);
});

/*==================== DYNAMIC TYPING EFFECT ====================*/
// Simple typing swap without external library
const typingText = document.querySelector('.typing-text');
const words = ['Software Developer', 'Programmer', 'AI/ML Enthusiast'];
let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeEffect() {
    const currentWord = words[wordIndex];

    if (isDeleting) {
        typingText.textContent = currentWord.substring(0, charIndex - 1);
        charIndex--;
    } else {
        typingText.textContent = currentWord.substring(0, charIndex + 1);
        charIndex++;
    }

    let typeSpeed = 100;

    if (isDeleting) {
        typeSpeed /= 2; // Delete faster
    }

    // Reached end of word
    if (!isDeleting && charIndex === currentWord.length) {
        isDeleting = true;
        typeSpeed = 1500; // Pause at the end of word
    }
    // Completed deleting
    else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        wordIndex = (wordIndex + 1) % words.length; // Next word
        typeSpeed = 500; // Pause before typing new word
    }

    setTimeout(typeEffect, typeSpeed);
}

// Start typing effect on load
document.addEventListener('DOMContentLoaded', () => {
    if (typingText) setTimeout(typeEffect, 1000);
});

/*==================== CONTACT FORM - GOOGLE FORM SUBMISSION ====================*/
document.addEventListener('DOMContentLoaded', () => {
    const contactForm = document.getElementById('contact-form');
    const successMsg = document.getElementById('form-success');
    const submitBtn = document.getElementById('submit-btn');
    const hiddenIframe = document.querySelector('iframe[name="hidden-iframe"]');

    if (contactForm && hiddenIframe) {
        // When the hidden iframe loads (Google redirects here after submission)
        hiddenIframe.addEventListener('load', () => {
            // Only trigger after the form has been submitted (not initial load)
            if (contactForm.dataset.submitted === 'true') {
                // Show success message
                successMsg.style.display = 'block';
                // Reset form fields
                contactForm.reset();
                // Reset submit button
                submitBtn.innerHTML = 'Send Message <i class="fas fa-paper-plane button-icon"></i>';
                submitBtn.disabled = false;
                // Hide success message after 5 seconds
                setTimeout(() => { successMsg.style.display = 'none'; }, 5000);
                contactForm.dataset.submitted = 'false';
            }
        });

        contactForm.addEventListener('submit', () => {
            // Mark form as submitted so iframe load event knows to react
            contactForm.dataset.submitted = 'true';
            // Update button to show sending state
            submitBtn.innerHTML = 'Sending... <i class="fas fa-spinner fa-spin button-icon"></i>';
            submitBtn.disabled = true;
        });
    }
});
