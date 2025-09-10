
// Minimal JS: Smooth scroll, form validation, back to top
document.addEventListener('DOMContentLoaded', function() {
    // Smooth scrolling for .smooth-scroll links
    document.querySelectorAll('.smooth-scroll').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            if (targetSection) {
                const offsetTop = targetSection.offsetTop - 70;
                window.scrollTo({ top: offsetTop, behavior: 'smooth' });
            }
        });
    });

        // Enhanced form validation
        const form = document.getElementById('contactForm');
        if (form) {
            form.addEventListener('submit', function(e) {
                e.preventDefault();
                let valid = true;
                // Email validation
                const email = form.querySelector('#email');
                const emailVal = email.value.trim();
                const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (!emailPattern.test(emailVal)) {
                    email.classList.add('is-invalid');
                    email.nextElementSibling.textContent = 'Please enter a valid email address.';
                    valid = false;
                } else {
                    email.classList.remove('is-invalid');
                }

                // Message min length
                const message = form.querySelector('#message');
                if (message.value.trim().length < 10) {
                    message.classList.add('is-invalid');
                    message.nextElementSibling.textContent = 'Message must be at least 10 characters.';
                    valid = false;
                } else {
                    message.classList.remove('is-invalid');
                }

                // First and last name required
                const firstName = form.querySelector('#firstName');
                const lastName = form.querySelector('#lastName');
                if (!firstName.value.trim()) {
                    firstName.classList.add('is-invalid');
                    valid = false;
                } else {
                    firstName.classList.remove('is-invalid');
                }
                if (!lastName.value.trim()) {
                    lastName.classList.add('is-invalid');
                    valid = false;
                } else {
                    lastName.classList.remove('is-invalid');
                }

                // Service selection required
                const service = form.querySelector('#service');
                if (!service.value) {
                    service.classList.add('is-invalid');
                    valid = false;
                } else {
                    service.classList.remove('is-invalid');
                }

                if (valid && form.checkValidity()) {
                    alert('Thank you! Your message has been sent.');
                    form.reset();
                    form.classList.remove('was-validated');
                    // Remove all is-invalid classes
                    form.querySelectorAll('.is-invalid').forEach(el => el.classList.remove('is-invalid'));
                } else {
                    form.classList.add('was-validated');
                }
            });
        }

    // Back to top button
    const backToTopButton = document.getElementById('backToTop');
    if (backToTopButton) {
        window.addEventListener('scroll', function() {
            if (window.pageYOffset > 300) {
                backToTopButton.classList.remove('d-none');
                backToTopButton.classList.add('d-block');
            } else {
                backToTopButton.classList.remove('d-block');
                backToTopButton.classList.add('d-none');
            }
        });
        backToTopButton.addEventListener('click', function() {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }
});