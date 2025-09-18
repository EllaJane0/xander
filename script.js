// DOM Content Loaded Event
document.addEventListener('DOMContentLoaded', function() {
    initializeWebsite();
});

// Main initialization function
function initializeWebsite() {
    initializeAnimations();
    initializeSmoothScrolling();
    initializeScrollAnimations();
    initializeMobileMenu();
    initializeAnalytics();
    initializePerformanceOptimizations();
    initializeAccessibility();
    initializeBenefitsSlider();
}

// Benefits Slider Variables
let currentBenefitIndex = 0;
const totalBenefits = 4;

// Initialize Benefits Slider
function initializeBenefitsSlider() {
    // Auto-advance slider every 5 seconds
    setInterval(() => {
        changeBenefitSlide(1);
    }, 5000);
}

// Change Benefit Slide
function changeBenefitSlide(direction) {
    const slides = document.querySelectorAll('.benefit-slide');
    const dots = document.querySelectorAll('.slider-dots .dot');

    // Remove active class from current slide and dot
    slides[currentBenefitIndex].classList.remove('active');
    dots[currentBenefitIndex].classList.remove('active');

    // Update index
    currentBenefitIndex += direction;

    // Wrap around
    if (currentBenefitIndex >= totalBenefits) {
        currentBenefitIndex = 0;
    } else if (currentBenefitIndex < 0) {
        currentBenefitIndex = totalBenefits - 1;
    }

    // Add active class to new slide and dot
    slides[currentBenefitIndex].classList.add('active');
    dots[currentBenefitIndex].classList.add('active');

    // Track analytics
    trackEvent('Benefits', 'Slide Change', `Slide ${currentBenefitIndex + 1}`, 1);
}

// Go to specific benefit slide
function currentBenefitSlide(index) {
    const slides = document.querySelectorAll('.benefit-slide');
    const dots = document.querySelectorAll('.slider-dots .dot');

    // Remove active class from all
    slides.forEach(slide => slide.classList.remove('active'));
    dots.forEach(dot => dot.classList.remove('active'));

    // Set new index
    currentBenefitIndex = index - 1;

    // Add active class to selected
    slides[currentBenefitIndex].classList.add('active');
    dots[currentBenefitIndex].classList.add('active');

    // Track analytics
    trackEvent('Benefits', 'Dot Click', `Slide ${currentBenefitIndex + 1}`, 1);
}

// Toggle Use Case Content
function toggleUseCase(caseNumber) {
    const content = document.getElementById(`usecase-${caseNumber}`);
    const card = content.parentElement;

    // Close all other use cases
    const allCards = document.querySelectorAll('.use-case-card');

    allCards.forEach((cardEl) => {
        const contentEl = cardEl.querySelector('.use-case-content');
        if (contentEl && contentEl.id !== `usecase-${caseNumber}`) {
            contentEl.classList.remove('active');
            cardEl.classList.remove('active');
        }
    });

    // Toggle current case
    content.classList.toggle('active');
    card.classList.toggle('active');

    // Track analytics
    trackEvent('Use Case', 'Toggle', `Use Case ${caseNumber}`, 1);
}

// Toggle FAQ Content
function toggleFAQ(faqNumber) {
    const answer = document.getElementById(`faq-${faqNumber}`);
    const item = answer.parentElement;

    // Close all other FAQs
    const allAnswers = document.querySelectorAll('.faq-answer');
    const allItems = document.querySelectorAll('.faq-item');

    allAnswers.forEach((answerEl, index) => {
        if (answerEl.id !== `faq-${faqNumber}`) {
            answerEl.classList.remove('active');
            allItems[index].classList.remove('active');
        }
    });

    // Toggle current FAQ
    answer.classList.toggle('active');
    item.classList.toggle('active');

    // Track analytics
    trackEvent('FAQ', 'Toggle', `FAQ ${faqNumber}`, 1);
}

