document.addEventListener('DOMContentLoaded', () => {
    // Custom Cursor
    const cursor = document.getElementById('cursor');
    
    // Disable custom cursor on touch devices where pointer is not fine
    if (window.matchMedia("(pointer: fine)").matches) {
        document.addEventListener('mousemove', (e) => {
            cursor.style.left = e.clientX + 'px';
            cursor.style.top = e.clientY + 'px';
        });

        // Add hover effects for interactive elements
        const interactives = document.querySelectorAll('a, button, .card, .challenge-box');
        interactives.forEach(el => {
            el.addEventListener('mouseenter', () => {
                cursor.style.width = '40px';
                cursor.style.height = '40px';
                cursor.style.backgroundColor = 'rgba(59, 130, 246, 0.15)';
                cursor.style.borderColor = 'rgba(99, 102, 241, 0.8)';
            });
            el.addEventListener('mouseleave', () => {
                cursor.style.width = '20px';
                cursor.style.height = '20px';
                cursor.style.backgroundColor = 'transparent';
                cursor.style.borderColor = 'var(--primary-color)';
            });
        });
    } else {
        cursor.style.display = 'none';
    }

    // Scroll Animation Observer (Intersection Observer)
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target); // Trigger only once
            }
        });
    }, observerOptions);

    // Initial animations
    setTimeout(() => {
        const heroContent = document.querySelector('.hero-content.fade-in');
        if (heroContent) heroContent.classList.add('visible');
    }, 100);

    // Observe scroll sections
    document.querySelectorAll('.slide-up').forEach(element => {
        observer.observe(element);
    });
});
