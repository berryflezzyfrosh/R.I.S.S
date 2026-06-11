/* ============================================
   ADVANCED ANIMATIONS FRAMEWORK
   Advanced JavaScript for Professional School Website
   ============================================ */

// Initialize AOS (Animate On Scroll) Library
function initializeAOS() {
    if (typeof AOS !== 'undefined') {
        AOS.init({
            duration: 800,
            easing: 'ease-in-out-cubic',
            once: true,
            offset: 100,
            disable: false
        });
        // Refresh AOS on window resize
        window.addEventListener('resize', () => {
            AOS.refresh();
        });
    }
}

// Parallax Scroll Effect
class ParallaxEffect {
    constructor() {
        this.elements = document.querySelectorAll('[data-parallax]');
        this.init();
    }

    init() {
        window.addEventListener('scroll', () => this.update());
    }

    update() {
        const scrollY = window.pageYOffset;
        this.elements.forEach(element => {
            const speed = element.dataset.parallax || 0.5;
            element.style.transform = `translateY(${scrollY * speed}px)`;
        });
    }
}

// Smooth Scroll Behavior
function initializeSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const target = document.querySelector(targetId);
            if (target) {
                const offsetTop = target.offsetTop - 80;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Carousel/Testimonials Auto-Rotation
class TestimonialCarousel {
    constructor() {
        this.track = document.getElementById('testimonialTrack');
        this.cards = document.querySelectorAll('.testimonial-card');
        this.prevBtn = document.getElementById('prevBtn');
        this.nextBtn = document.getElementById('nextBtn');
        this.currentIndex = 0;
        this.autoRotateInterval = null;
        
        if (this.track) {
            this.init();
        }
    }

    init() {
        // Button event listeners
        if (this.prevBtn) {
            this.prevBtn.addEventListener('click', () => this.prev());
        }
        if (this.nextBtn) {
            this.nextBtn.addEventListener('click', () => this.next());
        }

        // Auto-rotate every 5 seconds
        this.autoRotate();
        
        // Pause on hover
        if (this.track) {
            this.track.addEventListener('mouseenter', () => this.stopAutoRotate());
            this.track.addEventListener('mouseleave', () => this.autoRotate());
        }

        // Touch support for mobile
        this.initTouchSupport();
    }

    next() {
        this.currentIndex = (this.currentIndex + 1) % this.cards.length;
        this.updatePosition();
    }

    prev() {
        this.currentIndex = (this.currentIndex - 1 + this.cards.length) % this.cards.length;
        this.updatePosition();
    }

    updatePosition() {
        if (this.track) {
            const offset = -this.currentIndex * 100;
            this.track.style.transform = `translateX(${offset}%)`;
        }
    }

    autoRotate() {
        this.stopAutoRotate();
        this.autoRotateInterval = setInterval(() => this.next(), 5000);
    }

    stopAutoRotate() {
        if (this.autoRotateInterval) {
            clearInterval(this.autoRotateInterval);
        }
    }

    initTouchSupport() {
        let startX = 0;
        if (this.track) {
            this.track.addEventListener('touchstart', (e) => {
                startX = e.touches[0].clientX;
            });

            this.track.addEventListener('touchend', (e) => {
                const endX = e.changedTouches[0].clientX;
                const diff = startX - endX;
                if (diff > 50) this.next();
                else if (diff < -50) this.prev();
            });
        }
    }
}

// Scroll Animations - Fade In on Scroll
class ScrollAnimations {
    constructor() {
        this.elements = document.querySelectorAll('[data-aos]');
        this.observer = null;
        this.init();
    }

    init() {
        const options = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        this.observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }
            });
        }, options);

        this.elements.forEach(element => {
            this.observer.observe(element);
        });
    }
}

// Counter Animation for Statistics
class CounterAnimation {
    constructor() {
        this.counters = document.querySelectorAll('.stat-number');
        this.init();
    }

    init() {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !entry.target.dataset.counted) {
                    this.animateCounter(entry.target);
                    entry.target.dataset.counted = 'true';
                }
            });
        });

        this.counters.forEach(counter => observer.observe(counter));
    }

    animateCounter(element) {
        const target = parseInt(element.textContent.replace(/\D/g, ''), 10);
        const increment = Math.ceil(target / 50);
        let current = 0;

        const interval = setInterval(() => {
            current += increment;
            if (current >= target) {
                element.textContent = element.textContent.replace(/\d+/, target);
                clearInterval(interval);
            } else {
                const originalText = element.textContent.replace(/\d+/, '');
                element.textContent = current + originalText.slice(String(current).length);
            }
        }, 20);
    }
}