// Download Comet Browser
function downloadComet() {
    // Track the download click
    trackEvent('Download', 'Comet Browser', 'Step 2', 1);

    // Open Comet download page
    window.open('https://comet.com/download', '_blank', 'noopener,noreferrer');
}

// Show Example Query Modal
function showExampleQuery() {
    const modal = document.getElementById('example-modal');
    if (modal) {
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden';

        // Track analytics
        trackEvent('Modal', 'Open', 'Example Query', 1);
    }
}

// Close Modal
function closeModal() {
    const modal = document.getElementById('example-modal');
    if (modal) {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
}

// Open Video Modal
function openVideoModal(videoType) {
    const modal = document.getElementById('video-modal');
    const videoContent = document.getElementById('video-content');

    if (modal && videoContent) {
        // Show loading spinner
        showLoadingSpinner();

        // Simulate video loading (replace with actual video embed)
        setTimeout(() => {
            let embedContent = '';

            switch(videoType) {
                case 'comet-guide':
                    embedContent = `
                        <h3>Comet Browser Complete Guide</h3>
                        <div class="video-placeholder">
                            <p>🎥 Video: "The Best AI Browser Yet? | Features, Tips & Full Guide"</p>
                            <p>This video would show the complete setup and features overview of Comet Browser.</p>
                            <a href="https://pplx.ai/xander-smith" class="btn-primary" target="_blank" rel="noopener noreferrer">
                                Get Started Now
                            </a>
                        </div>
                    `;
                    break;
                case 'use-cases':
                    embedContent = `
                        <h3>7 Mind Blowing Use Cases</h3>
                        <div class="video-placeholder">
                            <p>🎥 Video: "7 MIND BLOWING Use Cases For Comet Browser"</p>
                            <p>Discover advanced ways to use Comet Browser for research and productivity.</p>
                            <a href="https://pplx.ai/xander-smith" class="btn-primary" target="_blank" rel="noopener noreferrer">
                                Try These Use Cases
                            </a>
                        </div>
                    `;
                    break;
                case 'comet-testing':
                    embedContent = `
                        <h3>Perplexity Comet Testing</h3>
                        <div class="video-placeholder">
                            <p>🎥 Video: "Perplexity Comet: Testing the NEW AI Web Browser"</p>
                            <p>Real-world testing and review of the new AI web browser capabilities.</p>
                            <a href="https://pplx.ai/xander-smith" class="btn-primary" target="_blank" rel="noopener noreferrer">
                                Start Testing Yourself
                            </a>
                        </div>
                    `;
                    break;
                default:
                    embedContent = '<p>Video content loading...</p>';
            }

            videoContent.innerHTML = embedContent;
            hideLoadingSpinner();
            modal.style.display = 'block';
            document.body.style.overflow = 'hidden';

            // Track analytics
            trackEvent('Video', 'Open', videoType, 1);
        }, 1000);
    }
}

// Close Video Modal
function closeVideoModal() {
    const modal = document.getElementById('video-modal');
    if (modal) {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';

        // Clear video content
        const videoContent = document.getElementById('video-content');
        if (videoContent) {
            videoContent.innerHTML = '';
        }
    }
}

// Show Loading Spinner
function showLoadingSpinner() {
    const spinner = document.getElementById('loading-spinner');
    if (spinner) {
        spinner.style.display = 'block';
    }
}

// Hide Loading Spinner
function hideLoadingSpinner() {
    const spinner = document.getElementById('loading-spinner');
    if (spinner) {
        spinner.style.display = 'none';
    }
}

// Initialize Smooth Scrolling
function initializeSmoothScrolling() {
    const navLinks = document.querySelectorAll('.nav-links a[href^="#"], .footer-section a[href^="#"]');

    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);

            if (targetSection) {
                const headerOffset = 80;
                const elementPosition = targetSection.offsetTop;
                const offsetPosition = elementPosition - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });

                // Close mobile menu if open
                closeMobileMenu();
            }
        });
    });
}

