document.addEventListener('DOMContentLoaded', () => {
    // Intersection Observer for reveal animations on scroll
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                // Don't unobserve so it doesn't animate again if we want it to be a one-time animation
                // For this, we'll let it be one-time
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const glassElements = document.querySelectorAll('.glass');
    glassElements.forEach(el => observer.observe(el));

    // Update active nav link based on scroll position
    const navLinks = document.querySelectorAll('.navbar a');
    const sections = document.querySelectorAll('.section');
    
    window.addEventListener('scroll', () => {
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (pageYOffset >= (sectionTop - sectionHeight / 3)) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').includes(current)) {
                link.classList.add('active');
            }
        });
    });

    // Make the first section visible immediately on load (or after a slight delay)
    setTimeout(() => {
        const firstGlass = document.querySelector('#section1 .glass');
        if(firstGlass) {
            firstGlass.classList.add('visible');
        }
    }, 100);
});
