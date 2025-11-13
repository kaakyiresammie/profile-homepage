// ===== WEBSITE INITIALIZATION =====
document.addEventListener('DOMContentLoaded', function() {
    initializeWebsite();
});

function initializeWebsite() {
    setupMobileNavigation();
    setupActivePage();
    setupSmoothScrolling();
    setupAnimations();
    setupImagePopups();
    setupFormValidation();
    setupScrollEffects();
}

// ===== MOBILE NAVIGATION =====
function setupMobileNavigation() {
    const menuToggle = document.getElementById('menuToggle');
    const navLinks = document.getElementById('navLinks');
    
    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', function() {
            navLinks.classList.toggle('active');
            const icon = menuToggle.querySelector('i');
            icon.classList.toggle('fa-bars');
            icon.classList.toggle('fa-times');
        });
        
        // Close mobile menu when clicking on links
        document.querySelectorAll('.nav-links a').forEach(item => {
            item.addEventListener('click', () => {
                navLinks.classList.remove('active');
                menuToggle.querySelector('i').classList.replace('fa-times', 'fa-bars');
            });
        });
    }
}

// ===== ACTIVE PAGE INDICATOR =====
function setupActivePage() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.nav-links a').forEach(link => {
        const linkPage = link.getAttribute('href');
        if (linkPage === currentPage || (currentPage === '' && linkPage === 'index.html')) {
            link.classList.add('active');
        }
    });
}

// ===== SMOOTH SCROLLING =====
function setupSmoothScrolling() {
    document.querySelectorAll('a[href^="#"]').forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href !== '#' && href.startsWith('#')) {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    const headerHeight = document.querySelector('header').offsetHeight;
                    window.scrollTo({ top: target.offsetTop - headerHeight - 20, behavior: 'smooth' });
                }
            }
        });
    });
}

// ===== ANIMATIONS =====
function setupAnimations() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

    document.querySelectorAll('.fade-in, .timeline-item, .expertise-card, .education-item').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'all 0.8s ease';
        observer.observe(el);
    });
}

// ===== IMAGE POPUPS =====
function setupImagePopups() {
    document.querySelectorAll('.profile-pic, .timeline-image').forEach(img => {
        img.addEventListener('click', function() {
            const imageSrc = this.src || this.querySelector('img')?.src;
            if (imageSrc) openImagePopup(imageSrc);
        });
    });
}

function openImagePopup(imageSrc) {
    const popup = document.createElement('div');
    popup.className = 'image-popup';
    popup.innerHTML = `<div class="image-popup-content">
        <span class="close-popup">&times;</span>
        <img src="${imageSrc}" alt="Enlarged view">
    </div>`;
    document.body.appendChild(popup);
    document.body.style.overflow = 'hidden';

    popup.querySelector('.close-popup').addEventListener('click', () => closeImagePopup());
    popup.addEventListener('click', (e) => { if (e.target === popup) closeImagePopup(); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeImagePopup(); });
}

function closeImagePopup() {
    const popup = document.querySelector('.image-popup');
    if (popup) { popup.remove(); document.body.style.overflow = ''; }
}

// ===== FORM VALIDATION =====
function setupFormValidation() {
    const contactForm = document.querySelector('form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            if (validateForm(this)) showFormSuccess(this);
        });
    }
}

function validateForm(form) {
    let isValid = true;
    form.querySelectorAll('input[required], textarea[required]').forEach(input => {
        if (!input.value.trim()) {
            showFieldError(input, 'This field is required');
            isValid = false;
        } else if (input.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value)) {
            showFieldError(input, 'Please enter a valid email address');
            isValid = false;
        } else {
            clearFieldError(input);
        }
    });
    return isValid;
}

function showFieldError(field, message) {
    field.classList.add('error');
    let errorElement = field.parentNode.querySelector('.error-message');
    if (!errorElement) {
        errorElement = document.createElement('div');
        errorElement.className = 'error-message';
        field.parentNode.appendChild(errorElement);
    }
    errorElement.textContent = message;
}

function clearFieldError(field) {
    field.classList.remove('error');
    const errorElement = field.parentNode.querySelector('.error-message');
    if (errorElement) errorElement.remove();
}

function showFormSuccess(form) {
    const submitBtn = form.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
    submitBtn.disabled = true;

    setTimeout(() => {
        alert('Thank you! Your message has been sent successfully.');
        form.reset();
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
    }, 2000);
}

// ===== SCROLL EFFECTS =====
function setupScrollEffects() {
    const header = document.querySelector('header');
    window.addEventListener('scroll', () => {
        header.classList.toggle('scrolled', window.scrollY > 100);
        toggleBackToTop();
    });
    createBackToTopButton();
}

function createBackToTopButton() {
    const backToTop = document.createElement('button');
    backToTop.id = 'backToTop';
    backToTop.innerHTML = '<i class="fas fa-chevron-up"></i>';
    backToTop.setAttribute('aria-label', 'Back to top');
    backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
    document.body.appendChild(backToTop);
}

function toggleBackToTop() {
    const backToTop = document.getElementById('backToTop');
    if (backToTop) backToTop.classList.toggle('visible', window.scrollY > 300);
}