// Initialize Mobile Menu
function initializeMobileMenu() {
    const mobileToggle = document.querySelector('.mobile-menu-toggle');
    const navLinks = document.querySelector('.nav-links');

    if (mobileToggle && navLinks) {
        mobileToggle.addEventListener('click', function() {
            navLinks.classList.toggle('active');
            this.classList.toggle('active');

            // Change icon
            const icon = this.querySelector('i');
            if (icon) {
                if (navLinks.classList.contains('active')) {
                    icon.className = 'fas fa-times';
                } else {
                    icon.className = 'fas fa-bars';
                }
            }
        });

        // Close menu when clicking outside
        document.addEventListener('click', function(e) {
            if (!mobileToggle.contains(e.target) && !navLinks.contains(e.target)) {
                closeMobileMenu();
            }
        });

        // Close menu when pressing Escape
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape') {
                closeMobileMenu();
            }
        });
    }
}

// Close Mobile Menu
function closeMobileMenu() {
    const navLinks = document.querySelector('.nav-links');
    const mobileToggle = document.querySelector('.mobile-menu-toggle');

    if (navLinks && mobileToggle) {
        navLinks.classList.remove('active');
        mobileToggle.classList.remove('active');

        const icon = mobileToggle.querySelector('i');
        if (icon) {
            icon.className = 'fas fa-bars';
        }
    }
}

// Initialize Scroll Animations
function initializeScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');

                // Add staggered animation for grids
                if (entry.target.classList.contains('benefits-grid') ||
                    entry.target.classList.contains('use-cases-grid') ||
                    entry.target.classList.contains('videos-grid')) {

                    const children = entry.target.children;
                    Array.from(children).forEach((child, index) => {
                        setTimeout(() => {
                            child.classList.add('fade-in', 'visible');
                        }, index * 100);
                    });
                }
            }
        });
    }, observerOptions);

    // Observe elements for animation
    const animatedElements = document.querySelectorAll(
        '.benefit-card, .tool-card, .video-card, .testimonial-card, .use-case-card, .step, .benefits-grid, .use-cases-grid, .videos-grid'
    );

    animatedElements.forEach(el => {
        el.classList.add('fade-in');
        observer.observe(el);
    });
}

// Initialize Animations
function initializeAnimations() {
    // Navbar background on scroll
    let lastScrollTop = 0;

    window.addEventListener('scroll', function() {
        const navbar = document.querySelector('.navbar');
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;

        if (navbar) {
            if (scrollTop > 50) {
                navbar.style.background = 'rgba(255, 255, 255, 0.98)';
                navbar.style.backdropFilter = 'blur(20px)';
                navbar.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.1)';
            } else {
                navbar.style.background = 'rgba(255, 255, 255, 0.95)';
                navbar.style.backdropFilter = 'blur(10px)';
                navbar.style.boxShadow = 'none';
            }

            // Hide/show navbar on scroll (optional)
            if (scrollTop > lastScrollTop && scrollTop > 200) {
                navbar.style.transform = 'translateY(-100%)';
            } else {
                navbar.style.transform = 'translateY(0)';
            }
        }

        lastScrollTop = scrollTop;
    });

    // Parallax effect for hero section
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const heroContent = document.querySelector('.hero-content');
        const floatingCards = document.querySelector('.floating-cards');

        if (heroContent && scrolled < window.innerHeight) {
            heroContent.style.transform = `translateY(${scrolled * 0.1}px)`;
        }

        if (floatingCards && scrolled < window.innerHeight) {
            floatingCards.style.transform = `translateY(${scrolled * 0.15}px) rotate(${scrolled * 0.02}deg)`;
        }
    });

    // Add hover effects to cards
    const cards = document.querySelectorAll('.tool-card, .benefit-card, .video-card, .testimonial-card');
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
        });

        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
}

