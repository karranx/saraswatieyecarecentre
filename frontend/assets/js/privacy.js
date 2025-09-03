// Toggle Privacy Policy sections
function togglePrivacy(header) {
    const content = header.nextElementSibling;
    const icon = header.querySelector('i:last-child');

    // Close all other sections
    document.querySelectorAll('.privacy-content').forEach(section => {
        if (section !== content) {
            section.classList.remove('active');
            if (section.previousElementSibling) {
                section.previousElementSibling.classList.remove('active');
            }
        }
    });

    // Toggle current section
    content.classList.toggle('active');
    header.classList.toggle('active');
}

// Enhance interactions and scroll animations
document.addEventListener('DOMContentLoaded', function() {
    // Add animation delays for staggered entrance
    const elements = document.querySelectorAll('.fade-in, .slide-in-left, .slide-in-right');
    elements.forEach((element, index) => {
        element.style.animationDelay = `${index * 0.2}s`;
    });

    // Intersection Observer for scroll animations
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

    // Observe all privacy sections
    document.querySelectorAll('.privacy-section').forEach(section => {
        observer.observe(section);
    });

    // Enhanced hover effects for contact items
    document.querySelectorAll('.contact-item').forEach(item => {
        item.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.05)';
            this.style.transition = 'transform 0.3s ease';
        });
        
        item.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
        });
    });

    // Enhanced hover effects for privacy sections
    document.querySelectorAll('.privacy-section').forEach(section => {
        section.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px)';
            this.style.boxShadow = '0 15px 40px rgba(113, 87, 160, 0.2)';
        });
        
        section.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
            this.style.boxShadow = '0 5px 20px rgba(0,0,0,0.1)';
        });
    });

    // Smooth scrolling for anchor links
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

    // Add loading animation for privacy content
    document.querySelectorAll('.privacy-content').forEach(content => {
        content.addEventListener('transitionend', function() {
            if (this.classList.contains('active')) {
                this.style.background = 'linear-gradient(135deg, #f8f9fa 0%, #ffffff 100%)';
            }
        });
    });

    // Enhanced accessibility for keyboard navigation
    document.querySelectorAll('.privacy-header').forEach(header => {
        header.addEventListener('keydown', function(e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                togglePrivacy(this);
            }
        });
        
        // Add tabindex for keyboard navigation
        header.setAttribute('tabindex', '0');
        header.setAttribute('role', 'button');
        header.setAttribute('aria-expanded', 'false');
        header.setAttribute('aria-controls', 'privacy-content');
    });

    // Update ARIA attributes when toggling
    function updateAriaAttributes(header, content) {
        const isExpanded = content.classList.contains('active');
        header.setAttribute('aria-expanded', isExpanded);
        
        if (isExpanded) {
            content.setAttribute('aria-hidden', 'false');
        } else {
            content.setAttribute('aria-hidden', 'true');
        }
    }

    // Override togglePrivacy to include ARIA updates
    window.togglePrivacy = function(header) {
        const content = header.nextElementSibling;
        const icon = header.querySelector('i:last-child');

        // Close all other sections
        document.querySelectorAll('.privacy-content').forEach(section => {
            if (section !== content) {
                section.classList.remove('active');
                if (section.previousElementSibling) {
                    section.previousElementSibling.classList.remove('active');
                    updateAriaAttributes(section.previousElementSibling, section);
                }
            }
        });

        // Toggle current section
        content.classList.toggle('active');
        header.classList.toggle('active');
        
        // Update ARIA attributes
        updateAriaAttributes(header, content);
    };

    // Add focus indicators for better accessibility
    document.querySelectorAll('.privacy-header, .contact-item, .back-btn').forEach(element => {
        element.addEventListener('focus', function() {
            this.style.outline = '2px solid #7157A0';
            this.style.outlineOffset = '2px';
        });
        
        element.addEventListener('blur', function() {
            this.style.outline = 'none';
        });
    });

    // Performance optimization: Debounce scroll events
    let scrollTimeout;
    window.addEventListener('scroll', function() {
        if (scrollTimeout) {
            clearTimeout(scrollTimeout);
        }
        
        scrollTimeout = setTimeout(function() {
            // Update scroll indicator or perform scroll-based animations
            const scrollIndicator = document.querySelector('.scroll-indicator');
            if (scrollIndicator) {
                const scrollPercent = (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100;
                scrollIndicator.style.width = scrollPercent + '%';
            }
        }, 10);
    });

    // Add loading states for better UX
    document.querySelectorAll('.privacy-section').forEach(section => {
        const header = section.querySelector('.privacy-header');
        const content = section.querySelector('.privacy-content');
        
        if (header && content) {
            // Add loading indicator
            const loadingIndicator = document.createElement('div');
            loadingIndicator.className = 'loading-indicator';
            loadingIndicator.innerHTML = '<i class="fas fa-spinner fa-spin"></i>';
            loadingIndicator.style.cssText = `
                position: absolute;
                top: 50%;
                right: 20px;
                transform: translateY(-50%);
                color: rgba(255,255,255,0.7);
                display: none;
            `;
            
            header.appendChild(loadingIndicator);
            
            // Show loading when expanding
            header.addEventListener('click', function() {
                if (!content.classList.contains('active')) {
                    loadingIndicator.style.display = 'block';
                    
                    // Hide loading after animation
                    setTimeout(() => {
                        loadingIndicator.style.display = 'none';
                    }, 300);
                }
            });
        }
    });

    // Add print styles for privacy policy
    const printButton = document.createElement('button');
    printButton.innerHTML = '<i class="fas fa-print"></i> Print Policy';
    printButton.className = 'print-btn';
    printButton.style.cssText = `
        position: fixed;
        top: 150px;
        right: 20px;
        background: linear-gradient(135deg, #7157A0 0%, #8B6BC4 100%);
        color: white;
        border: none;
        padding: 12px 20px;
        border-radius: 25px;
        cursor: pointer;
        box-shadow: 0 5px 15px rgba(113, 87, 160, 0.3);
        z-index: 1000;
        transition: all 0.3s ease;
    `;
    
    printButton.addEventListener('click', function() {
        window.print();
    });
    
    printButton.addEventListener('mouseenter', function() {
        this.style.transform = 'scale(1.05)';
        this.style.boxShadow = '0 8px 25px rgba(113, 87, 160, 0.4)';
    });
    
    printButton.addEventListener('mouseleave', function() {
        this.style.transform = 'scale(1)';
        this.style.boxShadow = '0 5px 15px rgba(113, 87, 160, 0.3)';
    });
    
    // Add print button to page
    document.body.appendChild(printButton);
    
    // Hide print button on mobile
    if (window.innerWidth <= 768) {
        printButton.style.display = 'none';
    }
    
    window.addEventListener('resize', function() {
        if (window.innerWidth <= 768) {
            printButton.style.display = 'none';
        } else {
            printButton.style.display = 'block';
        }
    });
});

// Add print-specific styles
const printStyles = document.createElement('style');
printStyles.textContent = `
    @media print {
        .privacy-header { 
            background: #7157A0 !important; 
            color: white !important; 
        }
        .privacy-content.active { 
            display: block !important; 
            max-height: none !important; 
        }
        .privacy-section { 
            break-inside: avoid; 
            page-break-inside: avoid; 
        }
        .back-home, .print-btn, .whatsapp-btn, .footer { 
            display: none !important; 
        }
        .page-header { 
            background: #7157A0 !important; 
            color: white !important; 
        }
    }
`;
document.head.appendChild(printStyles);
