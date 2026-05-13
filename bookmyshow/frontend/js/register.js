/**
 * register.js - Handles the registration form submission.
 * Validates inputs, calls registerUser API, then redirects to login.
 */

document.addEventListener('DOMContentLoaded', () => {
  const form            = document.getElementById('register-form');
  const usernameInput   = document.getElementById('username');
  const passwordInput   = document.getElementById('password');
  const confirmInput    = document.getElementById('confirm-password');
  const roleSelect      = document.getElementById('role');
  const togglePass      = document.getElementById('toggle-password');
  const toggleConfirm   = document.getElementById('toggle-confirm');
  const submitBtn       = document.getElementById('register-btn');

  // ── Password visibility toggles ─────────────────────────────────────────────
  if (togglePass && passwordInput) {
    togglePass.addEventListener('click', () => {
      const isText = passwordInput.type === 'text';
      passwordInput.type = isText ? 'password' : 'text';
      togglePass.textContent = isText ? '👁️' : '🙈';
    });
  }

  if (toggleConfirm && confirmInput) {
    toggleConfirm.addEventListener('click', () => {
      const isText = confirmInput.type === 'text';
      confirmInput.type = isText ? 'password' : 'text';
      toggleConfirm.textContent = isText ? '👁️' : '🙈';
    });
  }

  // ── Live password match indicator ────────────────────────────────────────────
  if (confirmInput) {
    confirmInput.addEventListener('input', () => {
      const matchMsg = document.getElementById('password-match');
      if (!matchMsg) return;
      if (confirmInput.value === '') {
        matchMsg.textContent = '';
      } else if (confirmInput.value === passwordInput.value) {
        matchMsg.textContent = '✅ Passwords match';
        matchMsg.style.color = '#4caf50';
      } else {
        matchMsg.textContent = '❌ Passwords do not match';
        matchMsg.style.color = '#e50914';
      }
    });
  }

  // ── Form submission ──────────────────────────────────────────────────────────
  if (form) {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();

      const username = usernameInput.value.trim();
      const password = passwordInput.value.trim();
      const confirm  = confirmInput.value.trim();
      const role     = roleSelect ? roleSelect.value : 'USER';

      // Validation
      if (!username || !password || !confirm) {
        showToast('All fields are required.', 'warning');
        return;
      }

      if (username.length < 3) {
        showToast('Username must be at least 3 characters.', 'warning');
        return;
      }

      if (password.length < 6) {
        showToast('Password must be at least 6 characters.', 'warning');
        return;
      }

      if (password !== confirm) {
        showToast('Passwords do not match.', 'error');
        return;
      }

      submitBtn.disabled = true;
      submitBtn.textContent = 'Registering...';
      showSpinner();

      try {
        // Call the register API (defined in api.js)
        await registerUser(username, password, role);

        showToast('Registration successful! Redirecting to login...', 'success');

        setTimeout(() => {
          window.location.href = 'login.html';
        }, 1200);

      } catch (err) {
        showToast(err.message || 'Registration failed. Try a different username.', 'error');
        submitBtn.disabled = false;
        submitBtn.textContent = 'Register';
      } finally {
        hideSpinner();
      }
    });
  }

  // ── If already logged in, redirect home ─────────────────────────────────────
  if (isLoggedIn()) {
    window.location.href = '../index.html';
  }
});
