// DOM Elements
const loginForm = document.getElementById('login-form');
const registerForm = document.getElementById('register-form');
const logoutBtn = document.getElementById('logout-btn');
const PASSWORD_REQUIREMENTS = {
    minLength: 8,
    requireUppercase: true,
    requireLowercase: true,
    requireNumber: true,
    requireSpecialChar: true
};

// Sample user data (in a real app, this would be in a database)
const users = [
    {
        id: 1,
        name: 'Dilara',
        email: 'dertlidilara@gmail.com',
        password: '12345'
    }
];

// Check if user is logged in
function checkAuth() {
    const token = localStorage.getItem('authToken');
    if (token && window.location.pathname.includes('login.html')) {
        window.location.href = 'index.html';
    } else if (!token && !window.location.pathname.includes('login.html') && !window.location.pathname.includes('register.html')) {
        window.location.href = 'login.html';
    }
}

// Login function
function login(email, password) {
    const user = users.find(u => u.email === email && u.password === password);
    if (user) {
        localStorage.setItem('authToken', 'sample-token');
        localStorage.setItem('currentUser', JSON.stringify(user));
        window.location.href = 'index.html';
    } else {
        alert('Invalid email or password');
    }
}

// Register function
function register(name, email, password) {
    const userExists = users.some(u => u.email === email);
    if (userExists) {
        alert('User already exists with this email');
        return;
    }

    const newUser = {
        id: users.length + 1,
        name,
        email,
        password
    };

    users.push(newUser);
    alert('Registration successful! Please login.');
    window.location.href = 'login.html';
}
// Logout function
function logout() {
    localStorage.removeItem('authToken');
    localStorage.removeItem('currentUser');
    window.location.href = 'login.html';
}
function checkPasswordStrength(password) {
    let strength = 0;

    if (password.length >= PASSWORD_REQUIREMENTS.minLength) strength++;
    if (PASSWORD_REQUIREMENTS.requireUppercase && /[A-Z]/.test(password)) strength++;
    if (PASSWORD_REQUIREMENTS.requireLowercase && /[a-z]/.test(password)) strength++;
    if (PASSWORD_REQUIREMENTS.requireNumber && /\d/.test(password)) strength++;
    if (PASSWORD_REQUIREMENTS.requireSpecialChar && /[!@#$%^&*(),.?":{}|<>]/.test(password)) strength++;

    return strength;
}

function getPasswordFeedback(password) {
    const strength = checkPasswordStrength(password);
    const feedback = [];

    if (password.length < PASSWORD_REQUIREMENTS.minLength) {
        feedback.push(`En az ${PASSWORD_REQUIREMENTS.minLength} karakter olmalı`);
    }
    if (PASSWORD_REQUIREMENTS.requireUppercase && !/[A-Z]/.test(password)) {
        feedback.push('En az bir büyük harf içermeli');
    }
    if (PASSWORD_REQUIREMENTS.requireLowercase && !/[a-z]/.test(password)) {
        feedback.push('En az bir küçük harf içermeli');
    }
    if (PASSWORD_REQUIREMENTS.requireNumber && !/\d/.test(password)) {
        feedback.push('En az bir rakam içermeli');
    }
    if (PASSWORD_REQUIREMENTS.requireSpecialChar && !/[!@#$%^&*(),.?":{}|<>]/.test(password)) {
        feedback.push('En az bir özel karakter içermeli (!@#$%^&* gibi)');
    }

    return {
        strength: (strength / 5) * 100,
        messages: feedback
    };
}

// Event Listeners
if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = document.getElementById('login-email').value;
        const password = document.getElementById('login-password').value;
        login(email, password);
    });
}

if (registerForm) {
    const passwordInput = document.getElementById('register-password');
    const passwordFeedback = document.createElement('div');
    passwordFeedback.className = 'password-feedback';
    passwordInput.parentNode.appendChild(passwordFeedback);

    passwordInput.addEventListener('input', (e) => {
        const password = e.target.value;
        const feedback = getPasswordFeedback(password);

        passwordInput.style.borderColor = feedback.messages.length > 0 ? 'var(--danger)' : 'var(--success)';

        if (password.length > 0) {
            passwordFeedback.innerHTML = feedback.messages.length > 0
                ? feedback.messages.join('<br>')
                : 'Şifre gücü: ' +
                  ['Zayıf', 'Orta', 'İyi', 'Güçlü', 'Çok Güçlü'][Math.floor(feedback.strength / 20)];
            passwordFeedback.style.color = feedback.messages.length > 0
                ? 'var(--danger)'
                : feedback.strength < 40
                    ? 'var(--danger)'
                    : feedback.strength < 70
                        ? 'var(--warning)'
                        : 'var(--success)';
        } else {
            passwordFeedback.innerHTML = '';
        }
    });

    registerForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('register-name').value;
        const email = document.getElementById('register-email').value;
        const password = document.getElementById('register-password').value;
        const confirmPassword = document.getElementById('register-confirm').value;

        const feedback = getPasswordFeedback(password);
        if (feedback.messages.length > 0) {
            alert('Lütfen şifre gereksinimlerini karşılayın:\n' + feedback.messages.join('\n'));
            return;
        }
        if (password !== confirmPassword) {
            alert('Passwords do not match');
            return;
        }

        register(name, email, password);
    });
}

if (logoutBtn) {
    logoutBtn.addEventListener('click', logout);
}

// Check authentication on page load
checkAuth();