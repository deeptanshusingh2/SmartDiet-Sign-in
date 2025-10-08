document.addEventListener('DOMContentLoaded', function() {
    // Elements
    const authContainer = document.getElementById('auth-container');
    const doctorDashboard = document.getElementById('doctor-dashboard');
    const patientDashboard = document.getElementById('patient-dashboard');
    const userDashboard = document.getElementById('user-dashboard');
    
    const roleCards = document.querySelectorAll('.role-card');
    const authToggleOptions = document.querySelectorAll('.toggle-option');
    const authLinks = document.querySelectorAll('.auth-link');
    const formPages = document.querySelectorAll('.form-page');
    
    // Demo credentials (in a real app, this would be handled by a backend)
    const demoCredentials = {
        doctor: { email: 'doctor@medicare.com', password: 'doctor123' },
        patient: { email: 'patient@medicare.com', password: 'patient123' },
        user: { email: 'user@medicare.com', password: 'user123' }
    };
    
    // Current selected role and action (login/signup)
    let currentRole = 'doctor';
    let currentAction = 'login';
    
    // Role selection
    roleCards.forEach(card => {
        card.addEventListener('click', function() {
            // Update active role card
            roleCards.forEach(c => c.classList.remove('active'));
            this.classList.add('active');
            
            // Get selected role
            currentRole = this.dataset.role;
            
            // Show corresponding form
            updateFormDisplay();
        });
    });
    
    // Toggle between Login and Sign Up
    authToggleOptions.forEach(option => {
        option.addEventListener('click', function() {
            // Update active toggle option
            authToggleOptions.forEach(o => o.classList.remove('active'));
            this.classList.add('active');
            
            // Get selected action
            currentAction = this.dataset.action;
            
            // Show corresponding form
            updateFormDisplay();
        });
    });
    
    // Auth links (e.g., "Don't have an account?")
    authLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            currentAction = this.dataset.action;
            
            // Update toggle buttons
            authToggleOptions.forEach(o => {
                if (o.dataset.action === currentAction) {
                    o.classList.add('active');
                } else {
                    o.classList.remove('active');
                }
            });
            
            // Show corresponding form
            updateFormDisplay();
        });
    });
    
    // Update form display based on current role and action
    function updateFormDisplay() {
        formPages.forEach(page => {
            if (page.id === `${currentRole}-${currentAction}`) {
                page.classList.add('active');
            } else {
                page.classList.remove('active');
            }
        });
    }
    
    // Password visibility toggle
    const passwordToggles = document.querySelectorAll('.password-toggle');
    
    passwordToggles.forEach(toggle => {
        toggle.addEventListener('click', function() {
            const inputId = this.id.replace('-toggle', '');
            const passwordInput = document.getElementById(inputId);
            
            if (passwordInput.type === 'password') {
                passwordInput.type = 'text';
                this.classList.remove('fa-eye');
                this.classList.add('fa-eye-slash');
            } else {
                passwordInput.type = 'password';
                this.classList.remove('fa-eye-slash');
                this.classList.add('fa-eye');
            }
        });
    });
    
    // Form validation and submission
    const loginForms = {
        doctor: document.getElementById('doctor-login-form'),
        patient: document.getElementById('patient-login-form'),
        user: document.getElementById('user-login-form')
    };
    
    const signupForms = {
        doctor: document.getElementById('doctor-signup-form'),
        patient: document.getElementById('patient-signup-form'),
        user: document.getElementById('user-signup-form')
    };
    
    // Handle login form submissions
    Object.keys(loginForms).forEach(role => {
        loginForms[role].addEventListener('submit', function(e) {
            e.preventDefault();
            
            const emailInput = document.getElementById(`${role}-login-email`);
            const passwordInput = document.getElementById(`${role}-login-password`);
            
            const email = emailInput.value;
            const password = passwordInput.value;
            
            // Simple validation
            if (!email || !password) {
                alert('Please fill in all fields');
                return;
            }
            
            // Check credentials (demo purposes)
            if (email === demoCredentials[role].email && password === demoCredentials[role].password) {
                // Successful login - show dashboard
                authContainer.style.display = 'none';
                
                if (role === 'doctor') {
                    doctorDashboard.style.display = 'block';
                } else if (role === 'patient') {
                    patientDashboard.style.display = 'block';
                } else {
                    userDashboard.style.display = 'block';
                }
            } else {
                alert('Invalid credentials. Use:\nEmail: ' + demoCredentials[role].email + '\nPassword: ' + demoCredentials[role].password);
            }
        });
    });
    
    // Handle signup form submissions
    Object.keys(signupForms).forEach(role => {
        signupForms[role].addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(this);
            const name = document.getElementById(`${role}-signup-name`).value;
            const email = document.getElementById(`${role}-signup-email`).value;
            const password = document.getElementById(`${role}-signup-password`).value;
            const confirmPassword = document.getElementById(`${role}-signup-confirm`).value;
            
            // Simple validation
            if (!name || !email || !password || !confirmPassword) {
                alert('Please fill in all required fields');
                return;
            }
            
            if (password !== confirmPassword) {
                alert('Passwords do not match');
                return;
            }
            
            // In a real app, this would send data to a backend
            // For demo purposes, we'll just show a success message and switch to login
            alert(`Account created successfully for ${name}! You can now log in with your credentials.`);
            
            // Reset form and switch to login
            this.reset();
            currentAction = 'login';
            
            // Update toggle buttons
            authToggleOptions.forEach(o => {
                if (o.dataset.action === currentAction) {
                    o.classList.add('active');
                } else {
                    o.classList.remove('active');
                }
            });
            
            // Show login form
            updateFormDisplay();
        });
    });
    
    // Logout functionality
    const logoutButtons = {
        doctor: document.getElementById('doctor-logout'),
        patient: document.getElementById('patient-logout'),
        user: document.getElementById('user-logout')
    };
    
    Object.keys(logoutButtons).forEach(role => {
        logoutButtons[role].addEventListener('click', function() {
            // Hide all dashboards
            doctorDashboard.style.display = 'none';
            patientDashboard.style.display = 'none';
            userDashboard.style.display = 'none';
            
            // Show auth container
            authContainer.style.display = 'flex';
            
            // Reset forms
            loginForms[role].reset();
            signupForms[role].reset();
        });
    });
    
    // Demo auto-fill for easier testing
    function demoAutoFill() {
        // Login forms
        document.getElementById('doctor-login-email').value = demoCredentials.doctor.email;
        document.getElementById('doctor-login-password').value = demoCredentials.doctor.password;
        
        document.getElementById('patient-login-email').value = demoCredentials.patient.email;
        document.getElementById('patient-login-password').value = demoCredentials.patient.password;
        
        document.getElementById('user-login-email').value = demoCredentials.user.email;
        document.getElementById('user-login-password').value = demoCredentials.user.password;
        
        // Signup forms (sample data)
        document.getElementById('doctor-signup-name').value = 'Dr. Sarah Johnson';
        document.getElementById('doctor-signup-email').value = 'sarah.johnson@example.com';
        document.getElementById('doctor-signup-medical-id').value = 'MED-12345';
        document.getElementById('doctor-signup-specialization').value = 'cardiology';
        document.getElementById('doctor-signup-password').value = 'Doctor123!';
        document.getElementById('doctor-signup-confirm').value = 'Doctor123!';
        
        document.getElementById('patient-signup-name').value = 'Michael Brown';
        document.getElementById('patient-signup-email').value = 'michael.brown@example.com';
        document.getElementById('patient-signup-dob').value = '1985-06-15';
        document.getElementById('patient-signup-phone').value = '+1 (555) 123-4567';
        document.getElementById('patient-signup-password').value = 'Patient123!';
        document.getElementById('patient-signup-confirm').value = 'Patient123!';
        
        document.getElementById('user-signup-name').value = 'Jennifer Smith';
        document.getElementById('user-signup-email').value = 'jennifer.smith@example.com';
        document.getElementById('user-signup-age').value = '32';
        document.getElementById('user-signup-gender').value = 'female';
        document.getElementById('user-signup-password').value = 'User123!';
        document.getElementById('user-signup-confirm').value = 'User123!';
    }
    
    // Uncomment the line below to enable auto-fill for demo purposes
    // demoAutoFill();
});