// Initialize Analytics Tracking
function initializeAnalytics() {
    // Track CTA clicks
    const ctaButtons = document.querySelectorAll('.btn-primary');
    ctaButtons.forEach(button => {
        button.addEventListener('click', function() {
            trackEvent('CTA', 'Click', 'Get Free Access', 1);

            // Add a small delay to ensure tracking completes
            setTimeout(() => {
                console.log('CTA clicked:', this.href);
            }, 100);
        });
    });

    // Track secondary button clicks
    const secondaryButtons = document.querySelectorAll('.btn-secondary');
    secondaryButtons.forEach(button => {
        button.addEventListener('click', function() {
            trackEvent('CTA', 'Click', 'See How It Works', 1);
        });
    });

    // Track step CTA clicks
    const stepButtons = document.querySelectorAll('.step-cta');
    stepButtons.forEach((button, index) => {
        button.addEventListener('click', function() {
            trackEvent('Step', 'Click', `Step ${index + 1}`, 1);
        });
    });

    // Track video interactions
    const videoLinks = document.querySelectorAll('.video-link');
    videoLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            trackEvent('Video', 'Click', 'Video Link', 1);

            // Extract video type from onclick attribute or data attribute
            const onclickAttr = this.getAttribute('onclick');
            if (onclickAttr) {
                const match = onclickAttr.match(/openVideoModal\('([^']+)'\)/);
                if (match) {
                    openVideoModal(match[1]);
                }
            }
        });
    });

    // Track scroll depth
    let maxScroll = 0;
    const milestones = [25, 50, 75, 90];

    window.addEventListener('scroll', function() {
        const scrollPercent = Math.round(
            (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100
        );

        if (scrollPercent > maxScroll) {
            maxScroll = scrollPercent;

            milestones.forEach(milestone => {
                if (scrollPercent >= milestone && !window[`tracked_${milestone}`]) {
                    trackEvent('Scroll', 'Depth', `${milestone}%`, milestone);
                    window[`tracked_${milestone}`] = true;
                }
            });
        }
    });

    // Track time on page
    const startTime = Date.now();
    const timeTrackingIntervals = [30, 60, 120, 300]; // seconds

    timeTrackingIntervals.forEach(interval => {
        setTimeout(() => {
            trackEvent('Engagement', 'Time on Page', `${interval}s`, interval);
        }, interval * 1000);
    });

    // Track page visibility changes
    document.addEventListener('visibilitychange', function() {
        if (document.hidden) {
            const timeOnPage = Math.round((Date.now() - startTime) / 1000);
            trackEvent('Engagement', 'Page Hidden', `After ${timeOnPage}s`, timeOnPage);
        } else {
            trackEvent('Engagement', 'Page Visible', 'Returned to page', 1);
        }
    });
}

// Track Event Function
function trackEvent(category, action, label, value) {
    // Google Analytics 4
    if (typeof gtag !== 'undefined') {
        gtag('event', action, {
            'event_category': category,
            'event_label': label,
            'value': value
        });
    }

    // Facebook Pixel
    if (typeof fbq !== 'undefined') {
        fbq('track', 'CustomEvent', {
            category: category,
            action: action,
            label: label
        });
    }

    // Console logging for debugging
    console.log('Event tracked:', { category, action, label, value });

    // Send to custom analytics endpoint (if you have one)
    // fetch('/api/analytics', {
    //     method: 'POST',
    //     headers: { 'Content-Type': 'application/json' },
    //     body: JSON.stringify({ category, action, label, value, timestamp: Date.now() })
    // });
}

// Email Validation Function
function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Initialize Performance Optimizations
function initializePerformanceOptimizations() {
    // Lazy load images when they come into view
    const images = document.querySelectorAll('img[data-src]');
    if (images.length > 0) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.classList.remove('lazy');
                    img.classList.add('loaded');
                    imageObserver.unobserve(img);
                }
            });
        });

        images.forEach(img => {
            img.classList.add('lazy');
            imageObserver.observe(img);
        });
    }

    // Preload critical resources
    const criticalResources = [
        'https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap',
        'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css'
    ];

    criticalResources.forEach(resource => {
        const link = document.createElement('link');
        link.rel = 'preload';
        link.href = resource;
        link.as = 'style';
        document.head.appendChild(link);
    });

    // Add loading states for dynamic content
    const dynamicElements = document.querySelectorAll('[data-dynamic]');
    dynamicElements.forEach(el => {
        el.addEventListener('click', function() {
            this.classList.add('loading');
            setTimeout(() => {
                this.classList.remove('loading');
            }, 1000);
        });
    });
}

