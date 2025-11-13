// ===== EXPERTISE MODAL FUNCTIONALITY =====
document.addEventListener('DOMContentLoaded', function() {
    initializeExpertiseModals();
});

function initializeExpertiseModals() {
    const cards = document.querySelectorAll('.expertise-card');
    const modals = document.querySelectorAll('.expertise-modal');
    const closeButtons = document.querySelectorAll('.close-modal');

    // Only initialize if on expertise page
    if (cards.length > 0) {
        // Open modal on card click
        cards.forEach((card) => {
            card.addEventListener('click', function() {
                const expertiseId = this.getAttribute('data-expertise');
                const modal = document.getElementById(`modal-${expertiseId}`);
                
                if (modal) {
                    modal.classList.add('active');
                    document.body.style.overflow = 'hidden';
                }
            });
        });

        // Close modal on close button click
        closeButtons.forEach((btn) => {
            btn.addEventListener('click', function() {
                const modal = this.closest('.expertise-modal');
                closeModal(modal);
            });
        });

        // Close modal on background click
        modals.forEach((modal) => {
            modal.addEventListener('click', function(e) {
                if (e.target === this) {
                    closeModal(this);
                }
            });
        });

        // Close modal on Escape key
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape') {
                modals.forEach(modal => {
                    if (modal.classList.contains('active')) {
                        closeModal(modal);
                    }
                });
            }
        });
    }
}

function closeModal(modal) {
    if (modal) {
        modal.classList.remove('active');
        document.body.style.overflow = '';
    }
}

// ===== EXPERTISE PAGE ANIMATIONS =====
function setupExpertiseAnimations() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                entry.target.style.transition = 'all 0.8s ease';
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

    // Animate expertise cards
    document.querySelectorAll('.expertise-card').forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        observer.observe(card);
    });
}

// Initialize animations when page loads
document.addEventListener('DOMContentLoaded', function() {
    setupExpertiseAnimations();
});