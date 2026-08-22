document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.getElementById('loginForm');
    const emailInput = document.getElementById('email');
    const passwordInput = document.getElementById('password');
    const togglePasswordBtn = document.getElementById('togglePassword');
    const submitBtn = document.getElementById('submitBtn');
    const submitBtnText = submitBtn.querySelector('span');
    const toastStatus = document.getElementById('toastStatus');
    const toastText = toastStatus.querySelector('.toast-text');
    const toastIcon = toastStatus.querySelector('.toast-icon');

    // ==========================================================================
    // 1. Password Visibility Toggle
    // ==========================================================================
    if (togglePasswordBtn && passwordInput) {
        const eyeShowIcon = togglePasswordBtn.querySelector('.eye-icon.show');
        const eyeHideIcon = togglePasswordBtn.querySelector('.eye-icon.hide');

        togglePasswordBtn.addEventListener('click', () => {
            // Toggle input type
            const isPassword = passwordInput.getAttribute('type') === 'password';
            passwordInput.setAttribute('type', isPassword ? 'text' : 'password');
            
            // Toggle icons
            if (isPassword) {
                eyeShowIcon.style.display = 'none';
                eyeHideIcon.style.display = 'block';
                togglePasswordBtn.setAttribute('aria-label', 'Hide password');
            } else {
                eyeShowIcon.style.display = 'block';
                eyeHideIcon.style.display = 'none';
                togglePasswordBtn.setAttribute('aria-label', 'Show password');
            }
        });
    }

    // ==========================================================================
    // 2. Client-side Form Validation & Submission
    // ==========================================================================
    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            let isValid = true;
            hideToast();
            
            // Validate Email
            const emailValue = emailInput.value.trim();
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            
            if (!emailValue) {
                showError(emailInput, "Email address is required");
                isValid = false;
            } else if (!emailRegex.test(emailValue)) {
                showError(emailInput, "Please enter a valid email address");
                isValid = false;
            } else {
                clearError(emailInput);
            }
            
            // Validate Password
            const passwordValue = passwordInput.value.trim();
            if (!passwordValue) {
                showError(passwordInput, "Password is required");
                isValid = false;
            } else if (passwordValue.length < 6) {
                showError(passwordInput, "Password must be at least 6 characters");
                isValid = false;
            } else {
                clearError(passwordInput);
            }
            
            if (!isValid) return;
            
            // Form is valid - Simulate loading and API request
            setLoadingState(true);
            
            setTimeout(() => {
                setLoadingState(false);
                
                // Show success toast
                showToast("Successfully logged in! Redirecting...", "success");
                
                // Reset form
                loginForm.reset();
                
                // Reset password input type to password just in case it was toggled to text
                passwordInput.setAttribute('type', 'password');
                if (togglePasswordBtn) {
                    togglePasswordBtn.querySelector('.eye-icon.show').style.display = 'block';
                    togglePasswordBtn.querySelector('.eye-icon.hide').style.display = 'none';
                    togglePasswordBtn.setAttribute('aria-label', 'Show password');
                }
            }, 1800);
        });
        
        // Remove error classes dynamically on input
        const inputs = [emailInput, passwordInput];
        inputs.forEach(input => {
            input.addEventListener('input', () => {
                clearError(input);
            });
        });
    }

    // Helper functions
    function showError(inputElement, errorMessage) {
        const group = inputElement.closest('.form-group');
        const errorSpan = group.querySelector('.error-msg');
        
        group.classList.add('error');
        if (errorSpan) {
            errorSpan.textContent = errorMessage;
        }
    }
    
    function clearError(inputElement) {
        const group = inputElement.closest('.form-group');
        group.classList.remove('error');
    }
    
    function setLoadingState(isLoading) {
        if (isLoading) {
            submitBtn.disabled = true;
            submitBtnText.textContent = 'Logging in...';
        } else {
            submitBtn.disabled = false;
            submitBtnText.textContent = 'Log In';
        }
    }
    
    function showToast(message, type = "success") {
        toastStatus.className = `toast-status show ${type}`;
        toastText.textContent = message;
        
        if (type === "success") {
            toastIcon.innerHTML = `
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" width="20" height="20">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
            `;
        } else {
            toastIcon.innerHTML = `
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" width="20" height="20">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
            `;
        }
        
        toastStatus.setAttribute('aria-hidden', 'false');
        
        // Auto-dismiss after 4 seconds
        setTimeout(() => {
            hideToast();
        }, 4000);
    }
    
    function hideToast() {
        toastStatus.classList.remove('show');
        toastStatus.setAttribute('aria-hidden', 'true');
    }
});
