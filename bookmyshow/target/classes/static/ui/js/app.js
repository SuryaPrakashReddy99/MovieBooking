/**
 * app.js - Shared application utilities
 * Included on every page. Handles navbar rendering, toasts, spinner, and helpers.
 */

// ─── PATH DETECTION ───────────────────────────────────────────────────────────

/**
 * Detect if the current page is inside the /pages/ subdirectory.
 * Works for both file:// and http:// URLs on Windows and Linux.
 */
function isInPagesDir() {
  const path = window.location.pathname.replace(/\\/g, '/');
  return path.includes('/pages/');
}

// ─── NAVBAR ───────────────────────────────────────────────────────────────────

function initNavbar() {
  const inPages   = isInPagesDir();
  const rootPath  = inPages ? '../' : './';
  const pagesPath = inPages ? './'  : 'pages/';

  const user      = (typeof getUser  === 'function') ? getUser()    : null;
  const loggedIn  = (typeof isLoggedIn === 'function') ? isLoggedIn() : false;
  const adminUser = (typeof isAdmin  === 'function') ? isAdmin()    : false;

  const authLinks = loggedIn
    ? `<span class="nav-username">👤 ${user ? user.username : ''}</span>
       ${adminUser ? `<a href="${rootPath}pages/admin.html" class="nav-link">Admin</a>` : ''}
       <a href="#" class="nav-link nav-logout" onclick="logout(); return false;">Logout</a>`
    : `<a href="${pagesPath}login.html"    class="nav-link">Login</a>
       <a href="${pagesPath}register.html" class="nav-link nav-register">Register</a>`;

  const navHTML = `
    <nav class="navbar">
      <div class="nav-container">
        <a href="${rootPath}index.html" class="nav-logo">🎬 BookMyShow</a>
        <button class="hamburger" id="hamburger" aria-label="Toggle menu">
          <span></span><span></span><span></span>
        </button>
        <ul class="nav-links" id="nav-links">
          <li><a href="${rootPath}index.html"          class="nav-link">Home</a></li>
          <li><a href="${pagesPath}movies.html"         class="nav-link">Movies</a></li>
          <li><a href="${pagesPath}theatres.html"       class="nav-link">Theatres</a></li>
          <li class="nav-auth">${authLinks}</li>
        </ul>
      </div>
    </nav>`;

  const container = document.getElementById('navbar-container');
  if (container) {
    container.innerHTML = navHTML;
  } else {
    document.body.insertAdjacentHTML('afterbegin', navHTML);
  }

  // Hamburger toggle for mobile
  const hamburger = document.getElementById('hamburger');
  const navLinks  = document.getElementById('nav-links');
  if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
      navLinks.classList.toggle('open');
      hamburger.classList.toggle('active');
    });
  }
}

// ─── TOAST NOTIFICATIONS ──────────────────────────────────────────────────────

/**
 * Show a toast notification.
 * @param {string} message  - Text to display
 * @param {string} type     - 'success' | 'error' | 'info' | 'warning'
 * @param {number} duration - Auto-dismiss after ms (default 3500)
 */
function showToast(message, type = 'info', duration = 3500) {
  let container = document.getElementById('toast-container');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toast-container';
    document.body.appendChild(container);
  }

  const icons = { success: '✅', error: '❌', info: 'ℹ️', warning: '⚠️' };

  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  toast.innerHTML = `
    <span class="toast-icon">${icons[type] || 'ℹ️'}</span>
    <span class="toast-msg">${message}</span>
    <button class="toast-close" onclick="this.parentElement.remove()">×</button>`;

  container.appendChild(toast);
  requestAnimationFrame(() => toast.classList.add('show'));

  setTimeout(() => {
    toast.classList.remove('show');
    toast.addEventListener('transitionend', () => toast.remove(), { once: true });
  }, duration);
}

// ─── LOADING SPINNER ──────────────────────────────────────────────────────────

function showSpinner() {
  let overlay = document.getElementById('spinner-overlay');
  if (!overlay) {
    overlay = document.createElement('div');
    overlay.id = 'spinner-overlay';
    overlay.innerHTML = `<div class="spinner"></div>`;
    document.body.appendChild(overlay);
  }
  overlay.style.display = 'flex';
}

function hideSpinner() {
  const overlay = document.getElementById('spinner-overlay');
  if (overlay) overlay.style.display = 'none';
}

// ─── HELPERS ──────────────────────────────────────────────────────────────────

/**
 * Format an ISO datetime string into a readable format.
 */
function formatDate(dateStr) {
  if (!dateStr) return 'N/A';
  try {
    const d = new Date(dateStr);
    return d.toLocaleString('en-IN', {
      weekday: 'short', day: '2-digit', month: 'short', year: 'numeric',
      hour: '2-digit', minute: '2-digit', hour12: true,
    });
  } catch {
    return dateStr;
  }
}

/**
 * Generate a random booking reference like "BMS-A3F9K2"
 */
function generateBookingRef() {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  let ref = 'BMS-';
  for (let i = 0; i < 6; i++) {
    ref += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return ref;
}

/**
 * Get URL query parameter by name.
 */
function getQueryParam(name) {
  return new URLSearchParams(window.location.search).get(name);
}

/**
 * Generate a colored placeholder for movie posters.
 */
function getPosterPlaceholder(title, width = '100%', height = '300px') {
  const colors = ['#1a1a4e','#2d1b69','#0d3b66','#1b4332','#3d0000','#1a0533','#0a3d62','#2c003e'];
  const idx     = (title || '').charCodeAt(0) % colors.length;
  const initials = (title || 'M').substring(0, 2).toUpperCase();
  return `<div class="poster-placeholder" style="background:${colors[idx]};width:${width};height:${height};">
            <span>${initials}</span>
          </div>`;
}

// ─── INIT ─────────────────────────────────────────────────────────────────────

document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
});
