// ========================================
// MODERN SCRIPT - DRA. IVANISE CARDOSO
// ========================================

// ========================================
// 1. MOBILE MENU TOGGLE
// ========================================
document.addEventListener('DOMContentLoaded', function() {
    const mobileToggle = document.querySelector('.mobile-toggle');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    if (mobileToggle) {
        mobileToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            
            // Animate hamburger menu
            this.classList.toggle('active');
        });
    }

    // Close mobile menu when clicking on a link
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            if (mobileToggle) {
                mobileToggle.classList.remove('active');
            }
        });
    });

    // ========================================
    // 2. SMOOTH SCROLL FOR NAVIGATION
    // ========================================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            
            if (target) {
                const headerOffset = 80;
                const elementPosition = target.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // ========================================
    // 3. HEADER SCROLL EFFECT
    // ========================================
    const header = document.querySelector('.header');
    let lastScroll = 0;

    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;
        
        if (currentScroll > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
        
        lastScroll = currentScroll;
    });

    // ========================================
    // 4. ANIMATION ON SCROLL (Intersection Observer)
    // ========================================
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate');
                
                // Add staggered animation for grid items
                if (entry.target.classList.contains('grid-item')) {
                    const items = entry.target.querySelectorAll('.treatment-card, .testimonial-card, .gallery-item, .stat-card');
                    items.forEach((item, index) => {
                        setTimeout(() => {
                            item.classList.add('fade-in-up');
                        }, index * 100);
                    });
                }
            }
        });
    }, observerOptions);

    // Observe all sections and grid containers
    document.querySelectorAll('section, .treatments-grid, .testimonials-grid, .gallery-grid, .about-stats').forEach(el => {
        observer.observe(el);
    });

    // ========================================
    // 5. PARALLAX EFFECT FOR HERO
    // ========================================
    const heroImage = document.querySelector('.hero-image');
    
    if (heroImage) {
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            const parallaxSpeed = 0.5;
            
            if (scrolled < window.innerHeight) {
                heroImage.style.transform = `translateY(${scrolled * parallaxSpeed}px)`;
            }
        });
    }

    // ========================================
    // 6. GALLERY HOVER EFFECT
    // ========================================
    const galleryItems = document.querySelectorAll('.gallery-item');
    
    galleryItems.forEach(item => {
        item.addEventListener('mouseenter', function() {
            this.style.zIndex = '10';
        });
        
        item.addEventListener('mouseleave', function() {
            this.style.zIndex = '1';
        });
    });

    // ========================================
    // 7. TREATMENT CARDS HOVER
    // ========================================
    const treatmentCards = document.querySelectorAll('.treatment-card');
    
    treatmentCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            // Add slight rotation on hover
            const randomRotate = (Math.random() - 0.5) * 4;
            this.style.transform = `translateY(-8px) rotate(${randomRotate}deg)`;
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = '';
        });
    });

    // ========================================
    // 8. TESTIMONIAL CAROUSEL (Optional)
    // ========================================
    const testimonials = document.querySelectorAll('.testimonial-card');
    let currentTestimonial = 0;
    
    function initTestimonialCarousel() {
        if (window.innerWidth < 768 && testimonials.length > 1) {
            // Hide all except first
            testimonials.forEach((testimonial, index) => {
                if (index !== 0) {
                    testimonial.style.display = 'none';
                }
            });
            
            // Create navigation dots
            const testimonialsGrid = document.querySelector('.testimonials-grid');
            if (!document.querySelector('.testimonial-dots')) {
                const dotsContainer = document.createElement('div');
                dotsContainer.className = 'testimonial-dots';
                dotsContainer.style.textAlign = 'center';
                dotsContainer.style.marginTop = '2rem';
                
                testimonials.forEach((_, index) => {
                    const dot = document.createElement('span');
                    dot.className = 'dot';
                    dot.style.cssText = 'height: 10px; width: 10px; margin: 0 5px; background-color: #D4CFC7; border-radius: 50%; display: inline-block; cursor: pointer; transition: all 0.3s;';
                    if (index === 0) {
                        dot.style.backgroundColor = '#D4A574';
                    }
                    
                    dot.addEventListener('click', () => showTestimonial(index));
                    dotsContainer.appendChild(dot);
                });
                
                testimonialsGrid.parentNode.insertBefore(dotsContainer, testimonialsGrid.nextSibling);
            }
        }
    }
    
    function showTestimonial(index) {
        testimonials[currentTestimonial].style.display = 'none';
        testimonials[index].style.display = 'block';
        
        // Update dots
        const dots = document.querySelectorAll('.testimonial-dots .dot');
        if (dots.length > 0) {
            dots[currentTestimonial].style.backgroundColor = '#D4CFC7';
            dots[index].style.backgroundColor = '#D4A574';
        }
        
        currentTestimonial = index;
    }
    
    // Initialize carousel on mobile
    initTestimonialCarousel();
    window.addEventListener('resize', initTestimonialCarousel);

    // ========================================
    // 9. FORM VALIDATION (if form exists)
    // ========================================
    const contactForm = document.querySelector('#contact-form');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Basic validation
            const inputs = this.querySelectorAll('input[required], textarea[required]');
            let isValid = true;
            
            inputs.forEach(input => {
                if (!input.value.trim()) {
                    isValid = false;
                    input.style.borderColor = '#ff6b6b';
                } else {
                    input.style.borderColor = '';
                }
            });
            
            if (isValid) {
                // Show success message
                alert('Mensagem enviada com sucesso! Entraremos em contato em breve.');
                this.reset();
            }
        });
    }

    // ========================================
    // 10. LAZY LOADING IMAGES
    // ========================================
    const lazyImages = document.querySelectorAll('img[data-src]');
    
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.classList.add('fade-in');
                    imageObserver.unobserve(img);
                }
            });
        });
        
        lazyImages.forEach(img => imageObserver.observe(img));
    } else {
        // Fallback for older browsers
        lazyImages.forEach(img => {
            img.src = img.dataset.src;
        });
    }

    // ========================================
    // 11. WHATSAPP BUTTON ANIMATION
    // ========================================
    const whatsappButton = document.querySelector('.whatsapp-float');
    
    if (whatsappButton) {
        // Add pulse animation every few seconds
        setInterval(() => {
            whatsappButton.style.animation = 'pulse 1s';
            setTimeout(() => {
                whatsappButton.style.animation = '';
            }, 1000);
        }, 5000);
    }

    // ========================================
    // 12. STATS COUNTER ANIMATION
    // ========================================
    const statNumbers = document.querySelectorAll('.stat-card h3');
    
    function animateStats() {
        statNumbers.forEach(stat => {
            const target = parseInt(stat.textContent.replace(/\D/g, ''));
            if (!isNaN(target) && !stat.classList.contains('animated')) {
                stat.classList.add('animated');
                let current = 0;
                const increment = target / 50;
                const timer = setInterval(() => {
                    current += increment;
                    if (current >= target) {
                        stat.textContent = stat.textContent.replace(/\d+/, target);
                        clearInterval(timer);
                    } else {
                        stat.textContent = stat.textContent.replace(/\d+/, Math.floor(current));
                    }
                }, 30);
            }
        });
    }
    
    // Observe stats section
    const statsSection = document.querySelector('.about-stats');
    if (statsSection) {
        const statsObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    animateStats();
                    statsObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });
        
        statsObserver.observe(statsSection);
    }

    // ========================================
    // 13. SMOOTH REVEAL ON LOAD
    // ========================================
    window.addEventListener('load', () => {
        document.body.classList.add('loaded');
        
        // Animate hero content
        const heroText = document.querySelector('.hero-text');
        const heroImage = document.querySelector('.hero-image');
        
        if (heroText) {
            heroText.style.opacity = '0';
            heroText.style.transform = 'translateY(30px)';
            setTimeout(() => {
                heroText.style.transition = 'all 0.8s ease-out';
                heroText.style.opacity = '1';
                heroText.style.transform = 'translateY(0)';
            }, 200);
        }
        
        if (heroImage) {
            heroImage.style.opacity = '0';
            heroImage.style.transform = 'translateX(30px)';
            setTimeout(() => {
                heroImage.style.transition = 'all 0.8s ease-out';
                heroImage.style.opacity = '1';
                heroImage.style.transform = 'translateX(0)';
            }, 400);
        }
    });
});

// ========================================
// 14. PULSE ANIMATION CSS
// ========================================
const style = document.createElement('style');
style.textContent = `
    @keyframes pulse {
        0% { transform: scale(1); }
        50% { transform: scale(1.1); }
        100% { transform: scale(1); }
    }
    
    .animate {
        opacity: 1 !important;
        transform: translateY(0) !important;
    }
    
    section, .grid-item {
        opacity: 0;
        transform: translateY(30px);
        transition: all 0.8s ease-out;
    }
`;
document.head.appendChild(style);
