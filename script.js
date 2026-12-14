/**
 * Toggles password input visibility between 'password' and 'text'
 */
function togglePassword(inputId, iconId) {
    const input = document.getElementById(inputId);
    const icon = document.getElementById(iconId);
    if (input.type === 'password') {
        input.type = 'text';
        icon.classList.remove('fa-eye');
        icon.classList.add('fa-eye-slash');
    } else {
        input.type = 'password';
        icon.classList.remove('fa-eye-slash');
        icon.classList.add('fa-eye');
    }
}

/**
 * Displays a styled inline feedback banner (replaces native alert())
 */
function showFeedback(type, title, message) {
    const box = document.getElementById('feedbackBox');
    const icon = document.getElementById('feedbackIcon');
    const titleEl = document.getElementById('feedbackTitle');
    const msgEl = document.getElementById('feedbackMessage');

    box.classList.remove(
        'hidden',
        'bg-rose-50', 'border-rose-200', 'text-rose-800',
        'bg-emerald-50', 'border-emerald-200', 'text-emerald-800'
    );
    icon.classList.remove(
        'fa-circle-exclamation', 'fa-circle-check',
        'text-rose-600', 'text-emerald-600'
    );

    if (type === 'error') {
        box.classList.add('bg-rose-50', 'border-rose-200', 'text-rose-800');
        icon.classList.add('fa-circle-exclamation', 'text-rose-600');
    } else {
        box.classList.add('bg-emerald-50', 'border-emerald-200', 'text-emerald-800');
        icon.classList.add('fa-circle-check', 'text-emerald-600');
    }

    titleEl.textContent = title;
    msgEl.textContent = message;
    box.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

function hideFeedback() {
    document.getElementById('feedbackBox').classList.add('hidden');
}

// Form Submission & Validation Handler
document.getElementById('registrationForm').addEventListener('submit', function (e) {
    e.preventDefault();

    const fullName = document.getElementById('fullName').value.trim();
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value;
    const confirmPassword = document.getElementById('confirmPassword').value;
    const gender = document.querySelector('input[name="gender"]:checked');
    const country = document.getElementById('country').value;
    const terms = document.getElementById('terms').checked;

    // Basic validation checks
    if (!fullName) {
        return showFeedback('error', 'Missing Full Name', 'Please enter your full name.');
    }
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        return showFeedback('error', 'Invalid Email', 'Please enter a valid email address.');
    }
    if (password.length < 8) {
        return showFeedback('error', 'Weak Password', 'Your password must be at least 8 characters long.');
    }
    if (password !== confirmPassword) {
        return showFeedback('error', 'Password Mismatch', 'Password and Confirm Password do not match.');
    }
    if (!gender) {
        return showFeedback('error', 'Select Gender', 'Please choose a gender option.');
    }
    if (!country) {
        return showFeedback('error', 'Select Country', 'Please select your country from the dropdown.');
    }
    if (!terms) {
        return showFeedback('error', 'Terms Required', 'You must accept the Terms & Conditions to register.');
    }

    // Success state
    showFeedback(
        'success',
        'Registration Successful!',
        `Welcome aboard, ${fullName}! A confirmation link has been sent to ${email}.`
    );
    this.reset();
});
