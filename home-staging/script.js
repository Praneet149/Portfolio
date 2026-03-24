document.addEventListener('DOMContentLoaded', () => {
    // 1. Custom Cursor Glow Setup
    const cursorGlow = document.querySelector('.cursor-glow');
    
    // Only enable custom cursor effect for non-touch devices
    if (window.matchMedia("(pointer: fine)").matches) {
        document.addEventListener('mousemove', (e) => {
            cursorGlow.style.left = e.clientX + 'px';
            cursorGlow.style.top = e.clientY + 'px';
        });
    } else {
        cursorGlow.style.display = 'none';
    }

    // 2. Navbar Scroll Effect
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // 3. Intersection Observer for Scroll Reveal Animations
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const delay = entry.target.getAttribute('data-delay') || 0;
                setTimeout(() => {
                    entry.target.classList.add('aos-animate');
                }, delay);
                // Unobserve after animating once
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const animatedElements = document.querySelectorAll('[data-aos]');
    animatedElements.forEach(el => observer.observe(el));

    // Force animate elements that are immediately visible on load
    setTimeout(() => {
        animatedElements.forEach(el => {
            const rect = el.getBoundingClientRect();
            if(rect.top < window.innerHeight) {
                 const delay = el.getAttribute('data-delay') || 0;
                setTimeout(() => {
                    el.classList.add('aos-animate');
                }, delay);
                observer.unobserve(el);
            }
        });
    }, 100);

    // 4. Parallax 3D Effect on Hero Mockups
    const scene = document.getElementById('scene');
    if (scene && window.matchMedia("(min-width: 1024px)").matches) {
        
        // Define all elements that will react to mouse
        const layers = [
            { el: document.querySelector('.mockup-back'), depth: 0.05 },
            { el: document.querySelector('.mockup-front'), depth: 0.15 },
            { el: document.querySelector('.el-1'), depth: 0.25 },
            { el: document.querySelector('.el-2'), depth: 0.3 }
        ];

        document.addEventListener('mousemove', (e) => {
            const centerX = window.innerWidth / 2;
            const centerY = window.innerHeight / 2;
            
            // Calculate mouse distance from center
            const moveX = (e.clientX - centerX) / centerX;
            const moveY = (e.clientY - centerY) / centerY;

            layers.forEach(layer => {
                if (layer.el) {
                    // Calculate translation based on depth
                    const tx = moveX * layer.depth * 100;
                    const ty = moveY * layer.depth * 100;
                    
                    // Maintain original 3D transformations for mockups
                    if (layer.el.classList.contains('mockup-back')) {
                        layer.el.style.transform = `translateX(${tx}px) translateY(${ty}px) translateZ(-100px)`;
                    } else if (layer.el.classList.contains('mockup-front')) {
                        // Also add slight rotation for front mockup to make it feel more dynamic
                        const rotX = -moveY * 5;
                        const rotY = moveX * 5;
                        layer.el.style.transform = `translateX(${tx}px) translateY(${ty}px) translateZ(50px) rotateX(${rotX}deg) rotateY(${rotY}deg)`;
                    } else {
                        // Floating elements
                        layer.el.style.transform = `translateX(${tx}px) translateY(${ty}px)`;
                    }
                }
            });
            
            // Glow effect tracking for feature cards
            document.querySelectorAll('.feature-card').forEach(card => {
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                card.style.setProperty('--mouse-x', `${x}px`);
                card.style.setProperty('--mouse-y', `${y}px`);
            });
        });
    }
});