// Scroll to Top Button
class ScrollToTopButton {
    constructor() {
        this.button = document.getElementById('scrollToTop');
        if (this.button) {
            this.init();
        }
    }

    init() {
        window.addEventListener('scroll', () => this.toggleButton());
        this.button.addEventListener('click', () => this.scrollToTop());
    }

    toggleButton() {
        if (window.pageYOffset > 300) {
            this.button.classList.add('show');
        } else {
            this.button.classList.remove('show');
        }
    }

    scrollToTop() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    }
}

// Wave Animation for Hero Background
class WaveAnimation {
    constructor() {
        this.canvas = this.createCanvas();
        this.init();
    }

    createCanvas() {
        const canvas = document.createElement('canvas');
        canvas.style.position = 'absolute';
        canvas.style.bottom = '0';
        canvas.style.left = '0';
        canvas.style.width = '100%';
        canvas.style.height = '200px';
        canvas.style.opacity = '0.1';
        return canvas;
    }

    init() {
        const particles = document.querySelector('.hero-particles');
        if (particles) {
            particles.appendChild(this.canvas);
            this.animate();
        }
    }

    animate() {
        const ctx = this.canvas.getContext('2d');
        this.canvas.width = this.canvas.offsetWidth;
        this.canvas.height = this.canvas.offsetHeight;

        let time = 0;
        const draw = () => {
            ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
            ctx.strokeStyle = 'rgba(255, 255, 255, 0.3)';
            ctx.lineWidth = 2;
            ctx.beginPath();

            for (let x = 0; x < this.canvas.width; x += 10) {
                const y = Math.sin((x + time) * 0.01) * 30 + this.canvas.height / 2;
                if (x === 0) ctx.moveTo(x, y);
                else ctx.lineTo(x, y);
            }

            ctx.stroke();
            time += 5;
            requestAnimationFrame(draw);
        };

        draw();
    }
}

// Particle Background Effect
class ParticleBackground {
    constructor() {
        this.particles = [];
        this.canvas = null;
        this.init();
    }

    init() {
        const container = document.querySelector('.hero-particles');
        if (!container) return;

        this.canvas = document.createElement('canvas');
        this.canvas.style.position = 'absolute';
        this.canvas.style.top = '0';
        this.canvas.style.left = '0';
        this.canvas.width = container.offsetWidth;
        this.canvas.height = container.offsetHeight;
        this.canvas.style.opacity = '0.2';
        
        container.appendChild(this.canvas);

        // Create particles
        for (let i = 0; i < 50; i++) {
            this.particles.push({
                x: Math.random() * this.canvas.width,
                y: Math.random() * this.canvas.height,
                vx: (Math.random() - 0.5) * 0.5,
                vy: (Math.random() - 0.5) * 0.5,
                radius: Math.random() * 1.5
            });
        }

        this.animate();
    }

    animate() {
        const ctx = this.canvas.getContext('2d');
        ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        ctx.fillStyle = 'rgba(255, 255, 255, 0.5)';

        this.particles.forEach((particle, index) => {
            particle.x += particle.vx;
            particle.y += particle.vy;

            // Wrap around edges
            if (particle.x < 0) particle.x = this.canvas.width;
            if (particle.x > this.canvas.width) particle.x = 0;
            if (particle.y < 0) particle.y = this.canvas.height;
            if (particle.y > this.canvas.height) particle.y = 0;

            ctx.beginPath();
            ctx.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
            ctx.fill();

            // Draw lines between nearby particles
            this.particles.forEach((otherParticle, otherIndex) => {
                if (index !== otherIndex) {
                    const dx = particle.x - otherParticle.x;
                    const dy = particle.y - otherParticle.y;
                    const distance = Math.sqrt(dx * dx + dy * dy);

                    if (distance < 100) {
                        ctx.strokeStyle = `rgba(255, 255, 255, ${0.1 * (1 - distance / 100)})`;
                        ctx.lineWidth = 0.5;
                        ctx.beginPath();
                        ctx.moveTo(particle.x, particle.y);
                        ctx.lineTo(otherParticle.x, otherParticle.y);
                        ctx.stroke();
                    }
                }
            });
        });

        requestAnimationFrame(() => this.animate());
    }
}

