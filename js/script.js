const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');

if (hamburger) {
    hamburger.addEventListener('click', () => {
        navMenu.classList.toggle('active');
    });
}

document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', () => {
        if (navMenu) {
            navMenu.classList.remove('active');
        }
    });
});

function handleFormSubmit(event) {
    event.preventDefault();

    const name = document.getElementById('name').value;
    const phone = document.getElementById('phone').value;
    const email = document.getElementById('email').value;
    const subject = document.getElementById('subject').value;
    const message = document.getElementById('message').value;
    const whatsappMessage = `Hello Agrivita Farms,\n\nI am ${name} and I would like to inquire about:\n\n*Subject:* ${subject}\n\n*Message:* ${message}\n\n*My Contact:*\nPhone: ${phone}\nEmail: ${email || 'Not provided'}\n\nPlease get back to me at your earliest convenience.\n\nThank you!`;

    const encodedMessage = encodeURIComponent(whatsappMessage);
    const whatsappLink = `https://wa.me/2349163102258?text=${encodedMessage}`;
    window.open(whatsappLink, '_blank');

    document.getElementById('contactForm').reset();
    
    alert('Thank you! You are being redirected to WhatsApp to send your message.');
}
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

document.addEventListener('DOMContentLoaded', () => {
    const reveals = document.querySelectorAll('.product-card, .service-card, .stat-card');
    reveals.forEach(reveal => {
        reveal.style.opacity = '0';
        reveal.style.transform = 'translateY(20px)';
        reveal.style.transition = 'all 0.6s ease-out';
    });
});
