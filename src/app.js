// Modern Portfolio JavaScript - Notion/Clay Inspired

// DOM Elements
const navbar = document.getElementById('navbar');
const themeToggle = document.getElementById('theme-toggle');
const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('section[id]');

// Theme Management
class ThemeManager {
  constructor() {
    this.currentTheme = localStorage.getItem('theme') || 'light';
    this.init();
  }

  init() {
    this.applyTheme(this.currentTheme);
    this.setupEventListeners();
  }

  applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    this.currentTheme = theme;
    localStorage.setItem('theme', theme);
    
    // Update theme toggle icon
    const themeIcon = document.querySelector('.theme-icon');
    if (themeIcon) {
      themeIcon.textContent = theme === 'dark' ? '☀️' : '🌙';
    }
  }

  toggleTheme() {
    const newTheme = this.currentTheme === 'light' ? 'dark' : 'light';
    this.applyTheme(newTheme);
  }

  setupEventListeners() {
    if (themeToggle) {
      themeToggle.addEventListener('click', () => this.toggleTheme());
    }
  }
}

// Smooth Scrolling
class SmoothScroll {
  constructor() {
    this.setupEventListeners();
  }

  setupEventListeners() {
    // Handle navigation link clicks
    navLinks.forEach(link => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        
        if (targetSection) {
          this.scrollToSection(targetSection);
          this.updateActiveNavLink(link);
        }
      });
    });

    // Handle CTA button clicks
    window.scrollToSection = (sectionId) => {
      const targetSection = document.getElementById(sectionId);
      if (targetSection) {
        this.scrollToSection(targetSection);
      }
    };
  }

  scrollToSection(targetSection) {
    const navbarHeight = navbar.offsetHeight;
    const targetPosition = targetSection.offsetTop - navbarHeight;
    
    window.scrollTo({
      top: targetPosition,
      behavior: 'smooth'
    });
  }

  updateActiveNavLink(activeLink) {
    navLinks.forEach(link => link.classList.remove('active'));
    activeLink.classList.add('active');
  }
}

// Scroll Animations
class ScrollAnimations {
  constructor() {
    this.observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };
    this.init();
  }

  init() {
    this.setupIntersectionObserver();
    this.setupScrollEffects();
  }

  setupIntersectionObserver() {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    }, this.observerOptions);

    // Observe elements for fade-in animation
    const animatedElements = document.querySelectorAll('.timeline-card, .section-title, .gallery-item');
    animatedElements.forEach(el => {
      el.classList.add('fade-in');
      observer.observe(el);
    });
  }

  setupScrollEffects() {
    let ticking = false;

    const updateNavbar = () => {
      const scrollY = window.scrollY;
      
      if (scrollY > 100) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }

      // Update active nav link based on scroll position
      this.updateActiveNavOnScroll();
      ticking = false;
    };

    const requestTick = () => {
      if (!ticking) {
        requestAnimationFrame(updateNavbar);
        ticking = true;
      }
    };

    window.addEventListener('scroll', requestTick);
  }

  updateActiveNavOnScroll() {
    const scrollY = window.scrollY;
    const navbarHeight = navbar.offsetHeight;

    sections.forEach(section => {
      const sectionTop = section.offsetTop - navbarHeight - 100;
      const sectionBottom = sectionTop + section.offsetHeight;
      const sectionId = section.getAttribute('id');
      const correspondingLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);

      if (scrollY >= sectionTop && scrollY < sectionBottom) {
        navLinks.forEach(link => link.classList.remove('active'));
        if (correspondingLink) {
          correspondingLink.classList.add('active');
        }
      }
    });
  }
}

// Form Handling
class FormHandler {
  constructor() {
    this.setupEventListeners();
  }

  setupEventListeners() {
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
      contactForm.addEventListener('submit', (e) => this.handleFormSubmit(e));
    }
  }

  handleFormSubmit(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData);
    
    // Simulate form submission
    this.showNotification('Message sent successfully! I\'ll get back to you soon.', 'success');
    e.target.reset();
  }

  showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    
    // Style the notification
    Object.assign(notification.style, {
      position: 'fixed',
      top: '20px',
      right: '20px',
      padding: '16px 24px',
      borderRadius: '8px',
      color: 'white',
      backgroundColor: type === 'success' ? '#10b981' : '#3b82f6',
      boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
      zIndex: '10000',
      transform: 'translateX(100%)',
      transition: 'transform 0.3s ease'
    });
    
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
      notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Remove after 3 seconds
    setTimeout(() => {
      notification.style.transform = 'translateX(100%)';
      setTimeout(() => {
        document.body.removeChild(notification);
      }, 300);
    }, 3000);
  }
}

// Micro-interactions
class MicroInteractions {
  constructor() {
    this.setupEventListeners();
  }

  setupEventListeners() {
    this.setupButtonHovers();
    this.setupCardHovers();
    this.setupLinkHovers();
  }

