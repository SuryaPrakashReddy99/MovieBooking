/**
 * login.js - Handles the login form submission.
 * Calls the loginUser API, saves token + user, then redirects to home.
 */

document.addEventListener('DOMContentLoaded', () => {
  const form         = document.getElementById('login-form');
  const emailInput   = document.getElementById('username');
  const passwordInput = document.getElementById('password');
  const toggleBtn    = document.getElementById('toggle-password');
  const submitBtn    = document.getElementById('login-btn');

  // ── Password visibility toggle ──────────────────────────────────────────────
  if (toggleBtn && passwordInput) {
    toggleBtn.addEventListener('click', () => {
      const isText = passwordInput.type === 'text';
      passwordInput.type = isText ? 'password' : 'text';
      toggleBtn.textContent = isText ? '👁️' : '🙈';
    });
  }

  // ── Form submission ──────────────────────────────────────────────────────────
  if (form) {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();

      const username = emailInput.value.trim();
      const password = passwordInput.value.trim();

      // Basic validation
      if (!username || !password) {
        showToast('Please enter username and password.', 'warning');
        return;
      }

      // Disable button to prevent double-submit
      submitBtn.disabled = true;
      submitBtn.textContent = 'Logging in...';
      showSpinner();

      try {
        // Call the login API (defined in api.js)
        const response = await loginUser(username, password);

        // Persist token and user info
        saveToken(response.token);
        saveUser({ username: response.username, role: response.role });

        showToast(`Welcome back, ${response.username}!`, 'success');

        // Redirect to home after a short delay so the toast is visible
        setTimeout(() => {
          window.location.href = '../index.html';
        }, 800);

      } catch (err) {
        showToast(err.message || 'Login failed. Check your credentials.', 'error');
        submitBtn.disabled = false;
        submitBtn.textContent = 'Login';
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
