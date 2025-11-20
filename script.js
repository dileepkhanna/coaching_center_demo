// ==================== THEME TOGGLE FUNCTIONALITY ====================
/**
 * Theme Toggle System
 * This manages switching between 4 different color themes dynamically
 * Themes: Blue-White, Purple-Pink, Orange-Black, Green-Dark
 * The selected theme is saved to localStorage for persistence
 */

const themeToggle = document.getElementById('theme-toggle');
const body = document.body;
const themes = ['blue', 'purple', 'orange', 'green'];
let currentThemeIndex = 0;

// Load saved theme from localStorage on page load
const savedTheme = localStorage.getItem('theme');
if (savedTheme) {
    body.setAttribute('data-theme', savedTheme);
    currentThemeIndex = themes.indexOf(savedTheme);
}

// Theme toggle click handler - cycles through all 4 themes
themeToggle.addEventListener('click', () => {
    // Move to next theme in the array (loops back to start after last theme)
    currentThemeIndex = (currentThemeIndex + 1) % themes.length;
    const newTheme = themes[currentThemeIndex];
    
    // Apply the new theme by setting data-theme attribute
    body.setAttribute('data-theme', newTheme);
    
    // Save theme preference to localStorage
    localStorage.setItem('theme', newTheme);
    
    // Add smooth transition effect when changing themes
    body.style.transition = 'all 0.3s ease';
    
    // Optional: Show theme name to user
    console.log(`Theme changed to: ${newTheme}`);
});

// ==================== SMOOTH SCROLL FOR NAVIGATION ====================
/**
 * Smooth Scrolling
 * When clicking navigation links, smoothly scroll to the target section
 * Also closes mobile menu after clicking a link
 */

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
            
            // Close mobile menu if it's open
            navLinks.classList.remove('active');
        }
    });
});

// ==================== NAVBAR SCROLL EFFECT ====================
/**
 * Navbar Scroll Effect
 * Adds a 'scrolled' class to navbar when user scrolls down
 * This triggers CSS changes for a more compact navbar with enhanced shadow
 */

const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// ==================== MOBILE MENU TOGGLE ====================
/**
 * Mobile Menu Toggle
 * Handles hamburger menu functionality for mobile devices
 * Toggles the visibility of navigation links
 */

const mobileMenu = document.getElementById('mobile-menu');
const navLinks = document.getElementById('nav-links');

mobileMenu.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    
    // Animate hamburger icon (optional enhancement)
    mobileMenu.classList.toggle('active');
});

// ==================== SCROLL ANIMATIONS ====================
/**
 * Intersection Observer for Scroll Animations
 * Detects when elements enter the viewport and adds 'visible' class
 * This triggers CSS animations (fade-in, slide-in-left, slide-in-right)
 * 
 * How it works:
 * 1. Observer watches all elements with animation classes
 * 2. When element is 10% visible (threshold: 0.1), it triggers
 * 3. The 'visible' class is added, which activates CSS transitions
 * 4. Elements animate from their initial state to visible state
 */

const observerOptions = {
    threshold: 0.1, // Trigger when 10% of element is visible
    rootMargin: '0px 0px -50px 0px' // Start animation slightly before element enters viewport
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            // Add 'visible' class when element enters viewport
            entry.target.classList.add('visible');
            
            // Optional: Stop observing after animation (performance optimization)
            // observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe all elements with animation classes
document.querySelectorAll('.fade-in, .slide-in-left, .slide-in-right, .scale-up').forEach(el => {
    observer.observe(el);
});

// Add scale-up animation to section titles
document.querySelectorAll('.section-title').forEach(title => {
    title.classList.add('scale-up');
    observer.observe(title);
});

// ==================== FORM SUBMISSION WITH WHATSAPP ====================
/**
 * Contact Form Submission Handler
 * Sends form data via WhatsApp
 */

const contactForm = document.getElementById('contact-form');

contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Get form data
    const formData = new FormData(contactForm);
    const data = Object.fromEntries(formData);
    
    // Create WhatsApp message
    const message = `
*New Inquiry from Website*

*Name:* ${data.name}
*Email:* ${data.email}
*Phone:* ${data.phone}
*Interested Course:* ${data.course || 'Not specified'}
*Message:* ${data.message || 'No message provided'}
    `.trim();
    
    
    const whatsappNumber = '919948318650'; // Replace with your WhatsApp number
    
    // Encode message for URL
    const encodedMessage = encodeURIComponent(message);
    
    // Create WhatsApp URL
    const whatsappURL = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;
    
    // Open WhatsApp in new tab
    window.open(whatsappURL, '_blank');
    
    // Show success message
    alert(`Thank you, ${data.name}! Redirecting you to WhatsApp...`);
    
    // Reset form after submission
    contactForm.reset();
});

