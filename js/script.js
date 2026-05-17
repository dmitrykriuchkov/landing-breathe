// ===================================
// Mobile Menu Toggle
// ===================================

const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
const navMenu = document.querySelector('.nav-menu');

if (mobileMenuToggle) {
    mobileMenuToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        mobileMenuToggle.classList.toggle('active');
        
        // Animate hamburger icon
        const spans = mobileMenuToggle.querySelectorAll('span');
        if (mobileMenuToggle.classList.contains('active')) {
            spans[0].style.transform = 'rotate(45deg) translateY(8px)';
            spans[1].style.opacity = '0';
            spans[2].style.transform = 'rotate(-45deg) translateY(-8px)';
        } else {
            spans[0].style.transform = 'none';
            spans[1].style.opacity = '1';
            spans[2].style.transform = 'none';
        }
    });
}

// Close mobile menu when clicking on a link
const navLinks = document.querySelectorAll('.nav-menu a');
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        mobileMenuToggle.classList.remove('active');
        
        const spans = mobileMenuToggle.querySelectorAll('span');
        spans[0].style.transform = 'none';
        spans[1].style.opacity = '1';
        spans[2].style.transform = 'none';
    });
});

// ===================================
// Smooth Scroll
// ===================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        
        // Skip if href is just "#"
        if (href === '#') {
            e.preventDefault();
            return;
        }
        
        const target = document.querySelector(href);
        if (target) {
            e.preventDefault();
            const navbarHeight = document.querySelector('.navbar').offsetHeight;
            const targetPosition = target.offsetTop - navbarHeight;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// ===================================
// Navbar Scroll Effect
// ===================================

let lastScroll = 0;
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    // Add shadow on scroll
    if (currentScroll > 50) {
        navbar.style.boxShadow = '0 4px 12px rgba(27, 67, 50, 0.15)';
    } else {
        navbar.style.boxShadow = '0 2px 4px rgba(27, 67, 50, 0.1)';
    }
    
    lastScroll = currentScroll;
});

// ===================================
// Scroll Animations
// ===================================

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

// Observe all feature cards
document.querySelectorAll('.feature-card').forEach(card => {
    card.classList.add('fade-in');
    observer.observe(card);
});

// Observe all steps
document.querySelectorAll('.step').forEach(step => {
    step.classList.add('fade-in');
    observer.observe(step);
});

// ===================================
// Breathing Circle Animation Control
// ===================================

const breathingCircle = document.querySelector('.breathing-circle');
let isBreathingPaused = false;

if (breathingCircle) {
    // Optional: Pause animation when not in viewport to save resources
    const breathingObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            const circles = entry.target.querySelectorAll('.circle-outer, .circle-middle, .circle-inner');
            if (!entry.isIntersecting) {
                circles.forEach(circle => {
                    circle.style.animationPlayState = 'paused';
                });
            } else {
                circles.forEach(circle => {
                    circle.style.animationPlayState = 'running';
                });
            }
        });
    }, { threshold: 0.1 });
    
    breathingObserver.observe(breathingCircle);
}

// ===================================
// Form Validation (if newsletter form is added)
// ===================================

const newsletterForm = document.querySelector('.newsletter-form');
if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const emailInput = newsletterForm.querySelector('input[type="email"]');
        const email = emailInput.value.trim();
        
        // Simple email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        
        if (emailRegex.test(email)) {
            // Success message
            alert('Спасибо за подписку! Мы отправим вам уведомление о запуске.');
            emailInput.value = '';
        } else {
            alert('Пожалуйста, введите корректный email адрес.');
        }
    });
}

// ===================================
// Performance: Lazy Loading Images
// ===================================

if ('loading' in HTMLImageElement.prototype) {
    // Browser supports lazy loading
    const images = document.querySelectorAll('img[loading="lazy"]');
    images.forEach(img => {
        img.src = img.dataset.src;
    });
} else {
    // Fallback for browsers that don't support lazy loading
    const script = document.createElement('script');
    script.src = 'https://cdnjs.cloudflare.com/ajax/libs/lazysizes/5.3.2/lazysizes.min.js';
    document.body.appendChild(script);
}

// ===================================
// Accessibility: Focus Management
// ===================================

// Add visible focus indicator for keyboard navigation
document.addEventListener('keydown', (e) => {
    if (e.key === 'Tab') {
        document.body.classList.add('keyboard-nav');
    }
});

document.addEventListener('mousedown', () => {
    document.body.classList.remove('keyboard-nav');
});

// ===================================
// Analytics Event Tracking (placeholder)
// ===================================

function trackEvent(category, action, label) {
    // Placeholder for analytics tracking
    // Replace with your analytics solution (Google Analytics, Mixpanel, etc.)
    console.log('Event tracked:', { category, action, label });
    
    // Example for Google Analytics:
    // if (typeof gtag !== 'undefined') {
    //     gtag('event', action, {
    //         'event_category': category,
    //         'event_label': label
    //     });
    // }
}

// Track CTA button clicks
document.querySelectorAll('.btn-primary, .btn-secondary').forEach(button => {
    button.addEventListener('click', (e) => {
        const buttonText = e.currentTarget.textContent.trim();
        const section = e.currentTarget.closest('section')?.id || 'unknown';
        trackEvent('CTA', 'click', `${buttonText} - ${section}`);
    });
});

// Track navigation clicks
document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', (e) => {
        const linkText = e.currentTarget.textContent.trim();
        trackEvent('Navigation', 'click', linkText);
    });
});

// ===================================
// Console Welcome Message
// ===================================

console.log(
    '%c🌿 Breathe Well Landing Page',
    'color: #52b788; font-size: 20px; font-weight: bold;'
);
console.log(
    '%cСоздано с ❤️ для вашего благополучия',
    'color: #2d6a4f; font-size: 14px;'
);

// ===================================
// Page Load Performance
// ===================================

window.addEventListener('load', () => {
    // Hide loading spinner if exists
    const loader = document.querySelector('.page-loader');
    if (loader) {
        loader.style.opacity = '0';
        setTimeout(() => {
            loader.style.display = 'none';
        }, 300);
    }
    
    // Log performance metrics
    if (window.performance) {
        const perfData = window.performance.timing;
        const pageLoadTime = perfData.loadEventEnd - perfData.navigationStart;
        console.log(`⚡ Page loaded in ${pageLoadTime}ms`);
    }
});
