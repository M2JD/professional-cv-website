// Modern CV Script - مجد اغباريه
// Performance Optimization Functions
// تحسين أداء السيرة الذاتية

// Debounce function for performance
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Lazy Loading for Images
function lazyLoadElements() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const element = entry.target;
                
                // Load images
                if (element.tagName === 'IMG' && element.dataset.src) {
                    element.src = element.dataset.src;
                    element.removeAttribute('data-src');
                }
                
                observer.unobserve(element);
            }
        });
    }, {
        rootMargin: '50px'
    });
    
    // Observe all lazy elements
    document.querySelectorAll('[data-src]').forEach(el => {
        observer.observe(el);
    });
}

// Cache DOM queries for better performance
function cacheDOMQueries() {
    window.cvElements = {
        name: document.getElementById('name'),
        jobTitle: document.getElementById('job-title'),
        summary: document.getElementById('summary'),
        contactInfo: document.getElementById('contact-info'),
        skillsContainer: document.getElementById('skills-container'),
        languagesContainer: document.getElementById('languages-container'),
        certificatesContainer: document.getElementById('certificates-container'),
        experienceTimeline: document.getElementById('experience-timeline'),
        projectsContainer: document.getElementById('projects-container'),
        downloadBtn: document.getElementById('download-btn'),
        printBtn: document.getElementById('print-btn')
    };
}

// Optimize scroll events
function optimizeScrollEvents() {
    const scrollHandler = debounce(() => {
        const scrolled = window.pageYOffset;
        const parallax = document.querySelector('.header');
        
        if (parallax) {
            const speed = scrolled * 0.5;
            parallax.style.transform = `translateY(${speed}px)`;
        }
    }, 16); // ~60fps
    
    window.addEventListener('scroll', scrollHandler, { passive: true });
}

// Performance monitoring
function monitorPerformance() {
    window.addEventListener('load', () => {
        const loadTime = performance.timing.loadEventEnd - performance.timing.navigationStart;
        console.log(`Page loaded in ${loadTime}ms`);
    });
}

// Initialize performance optimizations
function initPerformanceOptimizations() {
    cacheDOMQueries();
    optimizeScrollEvents();
    monitorPerformance();
    
    // Lazy load elements after DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', lazyLoadElements);
    } else {
        lazyLoadElements();
    }
}

// Hide loading screen immediately when page loads
document.addEventListener('DOMContentLoaded', function() {
    // Initialize performance optimizations first
    initPerformanceOptimizations();
    
    // Hide loading screen immediately
    const loadingScreen = document.getElementById('loading-screen');
    if (loadingScreen) {
        setTimeout(() => {
            loadingScreen.classList.add('hidden');
            setTimeout(() => {
                loadingScreen.style.display = 'none';
            }, 500);
        }, 1000); // Show loading for 1 second then hide
    }

    // Initialize navigation
    initializeNavigation();
    
    // Initialize back to top
    initializeBackToTop();
    
    // Initialize contact form
    initializeContactForm();
    
    // Initialize skill bars animation
    initializeSkillBars();
    
    // Add event listeners for buttons
    const downloadBtn = document.getElementById('download-btn');
    const printBtn = document.getElementById('print-btn');
    const contactBtn = document.getElementById('contact-btn');
    
    if (downloadBtn) downloadBtn.addEventListener('click', downloadPDF);
    if (printBtn) printBtn.addEventListener('click', printCV);
    if (contactBtn) contactBtn.addEventListener('click', () => {
        const contactSection = document.getElementById('contact');
        if (contactSection) {
            contactSection.scrollIntoView({ behavior: 'smooth' });
        }
    });
    
    // Add keyboard shortcuts
    document.addEventListener('keydown', function(e) {
        // Ctrl/Cmd + P for print
        if ((e.ctrlKey || e.metaKey) && e.key === 'p') {
            e.preventDefault();
            printCV();
        }
        
        // Ctrl/Cmd + D for download
        if ((e.ctrlKey || e.metaKey) && e.key === 'd') {
            e.preventDefault();
            downloadPDF();
        }
    });
});

// Initialize skill bars animation
function initializeSkillBars() {
    const skillBars = document.querySelectorAll('.skill-bar');
    
    // Create intersection observer for skill bars
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const skillBar = entry.target;
                const level = skillBar.getAttribute('data-level');
                
                // Animate the skill bar
                setTimeout(() => {
                    skillBar.style.width = `${level}%`;
                }, 500);
                
                // Stop observing after animation
                observer.unobserve(skillBar);
            }
        });
    }, { threshold: 0.5 });

    // Observe all skill bars
    skillBars.forEach(bar => observer.observe(bar));
}

// Navigation functionality
function initializeNavigation() {
    const navbar = document.getElementById('navbar');
    const navToggle = document.getElementById('nav-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    // Navbar scroll effect
    if (navbar) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 100) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        });
    }

    // Mobile menu toggle
    if (navToggle && navMenu) {
        navToggle.addEventListener('click', () => {
            navToggle.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
    }

    // Smooth scrolling for navigation links
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                targetSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
                
                // Close mobile menu
                if (navToggle && navMenu) {
                    navToggle.classList.remove('active');
                    navMenu.classList.remove('active');
                }
            }
        });
    });
}

// Back to top functionality
function initializeBackToTop() {
    const backToTopBtn = document.getElementById('back-to-top');
    
    if (backToTopBtn) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 300) {
                backToTopBtn.classList.add('visible');
            } else {
                backToTopBtn.classList.remove('visible');
            }
        });
        
        backToTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
}

// Contact form functionality
function initializeContactForm() {
    const contactForm = document.getElementById('contact-form');
    
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Show success message
            showNotification('تم إرسال رسالتك بنجاح! سنتواصل معك قريباً.', 'success');
            
            // Reset form
            contactForm.reset();
        });
    }
}

// Download PDF functionality
function downloadPDF() {
    window.print();
}

// Print functionality
function printCV() {
    window.print();
}

// Notification function
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? 'var(--success-color)' : 'var(--primary-color)'};
        color: white;
        padding: 12px 20px;
        border-radius: 8px;
        z-index: 1000;
        font-family: var(--font-primary);
        box-shadow: 0 4px 12px var(--shadow-medium);
        transform: translateX(100%);
        transition: transform 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            if (document.body.contains(notification)) {
                document.body.removeChild(notification);
            }
        }, 300);
    }, 3000);
}