// ==================== ENROLL BUTTON FUNCTIONALITY ====================
/**
 * Course Enrollment Handler
 * When user clicks "Enroll Now" button, show course name and scroll to contact form
 */

document.querySelectorAll('.enroll-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
        // Get the course name from the card
        const courseName = e.target.closest('.course-card').querySelector('h3').textContent;
        
        // Show enrollment message
        alert(`Great choice! You're interested in ${courseName}. Please fill out the contact form below or call us to complete your enrollment.`);
        
        // Smooth scroll to contact form
        document.querySelector('#contact').scrollIntoView({
            behavior: 'smooth'
        });
        
        // Optional: Pre-fill the course field in contact form
        const courseInput = document.getElementById('course');
        if (courseInput) {
            courseInput.value = courseName;
        }
    });
});

// ==================== DYNAMIC YEAR IN FOOTER ====================
/**
 * Automatically update copyright year in footer
 * Ensures the year is always current
 */

const updateFooterYear = () => {
    const footerText = document.querySelector('.footer-bottom p');
    if (footerText) {
        footerText.innerHTML = `&copy; ${new Date().getFullYear()} ExcelAcademy. All rights reserved. | Designed with ❤️ for aspiring achievers`;
    }
};

updateFooterYear();

// ==================== PARALLAX EFFECT FOR HERO ====================
/**
 * Parallax Scrolling Effect - DISABLED
 * The parallax effect has been disabled to prevent overlap issues
 * You can re-enable it by uncommenting the code below
 */

// window.addEventListener('scroll', () => {
//     const scrolled = window.pageYOffset;
//     const hero = document.querySelector('.hero');
//     
//     if (hero) {
//         // Move hero at 50% of scroll speed for parallax effect
//         hero.style.transform = `translateY(${scrolled * 0.5}px)`;
//     }
// });

// ==================== STAGGER ANIMATION DELAYS ====================
/**
 * Staggered Animation Effect
 * Adds progressive delays to cards so they animate one after another
 * Creates a more polished, professional appearance
 */

// Course cards stagger
document.querySelectorAll('.course-card').forEach((card, index) => {
    card.style.transitionDelay = `${index * 0.1}s`;
});

// Feature cards stagger
document.querySelectorAll('.feature-card').forEach((card, index) => {
    card.style.transitionDelay = `${index * 0.1}s`;
});

// Testimonial cards stagger
document.querySelectorAll('.testimonial-card').forEach((card, index) => {
    card.style.transitionDelay = `${index * 0.1}s`;
});

// ==================== LOADING ANIMATION ====================
/**
 * Page Load Animation
 * Fade in the page content when DOM is fully loaded
 */

document.addEventListener('DOMContentLoaded', () => {
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s ease';
        document.body.style.opacity = '1';
    }, 100);
});

// ==================== SCROLL TO TOP FUNCTIONALITY ====================
/**
 * Scroll to Top Button (Optional Enhancement)
 * Shows a button when user scrolls down, clicking returns to top
 */

// Create scroll to top button dynamically
const createScrollToTopButton = () => {
    const button = document.createElement('button');
    button.innerHTML = '↑';
    button.className = 'scroll-to-top';
    button.style.cssText = `
        position: fixed;
        bottom: 30px;
        right: 30px;
        width: 50px;
        height: 50px;
        border-radius: 50%;
        background: var(--primary-color);
        color: white;
        border: none;
        font-size: 24px;
        cursor: pointer;
        opacity: 0;
        transition: all 0.3s ease;
        z-index: 999;
        box-shadow: 0 5px 15px var(--shadow);
    `;
    
    document.body.appendChild(button);
    
    // Show/hide button based on scroll position
    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 300) {
            button.style.opacity = '1';
            button.style.pointerEvents = 'all';
        } else {
            button.style.opacity = '0';
            button.style.pointerEvents = 'none';
        }
    });
    
    // Scroll to top when clicked
    button.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
};

// Initialize scroll to top button
createScrollToTopButton();

// ==================== PERFORMANCE OPTIMIZATION ====================
/**
 * Lazy Loading Images (Optional Enhancement)
 * Improves page load performance by loading images only when needed
 */

