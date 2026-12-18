const card = document.querySelector(".card_container");
const signupForm=document.getElementById('signupForm');
const loginForm = document.getElementById('loginForm');
const emailLog = document.getElementById('email_log');
const passwordLog = document.getElementById('password_log');
const loginBtn = document.querySelector(".switch_login");
const errorMsg = document.querySelector(".error_message");
const submitBtn = signupForm.querySelector('button[type="submit"]');
const loginSubmitBtn = loginForm.querySelector('button[type="submit"]');
const togglePassword = document.querySelector('.toggle_password');
const originalLoginText = loginSubmitBtn.textContent;
togglePassword.addEventListener('click',()=>{
    if(passwordLog.type === 'password'){
        passwordLog.type = 'text';

    }else{
        passwordLog.type = 'password';

    }
})
function setLoginLoading(isLoading) {
    if (isLoading) {
        loginSubmitBtn.disabled = true;
        loginSubmitBtn.textContent = 'Logging in...';
        loginSubmitBtn.classList.add('loading');
    } else {
        loginSubmitBtn.disabled = false;
        loginSubmitBtn.textContent = originalLoginText;
        loginSubmitBtn.classList.remove('loading');
    }
}
loginForm.addEventListener('submit', function(event) {
    event.preventDefault();

    if (loginSubmitBtn.disabled) return;

    let isValid = true;

    const newUserLogin = {
        email: emailLog.value.trim().toLowerCase(),
        password: passwordLog.value
    };

    if (!newUserLogin.email) {
        showError('email_log', 'Email is required');
        isValid = false;
    }

    if (!newUserLogin.password) {
        showError('password_log', 'Password is required');
        isValid = false;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (newUserLogin.email && !emailRegex.test(newUserLogin.email)) {
        showError('email_log', 'Please enter a valid email');
        isValid = false;
    }

    if (!isValid) {
        return;
    }
});
const originalBtnText = submitBtn.textContent;
function setLoading(isLoading) {
    if (isLoading) {
        submitBtn.disabled = true;
        submitBtn.textContent = 'Creating Account...';
        submitBtn.classList.add('loading');
    } else {
        submitBtn.disabled = false;
        submitBtn.textContent = originalBtnText;
        submitBtn.classList.remove('loading');
    }
}
function showError(inputId, message) {
    const input = document.getElementById(inputId);
    const errorMessage = input.parentElement.querySelector('.error_message');

    errorMessage.textContent = message;
    input.classList.add('error');
}

function clearError(inputId) {
    const input = document.getElementById(inputId);
    const errorMessage = input.parentElement.querySelector('.error_message');

    errorMessage.textContent = '';
    input.classList.remove('error');
}
const signupBtn = document.querySelector(".switch_signup");
loginBtn.addEventListener("click", () => {
    card.classList.add("flipped");
});
signupBtn.addEventListener("click",()=>{
    card.classList.remove('flipped');
});
signupForm.addEventListener('submit',function(event){
    event.preventDefault();
    if (submitBtn.disabled) {
    return;
}
    let isValid = true;
    const newUser={
        firstname: document.getElementById('name').value.trim().toLowerCase(),
        lastname: document.getElementById('lastname').value.trim().toLowerCase(),
        email: document.getElementById('email').value.trim().toLowerCase(),
        password: document.getElementById('password').value,
        confirmPassword: document.getElementById('confirmPassword').value
    }
if (!newUser.firstname) {
    showError('name', 'Name is required');
    isValid = false;
}

if (!newUser.lastname) {
    showError('lastname', 'Lastname is required');
    isValid = false;
}

if (!newUser.email) {
    showError('email', 'Email is required');
    isValid = false;
}

if (!newUser.password) {
    showError('password', 'Password is required');
    isValid = false;
}

if (!newUser.confirmPassword) {
    showError('confirmPassword', 'Please confirm your password');
    isValid = false;
}
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

if (newUser.email && !emailRegex.test(newUser.email)) {
    showError('email', 'Please enter a valid email');
    isValid = false;
}
if (newUser.firstname.length > 50) {
    showError('name', 'Name is too long');
    isValid = false;
}

if (newUser.lastname.length > 50) {
    showError('lastname', 'Lastname is too long');
    isValid = false;
}

if (newUser.email.length > 254) {
    showError('email', 'Email is too long');
    isValid = false;
}
if (
    newUser.password.length > 0 &&
    (newUser.password.length < 10 || newUser.password.length > 128)
) {
    showError('password', 'Password must be 12-128 characters');
    isValid = false;
}
if (
    newUser.confirmPassword &&
    newUser.password !== newUser.confirmPassword
) {
    showError('confirmPassword', 'Passwords do not match');
    isValid = false;
}

if (!isValid) {
    return;
}

})
const inputs = document.querySelectorAll('#signupForm .auth_input');

inputs.forEach(input => {
    input.addEventListener('input', () => {
        clearError(input.id);
    });
});
const loginInputs = document.querySelectorAll('#loginForm .auth_input');

loginInputs.forEach(input => {
    input.addEventListener('input', () => {
        clearError(input.id);
    });
});
