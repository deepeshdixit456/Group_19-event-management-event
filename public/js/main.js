// Event Management System - Main JavaScript
console.log('Event Management System initialized');

// Wait for DOM to load
document.addEventListener('DOMContentLoaded', function() {
    // Get CTA button
    const ctaButton = document.querySelector('.cta-button');
    
    if (ctaButton) {
        ctaButton.addEventListener('click', function() {
            alert('Welcome to Event Management System! This feature is coming soon.');
        });
    }

    // Smooth scrolling for navigation links
    const navLinks = document.querySelectorAll('nav a[href^="#"]');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                targetSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Add animation to feature cards
    const featureCards = document.querySelectorAll('.feature-card');
    
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '0';
                entry.target.style.transform = 'translateY(20px)';
                
                setTimeout(() => {
                    entry.target.style.transition = 'opacity 0.5s, transform 0.5s';
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }, 100);
                
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    featureCards.forEach(card => {
        observer.observe(card);
    });
});

// Event class for managing events
class Event {
    constructor(name, date, location, description) {
        this.name = name;
        this.date = date;
        this.location = location;
        this.description = description;
        this.attendees = [];
    }

    addAttendee(attendee) {
        this.attendees.push(attendee);
    }

    removeAttendee(attendeeId) {
        this.attendees = this.attendees.filter(a => a.id !== attendeeId);
    }

    getAttendeeCount() {
        return this.attendees.length;
    }
}

// Export for potential module use
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { Event };
}