const lazyLoadImages = () => {
    const images = document.querySelectorAll('img[data-src]');
    
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
                imageObserver.unobserve(img);
            }
        });
    });
    
    images.forEach(img => imageObserver.observe(img));
};

// Initialize lazy loading if needed
// lazyLoadImages();

// ==================== AUTO-SCROLLING HERO IMAGE SLIDER ====================
/**
 * Automatic image slider for hero section
 * Cycles through multiple images with smooth transitions
 */

let currentSlide = 0;
const slides = document.querySelectorAll('.hero-slide');
const totalSlides = slides.length;

function nextSlide() {
    slides[currentSlide].classList.remove('active');
    currentSlide = (currentSlide + 1) % totalSlides;
    slides[currentSlide].classList.add('active');
}

// Auto-scroll every 4 seconds
setInterval(nextSlide, 4000);

// ==================== ANIMATED BACKGROUND VECTORS ====================
/**
 * Creates and animates geometric shapes in the background
 * Shapes move randomly across the screen
 */

const bgVectors = document.getElementById('bg-vectors');
const shapes = ['circle', 'square', 'triangle'];
const numberOfShapes = 20;

function createVectorShape() {
    const shape = document.createElement('div');
    const shapeType = shapes[Math.floor(Math.random() * shapes.length)];
    
    shape.className = `vector-shape vector-${shapeType}`;
    
    // Random size
    const size = Math.random() * 100 + 50;
    shape.style.width = size + 'px';
    shape.style.height = size + 'px';
    
    // Random position
    shape.style.left = Math.random() * 100 + '%';
    shape.style.top = Math.random() * 100 + '%';
    
    bgVectors.appendChild(shape);
    
    // Animate the shape
    animateShape(shape);
}

function animateShape(shape) {
    const duration = Math.random() * 20000 + 15000; // 15-35 seconds
    const startX = parseFloat(shape.style.left);
    const startY = parseFloat(shape.style.top);
    const endX = Math.random() * 100;
    const endY = Math.random() * 100;
    const startTime = Date.now();
    
    function animate() {
        const elapsed = Date.now() - startTime;
        const progress = (elapsed % duration) / duration;
        
        const currentX = startX + (endX - startX) * progress;
        const currentY = startY + (endY - startY) * progress;
        
        shape.style.left = currentX + '%';
        shape.style.top = currentY + '%';
        shape.style.transform = `rotate(${progress * 360}deg)`;
        
        requestAnimationFrame(animate);
    }
    
    animate();
}

// Create all vector shapes
for (let i = 0; i < numberOfShapes; i++) {
    createVectorShape();
}

// ==================== MOUSE MOVE EFFECT ON VECTORS ====================
/**
 * Interactive effect - vectors react to mouse movement
 */

document.addEventListener('mousemove', (e) => {
    const { clientX, clientY } = e;
    const { innerWidth, innerHeight } = window;
    
    const mouseXPercent = clientX / innerWidth;
    const mouseYPercent = clientY / innerHeight;
    
    document.querySelectorAll('.vector-shape').forEach((shape, index) => {
        const speed = (index % 3 + 1) * 0.5;
        const x = (mouseXPercent - 0.5) * speed * 20;
        const y = (mouseYPercent - 0.5) * speed * 20;
        
        shape.style.transform = `translate(${x}px, ${y}px) rotate(${index * 45}deg)`;
    });
});

// ==================== ANIMATED COUNTER FOR STATS ====================
/**
 * Animated number counter (can be used for statistics)
 */

const animateCounter = (element, target, duration = 2000) => {
    let start = 0;
    const increment = target / (duration / 16);
    
    const timer = setInterval(() => {
        start += increment;
        if (start >= target) {
            element.textContent = target.toLocaleString();
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(start).toLocaleString();
        }
    }, 16);
};

// ==================== CARD TILT EFFECT ====================
/**
 * 3D tilt effect on course and feature cards
 */

const addTiltEffect = (cards) => {
    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = (y - centerY) / 10;
            const rotateY = (centerX - x) / 10;
            
            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-10px)`;
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
        });
    });
};

// Apply tilt effect to course cards
const courseCards = document.querySelectorAll('.course-card');
addTiltEffect(courseCards);

// Apply tilt effect to feature cards
const featureCards = document.querySelectorAll('.feature-card');
addTiltEffect(featureCards);

console.log('ExcelAcademy website loaded successfully! 🎓');
