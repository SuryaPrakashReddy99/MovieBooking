/**
 * auth.js - Authentication helpers using localStorage
 * Handles token storage, user info, login state checks, and redirects.
 */

// ─── TOKEN ────────────────────────────────────────────────────────────────────

function saveToken(token)  { localStorage.setItem('token', token); }
function getToken()        { return localStorage.getItem('token'); }
function removeToken()     { localStorage.removeItem('token'); }

// ─── USER ─────────────────────────────────────────────────────────────────────

function saveUser(user) { localStorage.setItem('user', JSON.stringify(user)); }

function getUser() {
  const raw = localStorage.getItem('user');
  if (!raw) return null;
  try { return JSON.parse(raw); } catch { return null; }
}

function removeUser() { localStorage.removeItem('user'); }

// ─── STATE CHECKS ─────────────────────────────────────────────────────────────

function isLoggedIn() { return !!getToken(); }

function isAdmin() {
  const user = getUser();
  return user && (user.role === 'ADMIN' || user.role === 'ROLE_ADMIN');
}

// ─── PATH HELPER ──────────────────────────────────────────────────────────────

/**
 * Returns true if the current page is inside the pages/ subdirectory.
 * Works for both file:// and http:// URLs on Windows.
 */
function _inPages() {
  return window.location.pathname.replace(/\\/g, '/').includes('/pages/');
}

// ─── LOGOUT ───────────────────────────────────────────────────────────────────

function logout() {
  removeToken();
  removeUser();
  // Always redirect to login — works from both root and pages/
  window.location.href = _inPages() ? 'login.html' : 'pages/login.html';
}

// ─── REDIRECT GUARDS ──────────────────────────────────────────────────────────

/**
 * Redirect to login if the user is not logged in.
 */
function redirectIfNotLoggedIn() {
  if (!isLoggedIn()) {
    window.location.href = _inPages() ? 'login.html' : 'pages/login.html';
  }
}

/**
 * Redirect to home if the user is not an admin.
 */
function redirectIfNotAdmin() {
  redirectIfNotLoggedIn();
  if (!isAdmin()) {
    window.location.href = _inPages() ? '../index.html' : 'index.html';
  }
}
