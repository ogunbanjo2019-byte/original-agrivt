// Mobile Menu Toggle
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');

if (hamburger) {
    hamburger.addEventListener('click', () => {
        navMenu.classList.toggle('active');
    });
}

// Close menu when a link is clicked (for single page behavior if any)
document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', () => {
        if (navMenu) {
            navMenu.classList.remove('active');
        }
    });
});

// Handle Form Submission with WhatsApp
function handleFormSubmit(event) {
    event.preventDefault();

    const name = document.getElementById('name').value;
    const phone = document.getElementById('phone').value;
    const email = document.getElementById('email').value;
    const subject = document.getElementById('subject').value;
    const message = document.getElementById('message').value;

    // Format the message for WhatsApp
    const whatsappMessage = `Hello Agrivita Farms,\n\nI am ${name} and I would like to inquire about:\n\n*Subject:* ${subject}\n\n*Message:* ${message}\n\n*My Contact:*\nPhone: ${phone}\nEmail: ${email || 'Not provided'}\n\nPlease get back to me at your earliest convenience.\n\nThank you!`;

    // Encode the message for URL
    const encodedMessage = encodeURIComponent(whatsappMessage);

    // WhatsApp API link
    const whatsappLink = `https://wa.me/2349163102258?text=${encodedMessage}`;

    // Open WhatsApp
    window.open(whatsappLink, '_blank');

    // Reset form
    document.getElementById('contactForm').reset();
    
    alert('Thank you! You are being redirected to WhatsApp to send your message.');
}

// Simple scroll animation for reveal on scroll (optional improvement)
window.addEventListener('scroll', () => {
    const reveals = document.querySelectorAll('.product-card, .service-card, .stat-card');
    
    reveals.forEach(reveal => {
        const windowHeight = window.innerHeight;
        const revealTop = reveal.getBoundingClientRect().top;
        const revealPoint = 150;
        
        if (revealTop < windowHeight - revealPoint) {
            reveal.style.opacity = '1';
            reveal.style.transform = 'translateY(0)';
        }
    });
});

// Initialize styles for scroll animation
document.addEventListener('DOMContentLoaded', () => {
    const reveals = document.querySelectorAll('.product-card, .service-card, .stat-card');
    reveals.forEach(reveal => {
        reveal.style.opacity = '0';
        reveal.style.transform = 'translateY(20px)';
        reveal.style.transition = 'all 0.6s ease-out';
    });
});