// Initialize Accessibility Features
function initializeAccessibility() {
    // Add ARIA labels and roles where needed
    const navToggle = document.querySelector('.mobile-menu-toggle');
    if (navToggle) {
        navToggle.setAttribute('aria-label', 'Toggle navigation menu');
        navToggle.setAttribute('role', 'button');
    }

    // Add skip link for keyboard navigation
    const skipLink = document.createElement('a');
    skipLink.href = '#main-content';
    skipLink.textContent = 'Skip to main content';
    skipLink.className = 'skip-link';
    skipLink.style.cssText = `
        position: absolute;
        top: -100px;
        left: 0;
        background: #1e40af;
        color: white;
        padding: 8px 16px;
        text-decoration: none;
        z-index: 9999;
        transition: top 0.3s;
    `;

    skipLink.addEventListener('focus', function() {
        this.style.top = '0';
    });

    skipLink.addEventListener('blur', function() {
        this.style.top = '-100px';
    });

    document.body.insertBefore(skipLink, document.body.firstChild);

    // Add main content ID
    const heroSection = document.querySelector('.hero-section');
    if (heroSection) {
        heroSection.id = 'main-content';
    }

    // Improve focus management for modals
    const modals = document.querySelectorAll('.modal');
    modals.forEach(modal => {
        modal.addEventListener('shown', function() {
            const firstFocusable = this.querySelector('button, a, input, [tabindex]:not([tabindex="-1"])');
            if (firstFocusable) {
                firstFocusable.focus();
            }
        });
    });

    // Add keyboard event listeners
    document.addEventListener('keydown', function(e) {
        // Close modals with Escape key
        if (e.key === 'Escape') {
            closeModal();
            closeVideoModal();
            closeMobileMenu();
        }

        // Handle Enter and Space for interactive elements
        if (e.key === 'Enter' || e.key === ' ') {
            const target = e.target;
            if (target.classList.contains('use-case-card') || target.classList.contains('faq-item')) {
                e.preventDefault();
                target.click();
            }
        }
    });

    // Make interactive cards focusable
    const interactiveCards = document.querySelectorAll('.use-case-card, .faq-item');
    interactiveCards.forEach(card => {
        card.setAttribute('tabindex', '0');
        card.setAttribute('role', 'button');
    });
}

// Social Media Sharing Functions
function shareOnTwitter() {
    const text = "Get 1 year of Perplexity Pro + Comet Browser for FREE! Perfect for students. Check it out:";
    const url = window.location.href;
    const twitterUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`;
    window.open(twitterUrl, '_blank', 'width=600,height=400');

    trackEvent('Social', 'Share', 'Twitter', 1);
}

function shareOnLinkedIn() {
    const url = window.location.href;
    const linkedInUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`;
    window.open(linkedInUrl, '_blank', 'width=600,height=400');

    trackEvent('Social', 'Share', 'LinkedIn', 1);
}

function copyToClipboard() {
    const url = window.location.href;
    if (navigator.clipboard) {
        navigator.clipboard.writeText(url).then(function() {
            showNotification('Link copied to clipboard!');
            trackEvent('Social', 'Share', 'Copy Link', 1);
        }, function(err) {
            console.error('Could not copy text: ', err);
            fallbackCopyTextToClipboard(url);
        });
    } else {
        fallbackCopyTextToClipboard(url);
    }
}