// Hover Effects for Interactive Elements
class InteractiveHoverEffects {
    constructor() {
        this.init();
    }

    init() {
        // Feature card hover effect
        document.querySelectorAll('.feature-card').forEach(card => {
            card.addEventListener('mouseenter', function() {
                this.style.perspective = '1000px';
            });
        });

        // News card hover effect
        document.querySelectorAll('.news-card').forEach(card => {
            card.addEventListener('mouseenter', function() {
                this.style.transform = 'translateY(-8px) scale(1.02)';
            });
            card.addEventListener('mouseleave', function() {
                this.style.transform = 'translateY(0) scale(1)';
            });
        });
    }
}

// Button Ripple Effect
class RippleEffect {
    constructor() {
        this.init();
    }

    init() {
        document.querySelectorAll('.btn').forEach(button => {
            button.addEventListener('click', (e) => this.createRipple(e));
        });
    }

    createRipple(e) {
        const button = e.currentTarget;
        const rect = button.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;

        const ripple = document.createElement('span');
        ripple.style.position = 'absolute';
        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        ripple.style.backgroundColor = 'rgba(255, 255, 255, 0.5)';
        ripple.style.borderRadius = '50%';
        ripple.style.pointerEvents = 'none';
        ripple.style.animation = 'ripple 0.6s ease-out';

        button.appendChild(ripple);
        setTimeout(() => ripple.remove(), 600);
    }
}

// Floating Animation
class FloatingAnimation {
    constructor() {
        this.init();
    }

    init() {
        document.querySelectorAll('[data-float]').forEach((element, index) => {
            const delay = index * 0.2;
            element.style.animation = `float 3s ease-in-out ${delay}s infinite`;
        });
    }
}

// Navigation Scroll Effect
class NavigationScrollEffect {
    constructor() {
        this.navbar = document.querySelector('.navbar');
        this.init();
    }

    init() {
        window.addEventListener('scroll', () => {
            if (window.pageYOffset > 50) {
                this.navbar.style.boxShadow = '0 8px 30px rgba(0, 0, 0, 0.15)';
                this.navbar.style.backdropFilter = 'blur(15px)';
            } else {
                this.navbar.style.boxShadow = '0 4px 30px rgba(0, 0, 0, 0.2)';
                this.navbar.style.backdropFilter = 'blur(10px)';
            }
        });
    }
}

// Stagger Animation for Grid Items
class StaggerAnimation {
    constructor() {
        this.init();
    }

    init() {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && entry.target.classList.contains('grid-animate')) {
                    const children = entry.target.querySelectorAll('[data-aos]');
                    children.forEach((child, index) => {
                        child.style.animationDelay = `${index * 0.1}s`;
                    });
                }
            });
        });

        document.querySelectorAll('[data-stagger]').forEach(element => {
            observer.observe(element);
        });
    }
}

// Initialize All Animations on DOM Ready
document.addEventListener('DOMContentLoaded', function() {
    // Initialize all animation systems
    initializeAOS();
    initializeSmoothScroll();
    
    // Create animation instances
    new ParallaxEffect();
    new TestimonialCarousel();
    new ScrollAnimations();
    new CounterAnimation();
    new ScrollToTopButton();
    new InteractiveHoverEffects();
    new RippleEffect();
    new FloatingAnimation();
    new NavigationScrollEffect();
    new StaggerAnimation();
    
    // Optional: Create advanced effects
    try {
        new ParticleBackground();
        new WaveAnimation();
    } catch (e) {
        console.log('Advanced effects not available');
    }

    console.log('✓ All animations initialized successfully');
});

// Handle window resize events for responsive animations
window.addEventListener('resize', () => {
    // Refresh animations on resize
    if (typeof AOS !== 'undefined') {
        AOS.refresh();
    }
});

// Export for use in modules if needed
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        TestimonialCarousel,
        ParallaxEffect,
        ScrollAnimations,
        CounterAnimation,
        RippleEffect
    };
}
