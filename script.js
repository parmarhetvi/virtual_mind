// Mobile Menu Toggle
const menuToggle = document.querySelector('.menu-toggle');
const mobileMenu = document.querySelector('.mobile-menu');

if (menuToggle && mobileMenu) {
    menuToggle.addEventListener('click', () => {
        mobileMenu.classList.toggle('active');
    });
}

// Dark Mode Toggle
const darkModeToggle = document.querySelector('.dark-mode-toggle');
const body = document.body;

if (darkModeToggle) {
    // Check for saved dark mode preference
    if (localStorage.getItem('dark-mode') === 'enabled') {
        body.classList.add('dark-mode');
        darkModeToggle.innerHTML = '<i class="fas fa-sun"></i>';
    }

    darkModeToggle.addEventListener('click', () => {
        body.classList.toggle('dark-mode');

        if (body.classList.contains('dark-mode')) {
            darkModeToggle.innerHTML = '<i class="fas fa-sun"></i>';
            localStorage.setItem('dark-mode', 'enabled');
        } else {
            darkModeToggle.innerHTML = '<i class="fas fa-moon"></i>';
            localStorage.setItem('dark-mode', 'disabled');
        }
    });
}

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');

        // Only handle internal page anchors
        if (href !== '#' && href.startsWith('#')) {
            e.preventDefault();

            const targetId = href;
            const targetElement = document.querySelector(targetId);

            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });

                // Close mobile menu if open
                if (mobileMenu && mobileMenu.classList.contains('active')) {
                    mobileMenu.classList.remove('active');
                }
            }
        }
    });
});

// Login Form Functionality
const loginForm = document.getElementById('login-form');
const togglePassword = document.getElementById('toggle-password');
const passwordInput = document.getElementById('password');

if (togglePassword && passwordInput) {
    togglePassword.addEventListener('click', () => {
        if (passwordInput.type === 'password') {
            passwordInput.type = 'text';
            togglePassword.innerHTML = '<i class="far fa-eye-slash"></i>';
        } else {
            passwordInput.type = 'password';
            togglePassword.innerHTML = '<i class="far fa-eye"></i>';
        }
    });
}

if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;
        const errorMessage = document.getElementById('error-message');
        const successMessage = document.getElementById('success-message');

        // Basic validation
        if (!email || !password) {
            showMessage('Please fill in all fields', 'error', errorMessage, successMessage);
            return;
        }

        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            showMessage('Please enter a valid email address', 'error', errorMessage, successMessage);
            return;
        }

        // Simulate successful login
        showMessage('Login successful! Redirecting...', 'success', errorMessage, successMessage);

        setTimeout(() => {
            // Redirect to dashboard or home page
            window.location.href = 'index.html';
        }, 2000);
    });
}

// Show message function
function showMessage(message, type, errorElement, successElement) {
    if (type === 'error') {
        errorElement.textContent = message;
        errorElement.style.display = 'block';
        successElement.style.display = 'none';
    } else {
        successElement.textContent = message;
        successElement.style.display = 'block';
        errorElement.style.display = 'none';
    }
}

// Set active navigation link based on current page
function setActiveNavLink() {
    const currentPage = window.location.pathname.split('/').pop();
    const navLinks = document.querySelectorAll('.nav-links a, .mobile-menu a');

    navLinks.forEach(link => {
        const href = link.getAttribute('href');
        if (href === currentPage || (currentPage === '' && href === 'index.html')) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
}

// Back button functionality
function addBackButton() {
    // Don't add back button to index page
    if (window.location.pathname.split('/').pop() === 'index.html' ||
        (window.location.pathname.endsWith('/') && document.referrer === '')) {
        return;
    }

    // Create back button
    const backButton = document.createElement('button');
    backButton.innerHTML = '<i class="fas fa-arrow-left"></i> Back';
    backButton.classList.add('back-button');
    backButton.style.cssText = `
        position: fixed;
        top: 100px;
        left: 20px;
        z-index: 999;
        padding: 10px 15px;
        background-color: var(--primary);
        color: white;
        border: none;
        border-radius: var(--radius);
        cursor: pointer;
        font-family: 'Inter', sans-serif;
        font-weight: 500;
        box-shadow: var(--shadow);
        display: flex;
        align-items: center;
        gap: 8px;
        transition: var(--transition);
    `;

    backButton.addEventListener('mouseenter', () => {
        backButton.style.backgroundColor = 'var(--primary-dark)';
    });

    backButton.addEventListener('mouseleave', () => {
        backButton.style.backgroundColor = 'var(--primary)';
    });

    backButton.addEventListener('click', () => {
        if (document.referrer && document.referrer.includes(window.location.host)) {
            window.history.back();
        } else {
            window.location.href = 'index.html';
        }
    });

    document.body.appendChild(backButton);

    // Add responsive styles
    const style = document.createElement('style');
    style.textContent = `
        @media (max-width: 768px) {
            .back-button {
                top: 90px;
                left: 10px;
                padding: 8px 12px;
                font-size: 14px;
            }
        }
    `;
    document.head.appendChild(style);
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    setActiveNavLink();
    addBackButton();

    // Make sure all links to AI_chat.html open correctly
    document.querySelectorAll('a[href="AI_chat.html"]').forEach(link => {
        link.setAttribute('target', '_blank');
    });
});