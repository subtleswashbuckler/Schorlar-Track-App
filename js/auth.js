// Access granted or wahala? Authentication logic dey here!
document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.getElementById('loginForm');
    const registerForm = document.getElementById('registerForm');
    const emailInput = document.getElementById('email');
    const rememberMeCheckbox = document.getElementById('rememberMe');

    // Make we check if we don see your face before (Pre-fill email)
    if (emailInput && localStorage.getItem('st_remembered_email')) {
        emailInput.value = localStorage.getItem('st_remembered_email');
        if (rememberMeCheckbox) rememberMeCheckbox.checked = true;
    }

    // Creating some demo people for testing, money for hand back for ground (Demo Users)
    if (!localStorage.getItem('st_users')) {
        const demoUsers = [
            { email: 'scholar@example.com', password: 'password123', name: 'Amba Solomon', role: 'scholar' },
            { email: 'admin@example.com', password: 'password123', name: 'Admin Sarah', role: 'admin' }
        ];
        localStorage.setItem('st_users', JSON.stringify(demoUsers));
    }

     // Hide and seek with password... now you see me, now you don't!
    const toggleButtons = document.querySelectorAll('.password-toggle');
    toggleButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const targetId = btn.getAttribute('data-target');
            const passwordInput = document.getElementById(targetId);
            const eyeIcon = btn.querySelector('.eye-icon');

            if (passwordInput.type === 'password') {
                passwordInput.type = 'text';
                eyeIcon.innerHTML = `
                    <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path>
                    <line x1="1" y1="1" x2="23" y2="23"></line>
                `;
            } else {
                passwordInput.type = 'password';
                eyeIcon.innerHTML = `
                    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                    <circle cx="12" cy="12" r="3"></circle>
                `;
            }
        });
    });

    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const email = document.getElementById('email').value;
            const password = document.getElementById('password').value;
            const remember = rememberMeCheckbox ? rememberMeCheckbox.checked : false;

            const users = JSON.parse(localStorage.getItem('st_users')) || [];
            const user = users.find(u => u.email === email && u.password === password);

            if (user) {
                if (remember) {
                    localStorage.setItem('st_remembered_email', email);
                } else {
                    localStorage.removeItem('st_remembered_email');
                }

                localStorage.setItem('scholarTrackUser', JSON.stringify(user));
                window.location.href = user.role === 'admin' ? 'admin.html' : 'dashboard.html';
            } else {
                alert("Invalid email or password!");
            }
        });
    }

    if (registerForm) {
        registerForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const password = document.getElementById('password').value;
            const confirmPassword = document.getElementById('confirm-password').value;

            if (password !== confirmPassword) {
                alert("Passwords do not match!");
                return;
            }

            const users = JSON.parse(localStorage.getItem('st_users')) || [];
            if (users.find(u => u.email === email)) {
                alert("User with this email already exists!");
                return;
            }

            const newUser = { name, email, password, role: 'scholar' };
            users.push(newUser);
            localStorage.setItem('st_users', JSON.stringify(users));

            alert("Account created successfully! Please login.");
            window.location.href = 'login.html';
        });
    }

    // Social login na placeholder for now, no go try am o!
    window.handleSocialLogin = (provider) => {
        alert(`${provider} login is disabled in offline mode. Please use email/password (scholar@example.com / password123).`);
    };
});
