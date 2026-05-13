const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('active');
  mobileMenu.classList.toggle('active');
});

/* Close menu when clicking links */

document.querySelectorAll('.mobile-links a').forEach((link) => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('active');
    mobileMenu.classList.remove('active');
  });
});

// Initialize EmailJS
emailjs.init('5yAiOCW30tZnGyVTZ');

// Form submit handler
document.getElementById('contactForm').addEventListener('submit', function (e) {
  e.preventDefault();

  const btn = document.getElementById('submitBtn');
  const status = document.getElementById('status');

  // Button loading state
  btn.textContent = 'Sending...';
  btn.disabled = true;

  // Collect form data
  const params = {
    name: document.getElementById('name').value,
    email: document.getElementById('email').value,
    message: document.getElementById('message').value,
  };

  // Send email via EmailJS
  emailjs
    .send('service_w9zhotg', 'template_nj1awi6', params)
    .then(() => {
      status.textContent = 'Message sent successfully!';
      status.style.color = '#22d3ee';

      btn.textContent = 'Send Message';
      btn.disabled = false;

      document.getElementById('contactForm').reset();
    })
    .catch(() => {
      status.textContent = 'Something went wrong. Please try again.';
      status.style.color = '#ef4444';

      btn.textContent = 'Send Message';
      btn.disabled = false;
    });
});