function fallbackCopyTextToClipboard(text) {
    const textArea = document.createElement("textarea");
    textArea.value = text;
    document.body.appendChild(textArea);
    textArea.focus();
    textArea.select();

    try {
        const successful = document.execCommand('copy');
        if (successful) {
            showNotification('Link copied to clipboard!');
            trackEvent('Social', 'Share', 'Copy Link', 1);
        }
    } catch (err) {
        console.error('Fallback: Oops, unable to copy', err);
    }

    document.body.removeChild(textArea);
}

// Show Notification
function showNotification(message) {
    const notification = document.createElement('div');
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: #10b981;
        color: white;
        padding: 12px 20px;
        border-radius: 8px;
        box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);
        z-index: 9999;
        font-weight: 500;
        animation: slideInNotification 0.3s ease;
    `;

    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.animation = 'slideOutNotification 0.3s ease';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Add notification animations to CSS (injected via JavaScript)
const notificationStyles = document.createElement('style');
notificationStyles.textContent = `
    @keyframes slideInNotification {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }

    @keyframes slideOutNotification {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(100%); opacity: 0; }
    }
`;
document.head.appendChild(notificationStyles);

// Global Error Handling
window.addEventListener('error', function(e) {
    console.error('JavaScript Error:', e.error);

    // Track errors in analytics if available
    trackEvent('Error', 'JavaScript', e.error.toString(), 1);

    // Don't show errors to users in production
    if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
        console.warn('Error occurred:', e.error);
    }
});

// Handle unhandled promise rejections
window.addEventListener('unhandledrejection', function(e) {
    console.error('Unhandled promise rejection:', e.reason);
    trackEvent('Error', 'Promise Rejection', e.reason.toString(), 1);
});

// Service Worker Registration (for PWA capabilities)
if ('serviceWorker' in navigator && window.location.protocol === 'https:') {
    window.addEventListener('load', function() {
        navigator.serviceWorker.register('/sw.js')
            .then(function(registration) {
                console.log('ServiceWorker registration successful');
                trackEvent('PWA', 'Service Worker', 'Registered', 1);
            })
            .catch(function(err) {
                console.log('ServiceWorker registration failed:', err);
                trackEvent('PWA', 'Service Worker', 'Failed', 1);
            });
    });
}

// Add click event listeners to modal overlays
document.addEventListener('click', function(e) {
    if (e.target.classList.contains('modal')) {
        closeModal();
        closeVideoModal();
    }
});

// Handle form submissions (if any forms are added later)
document.addEventListener('submit', function(e) {
    const form = e.target;
    if (form.tagName === 'FORM') {
        e.preventDefault();

        const emailInput = form.querySelector('input[type="email"]');
        if (emailInput) {
            const email = emailInput.value;

            if (!validateEmail(email)) {
                showNotification('Please enter a valid email address.');
                return;
            }

            // Simulate form submission
            showLoadingSpinner();

            setTimeout(() => {
                hideLoadingSpinner();
                showNotification('Thank you for subscribing! We\'ll send you updates.');
                form.reset();
                trackEvent('Form', 'Submit', 'Email Signup', 1);
            }, 2000);
        }
    }
});

// Initialize intersection observer for performance monitoring
const performanceObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const sectionName = entry.target.id || entry.target.className.split(' ')[0];
            trackEvent('Section', 'View', sectionName, 1);
        }
    });
}, { threshold: 0.5 });

// Observe main sections
document.addEventListener('DOMContentLoaded', function() {
    const sections = document.querySelectorAll('section, .hero-section');
    sections.forEach(section => {
        performanceObserver.observe(section);
    });
});

// Add CSS for loading states
const loadingStyles = document.createElement('style');
loadingStyles.textContent = `
    .loading {
        opacity: 0.7;
        pointer-events: none;
        position: relative;
    }

    .loading::after {
        content: '';
        position: absolute;
        top: 50%;
        left: 50%;
        width: 20px;
        height: 20px;
        margin: -10px 0 0 -10px;
        border: 2px solid #e2e8f0;
        border-top: 2px solid #3b82f6;
        border-radius: 50%;
        animation: spin 1s linear infinite;
    }
`;
document.head.appendChild(loadingStyles);