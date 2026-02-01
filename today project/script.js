// DOM Elements
const navLinks = document.querySelector('.nav-links');
const hamburger = document.querySelector('.hamburger');
const categoryCards = document.querySelectorAll('.category-card');
const ctaButtons = document.querySelectorAll('.cta-button');

// Mobile Menu Toggle
function toggleMenu() {
    navLinks.classList.toggle('active');
    hamburger.classList.toggle('active');
    
    // Toggle hamburger icon between bars and times
    if (hamburger.classList.contains('active')) {
        hamburger.innerHTML = '<i class="fas fa-times"></i>';
        document.body.style.overflow = 'hidden'; // Prevent scrolling when menu is open
    } else {
        hamburger.innerHTML = '<i class="fas fa-bars"></i>';
        document.body.style.overflow = 'auto'; // Re-enable scrolling
    }
}

// Close mobile menu when clicking on a nav link
const navItems = document.querySelectorAll('.nav-links a');
navItems.forEach(item => {
    item.addEventListener('click', () => {
        if (window.innerWidth <= 768) {
            toggleMenu();
        }
    });
});

// Add hover effect to category cards
categoryCards.forEach(card => {
    card.addEventListener('mouseenter', () => {
        card.style.transform = 'translateY(-10px)';
        card.style.boxShadow = '0 15px 30px rgba(0, 0, 0, 0.15)';
        const arrow = card.querySelector('i');
        arrow.style.opacity = '1';
        arrow.style.transform = 'translateX(5px)';
    });
    
    card.addEventListener('mouseleave', () => {
        card.style.transform = 'translateY(0)';
        card.style.boxShadow = '0 4px 6px rgba(0, 0, 0, 0.1)';
        const arrow = card.querySelector('i');
        arrow.style.opacity = '0';
        arrow.style.transform = 'translateX(-10px)';
    });
    
    // Add click event to navigate to category page
    card.addEventListener('click', () => {
        const categoryName = card.querySelector('h3').textContent;
        console.log(`Navigating to ${categoryName} category`);
        // window.location.href = `/categories/${categoryName.toLowerCase().replace(/\s+/g, '-')}`;
    });
});

// Add click animation to CTA buttons
ctaButtons.forEach(button => {
    button.addEventListener('click', (e) => {
        // Add click effect
        button.style.transform = 'scale(0.95)';
        setTimeout(() => {
            button.style.transform = 'scale(1)';
        }, 200);
        
        // If it's the "Check it out in action!" button
        if (button.textContent.includes('Check it out')) {
            e.preventDefault();
            // Here you would typically open a modal or navigate to a product video
            alert('Product video would play here!');
        }
    });
});

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 100, // Adjust for fixed header
                behavior: 'smooth'
            });
        }
    });
});

// Sticky header on scroll
const header = document.querySelector('.header');
const announcementBar = document.querySelector('.announcement-bar');
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    // Show/hide header based on scroll direction
    if (currentScroll <= 0) {
        header.style.top = announcementBar.offsetHeight + 'px';
        return;
    }
    
    if (currentScroll > lastScroll && currentScroll > header.offsetHeight) {
        // Scrolling down
        header.style.top = `-${header.offsetHeight}px`;
    } else {
        // Scrolling up
        header.style.top = announcementBar.offsetHeight + 'px';
    }
    
    lastScroll = currentScroll;
});

// Initialize AOS (Animate On Scroll)
// Note: In a real project, you would include AOS library and initialize it here
// For this example, we'll simulate it with a simple fade-in effect
const animateOnScroll = () => {
    const elements = document.querySelectorAll('.category-card, .product-container, .featured-product');
    
    elements.forEach(element => {
        const elementPosition = element.getBoundingClientRect().top;
        const screenPosition = window.innerHeight / 1.3;
        
        if (elementPosition < screenPosition) {
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        }
    });
};

// Set initial styles for animation
document.addEventListener('DOMContentLoaded', () => {
    // Set initial styles for animated elements
    const animatedElements = document.querySelectorAll('.category-card, .product-container, .featured-product');
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
    });
    
    // Initial animation check
    setTimeout(animateOnScroll, 300);
    
    // Animate on scroll
    window.addEventListener('scroll', animateOnScroll);
    
    // Set header position on load
    header.style.top = announcementBar.offsetHeight + 'px';
});

// Newsletter form submission
const newsletterForm = document.querySelector('.newsletter-form');
if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const emailInput = newsletterForm.querySelector('input[type="email"]');
        const email = emailInput.value.trim();
        
        if (email && validateEmail(email)) {
            // Here you would typically send the email to your server
            console.log('Subscribing email:', email);
            alert('Thank you for subscribing to our newsletter!');
            emailInput.value = '';
        } else {
            alert('Please enter a valid email address.');
        }
    });
}

// Email validation helper function
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

// Product image zoom effect (for product pages in the future)
const productImages = document.querySelectorAll('.product-image');
productImages.forEach(image => {
    image.addEventListener('mousemove', (e) => {
        const { left, top, width, height } = image.getBoundingClientRect();
        const x = (e.clientX - left) / width * 100;
        const y = (e.clientY - top) / height * 100;
        
        image.style.transformOrigin = `${x}% ${y}%`;
    });
    
    image.addEventListener('mouseenter', () => {
        image.style.transform = 'scale(1.05)';
    });
    
    image.addEventListener('mouseleave', () => {
        image.style.transform = 'scale(1)';
    });
});
