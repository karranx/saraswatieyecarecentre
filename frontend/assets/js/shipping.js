// Shipping & Delivery Page JavaScript

// Toggle shipping sections
function toggleShipping(header) {
    const content = header.nextElementSibling;
    const icon = header.querySelector('i:last-child');
    
    // Close all other sections
    document.querySelectorAll('.shipping-content').forEach(section => {
        if (section !== content) {
            section.classList.remove('active');
            section.previousElementSibling.classList.remove('active');
        }
    });
    
    // Toggle current section
    content.classList.toggle('active');
    header.classList.toggle('active');
}

// Add animation delays for staggered entrance
document.addEventListener('DOMContentLoaded', function() {
    const elements = document.querySelectorAll('.fade-in, .slide-in-left, .slide-in-right');
    
    elements.forEach((element, index) => {
        element.style.animationDelay = `${index * 0.2}s`;
    });

    // Add scroll animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe all shipping sections
    document.querySelectorAll('.shipping-section').forEach(section => {
        observer.observe(section);
    });

    // Add hover effects for contact items
    document.querySelectorAll('.contact-item').forEach(item => {
        item.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.05)';
            this.style.transition = 'transform 0.3s ease';
        });
        
        item.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
        });
    });

    // Add smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Add loading animation for page elements
    const loadingElements = document.querySelectorAll('.shipping-section, .important-notice, .contact-section');
    loadingElements.forEach((element, index) => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(20px)';
        
        setTimeout(() => {
            element.style.transition = 'all 0.6s ease';
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        }, index * 100);
    });
});

// Add keyboard navigation support
document.addEventListener('keydown', function(e) {
    if (e.key === 'Enter' || e.key === ' ') {
        const focusedElement = document.activeElement;
        if (focusedElement.classList.contains('shipping-header')) {
            e.preventDefault();
            toggleShipping(focusedElement);
        }
    }
});

// Add touch support for mobile devices
let touchStartY = 0;
let touchEndY = 0;

document.addEventListener('touchstart', function(e) {
    touchStartY = e.changedTouches[0].screenY;
});

document.addEventListener('touchend', function(e) {
    touchEndY = e.changedTouches[0].screenY;
    handleSwipe();
});

function handleSwipe() {
    const swipeThreshold = 50;
    const diff = touchStartY - touchEndY;
    
    if (Math.abs(diff) > swipeThreshold) {
        if (diff > 0) {
            // Swipe up - could be used to expand sections
            const activeSection = document.querySelector('.shipping-header.active');
            if (activeSection) {
                const nextSection = activeSection.parentElement.nextElementSibling;
                if (nextSection && nextSection.classList.contains('shipping-section')) {
                    nextSection.scrollIntoView({ behavior: 'smooth' });
                }
            }
        } else {
            // Swipe down - could be used to collapse sections
            const activeSection = document.querySelector('.shipping-header.active');
            if (activeSection) {
                toggleShipping(activeSection);
            }
        }
    }
}

// Add accessibility improvements
function enhanceAccessibility() {
    // Add ARIA labels to shipping headers
    document.querySelectorAll('.shipping-header').forEach((header, index) => {
        header.setAttribute('role', 'button');
        header.setAttribute('tabindex', '0');
        header.setAttribute('aria-expanded', 'false');
        header.setAttribute('aria-controls', `shipping-content-${index}`);
        
        const content = header.nextElementSibling;
        content.setAttribute('id', `shipping-content-${index}`);
        content.setAttribute('aria-labelledby', `shipping-header-${index}`);
        
        header.setAttribute('id', `shipping-header-${index}`);
    });

    // Add focus indicators
    document.querySelectorAll('.shipping-header').forEach(header => {
        header.addEventListener('focus', function() {
            this.style.outline = '2px solid #7157A0';
            this.style.outlineOffset = '2px';
        });
        
        header.addEventListener('blur', function() {
            this.style.outline = 'none';
        });
    });
}

// Initialize accessibility features
document.addEventListener('DOMContentLoaded', enhanceAccessibility);

// Add performance optimization
function optimizePerformance() {
    // Lazy load images if any
    const images = document.querySelectorAll('img[data-src]');
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove('lazy');
                imageObserver.unobserve(img);
            }
        });
    });

    images.forEach(img => imageObserver.observe(img));
}

// Initialize performance optimizations
document.addEventListener('DOMContentLoaded', optimizePerformance);
