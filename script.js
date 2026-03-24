document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("login-form");
  const emailInput = document.getElementById("email");
  const passwordInput = document.getElementById("password");
  const emailError = document.getElementById("email-error");
  const passwordError = document.getElementById("password-error");
  const toggleBtn = document.querySelector(".toggle-password");
  const eyeIcon = document.querySelector(".eye-icon");
  const eyeOffIcon = document.querySelector(".eye-off-icon");
  const loginBtn = document.getElementById("login-btn");
  const btnText = document.querySelector(".btn-text");
  const btnSpinner = document.querySelector(".btn-spinner");

  function validateEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  function clearError(input, errorEl) {
    input.classList.remove("invalid");
    errorEl.textContent = "";
  }

  function showError(input, errorEl, message) {
    input.classList.add("invalid");
    errorEl.textContent = message;
  }

  emailInput.addEventListener("input", () => {
    clearError(emailInput, emailError);
  });

  passwordInput.addEventListener("input", () => {
    clearError(passwordInput, passwordError);
  });

  toggleBtn.addEventListener("click", () => {
    const isPassword = passwordInput.type === "password";
    passwordInput.type = isPassword ? "text" : "password";
    eyeIcon.style.display = isPassword ? "none" : "block";
    eyeOffIcon.style.display = isPassword ? "block" : "none";
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    let valid = true;
    const email = emailInput.value.trim();
    const password = passwordInput.value;

    if (!email) {
      showError(emailInput, emailError, "Email is required.");
      valid = false;
    } else if (!validateEmail(email)) {
      showError(emailInput, emailError, "Please enter a valid email address.");
      valid = false;
    }

    if (!password) {
      showError(passwordInput, passwordError, "Password is required.");
      valid = false;
    } else if (password.length < 6) {
      showError(
        passwordInput,
        passwordError,
        "Password must be at least 6 characters."
      );
      valid = false;
    }

    if (!valid) return;

    // Show loading state
    loginBtn.disabled = true;
    btnText.textContent = "Signing in...";
    btnSpinner.style.display = "inline-block";

    // Simulate login request
    setTimeout(() => {
      loginBtn.disabled = false;
      btnText.textContent = "Sign in";
      btnSpinner.style.display = "none";
      alert("Login submitted for: " + email);
    }, 1500);
  });
});