  setupButtonHovers() {
    const buttons = document.querySelectorAll('.btn');
    buttons.forEach(button => {
      button.addEventListener('mouseenter', () => {
        button.style.transform = 'translateY(-2px)';
      });
      
      button.addEventListener('mouseleave', () => {
        button.style.transform = 'translateY(0)';
      });
    });
  }

  setupCardHovers() {
    const cards = document.querySelectorAll('.timeline-card');
    cards.forEach(card => {
      card.addEventListener('mouseenter', () => {
        card.style.transform = 'translateY(-4px)';
      });
      
      card.addEventListener('mouseleave', () => {
        card.style.transform = 'translateY(0)';
      });
    });
  }

  setupLinkHovers() {
    const links = document.querySelectorAll('a:not(.nav-link)');
    links.forEach(link => {
      link.addEventListener('mouseenter', () => {
        link.style.transform = 'translateX(4px)';
      });
      
      link.addEventListener('mouseleave', () => {
        link.style.transform = 'translateX(0)';
      });
    });
  }
}

// Performance Optimizations
class PerformanceOptimizer {
  constructor() {
    this.setupLazyLoading();
    this.setupPreloading();
  }

  setupLazyLoading() {
    // Lazy load images
    const images = document.querySelectorAll('img[data-src]');
    const imageObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const img = entry.target;
          img.src = img.dataset.src;
          img.classList.remove('lazy');
          imageObserver.unobserve(img);
        }
      });
    });

    images.forEach(img => imageObserver.observe(img));
  }

  setupPreloading() {
    // Preload critical resources
    const criticalImages = ['images/IMG_0352.JPG'];
    criticalImages.forEach(src => {
      const link = document.createElement('link');
      link.rel = 'preload';
      link.as = 'image';
      link.href = src;
      document.head.appendChild(link);
    });
  }
}

// Experience Image Gallery Manager
class ExperienceGalleryManager {
  constructor() {
    this.currentGallery = 'reforge';
    this.init();
  }

  init() {
    this.setupEventListeners();
    this.showGallery('reforge'); // Show Reforge gallery by default
    
    // Make sure Appcues gallery is visible initially
    const appcuesGallery = document.getElementById('appcues-gallery');
    if (appcuesGallery) {
      appcuesGallery.style.opacity = '0.3';
    }
  }

  setupEventListeners() {
    const timelineItems = document.querySelectorAll('.timeline-item[data-image-group]');
    
    timelineItems.forEach(item => {
      item.addEventListener('mouseenter', () => {
        const imageGroup = item.getAttribute('data-image-group');
        this.showGallery(imageGroup);
      });
    });

    // Show Reforge gallery when not hovering
    const experienceSection = document.querySelector('#experience');
    if (experienceSection) {
      experienceSection.addEventListener('mouseleave', () => {
        this.showGallery('reforge');
      });
    }
  }

  showGallery(galleryId) {
    const galleries = document.querySelectorAll('.image-gallery');
    
    galleries.forEach(gallery => {
      gallery.classList.remove('active');
    });

    const targetGallery = document.getElementById(`${galleryId}-gallery`);
    if (targetGallery) {
      targetGallery.classList.add('active');
      this.currentGallery = galleryId;
    }
  }
}

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
  // Initialize all modules
  new ThemeManager();
  new SmoothScroll();
  new ScrollAnimations();
  new FormHandler();
  new MicroInteractions();
  new PerformanceOptimizer();
  new ExperienceGalleryManager();

  // Add loading animation
  document.body.classList.add('loaded');
  
  // Console welcome message
  console.log('%c👋 Welcome to Laeka\'s Portfolio!', 'color: #6366f1; font-size: 16px; font-weight: bold;');
  console.log('%cBuilt with modern web technologies and lots of ❤️', 'color: #6b7280; font-size: 12px;');
});

// Handle page visibility changes
document.addEventListener('visibilitychange', () => {
  if (document.hidden) {
    // Pause animations when page is not visible
    document.body.style.animationPlayState = 'paused';
  } else {
    // Resume animations when page becomes visible
    document.body.style.animationPlayState = 'running';
  }
});

// Handle resize events
let resizeTimeout;
window.addEventListener('resize', () => {
  clearTimeout(resizeTimeout);
  resizeTimeout = setTimeout(() => {
    // Recalculate positions after resize
    const event = new Event('scroll');
    window.dispatchEvent(event);
  }, 250);
});

// Export functions for global access
window.scrollToSection = (sectionId) => {
  const targetSection = document.getElementById(sectionId);
  if (targetSection) {
    const navbarHeight = navbar.offsetHeight;
    const targetPosition = targetSection.offsetTop - navbarHeight;
    
    window.scrollTo({
      top: targetPosition,
      behavior: 'smooth'
    });
  }
};

// Legacy function for backward compatibility
function sayHello() {
  alert('Hello! Thanks for visiting my portfolio! 🚀');
}