document.addEventListener('DOMContentLoaded', () => {
    // ==========================================================================
    // 1. Dark/Light Theme Handler
    // ==========================================================================
    const themeToggleBtn = document.getElementById('themeToggle');
    
    // Check local storage or system preferences for dark mode
    const savedTheme = localStorage.getItem('theme');
    const prefersDarkMode = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    // Determine initial theme
    let currentTheme = 'light';
    if (savedTheme === 'dark' || (!savedTheme && prefersDarkMode)) {
        currentTheme = 'dark';
    }
    
    // Apply initial theme
    document.documentElement.setAttribute('data-theme', currentTheme);
    localStorage.setItem('theme', currentTheme);
    
    // Toggle theme click listener
    themeToggleBtn.addEventListener('click', () => {
        const targetTheme = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
        
        document.documentElement.setAttribute('data-theme', targetTheme);
        localStorage.setItem('theme', targetTheme);
        
        // Add subtle animation rotation effect on click
        themeToggleBtn.style.transform = 'rotate(360deg)';
        setTimeout(() => {
            themeToggleBtn.style.transform = '';
        }, 350);
    });

    // ==========================================================================
    // 2. Mobile Responsive Menu
    // ==========================================================================
    const mobileToggleBtn = document.getElementById('mobileToggle');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');
    
    if (mobileToggleBtn && navMenu) {
        mobileToggleBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            navMenu.classList.toggle('open');
            // Change SVG icon if open or closed
            const iconPath = mobileToggleBtn.querySelector('path');
            if (navMenu.classList.contains('open')) {
                iconPath.setAttribute('d', 'M6 18L18 6M6 6l12 12'); // X Close Icon
            } else {
                iconPath.setAttribute('d', 'M4 6h16M4 12h16m-7 6h7'); // Hamburger Menu Icon
            }
        });

        // Close drawer when clicking nav links
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('open');
                const iconPath = mobileToggleBtn.querySelector('path');
                iconPath.setAttribute('d', 'M4 6h16M4 12h16m-7 6h7');
            });
        });

        // Close drawer when clicking anywhere outside of the menu
        document.addEventListener('click', (e) => {
            if (!navMenu.contains(e.target) && !mobileToggleBtn.contains(e.target)) {
                if (navMenu.classList.contains('open')) {
                    navMenu.classList.remove('open');
                    const iconPath = mobileToggleBtn.querySelector('path');
                    iconPath.setAttribute('d', 'M4 6h16M4 12h16m-7 6h7');
                }
            }
        });
    }

    // ==========================================================================
    // 3. Navigation Link Highlighting on Scroll
    // ==========================================================================
    const sections = document.querySelectorAll('section');
    
    const sectionObserverOptions = {
        root: null,
        rootMargin: '-30% 0px -60% 0px', // Trigger highlights when section occupies middle screen
        threshold: 0
    };
    
    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const activeId = entry.target.getAttribute('id');
                
                navLinks.forEach(link => {
                    if (link.getAttribute('href') === `#${activeId}`) {
                        link.classList.add('active');
                    } else {
                        link.classList.remove('active');
                    }
                });
            }
        });
    }, sectionObserverOptions);
    
    sections.forEach(section => {
        sectionObserver.observe(section);
    });

    // ==========================================================================
    // 4. Form Validation & Simulation
    // ==========================================================================
    const contactForm = document.getElementById('contactForm');
    const formStatus = document.getElementById('formStatus');
    const statusText = formStatus.querySelector('.status-text');
    const statusIcon = formStatus.querySelector('.status-icon');
    
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Clear prior states
            let hasErrors = false;
            hideStatus();
            
            const nameInput = document.getElementById('name');
            const emailInput = document.getElementById('email');
            const messageInput = document.getElementById('message');
            
            // Validate Name
            if (!nameInput.value.trim()) {
                showError(nameInput);
                hasErrors = true;
            } else {
                clearError(nameInput);
            }
            
            // Validate Email
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailInput.value.trim() || !emailRegex.test(emailInput.value.trim())) {
                showError(emailInput);
                hasErrors = true;
            } else {
                clearError(emailInput);
            }
            
            // Validate Message
            if (!messageInput.value.trim()) {
                showError(messageInput);
                hasErrors = true;
            } else {
                clearError(messageInput);
            }
            
            if (hasErrors) {
                return;
            }
            
            // Success State - Show loading indicator
            const submitBtn = contactForm.querySelector('.btn-submit');
            const submitBtnText = submitBtn.querySelector('span');
            const originalBtnText = submitBtnText.textContent;
            
            submitBtn.disabled = true;
            submitBtnText.textContent = 'Sending Message...';
            
            // Mock backend delay
            setTimeout(() => {
                // Restore button
                submitBtn.disabled = false;
                submitBtnText.textContent = originalBtnText;
                
                // Show success status
                showSuccessStatus("Thank you! Your message has been sent successfully.");
                
                // Reset form inputs
                contactForm.reset();
            }, 1500);
        });
        
        // Dynamic input listeners to clear errors on change
        const inputs = contactForm.querySelectorAll('input, textarea');
        inputs.forEach(input => {
            input.addEventListener('input', () => {
                if (input.value.trim()) {
                    clearError(input);
                }
            });
        });
    }
    
    function showError(inputElement) {
        const parent = inputElement.parentElement;
        parent.classList.add('error');
    }
    
    function clearError(inputElement) {
        const parent = inputElement.parentElement;
        parent.classList.remove('error');
    }
    
    function showSuccessStatus(message) {
        formStatus.className = 'form-status show success';
        statusText.textContent = message;
        statusIcon.innerHTML = `
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" width="20" height="20">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
        `;
        formStatus.setAttribute('aria-hidden', 'false');
    }
    
    function hideStatus() {
        formStatus.className = 'form-status';
        formStatus.setAttribute('aria-hidden', 'true');
    }
});
