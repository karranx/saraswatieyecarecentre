// Toggle T&C sections
function toggleTnc(header) {
    const content = header.nextElementSibling;
    const icon = header.querySelector('i:last-child');

    document.querySelectorAll('.tnc-content').forEach(section => {
        if (section !== content) {
            section.classList.remove('active');
            if (section.previousElementSibling) {
                section.previousElementSibling.classList.remove('active');
            }
        }
    });

    content.classList.toggle('active');
    header.classList.toggle('active');
}

// Enhance interactions and scroll animations
document.addEventListener('DOMContentLoaded', function() {
    const elements = document.querySelectorAll('.fade-in, .slide-in-left, .slide-in-right');
    elements.forEach((element, index) => {
        element.style.animationDelay = `${index * 0.2}s`;
    });

    const observerOptions = { threshold: 0.1, rootMargin: '0px 0px -50px 0px' };
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    document.querySelectorAll('.tnc-section').forEach(section => observer.observe(section));

    document.querySelectorAll('.contact-item').forEach(item => {
        item.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.05)';
            this.style.transition = 'transform 0.3s ease';
        });
        item.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
        });
    });
});
