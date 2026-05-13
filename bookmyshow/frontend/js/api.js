/**
 * api.js - Central API communication layer
 * Same origin when UI is served by Spring Boot (/ui); override with window.__API_BASE__ if needed.
 */

const BASE_URL =
  (typeof window !== 'undefined' && window.__API_BASE__) ||
  (typeof window !== 'undefined' ? window.location.origin : '');

/**
 * Generic fetch wrapper that automatically attaches the JWT Authorization header.
 * @param {string} endpoint - API path e.g. '/api/movies'
 * @param {string} method   - HTTP method: GET, POST, PUT, DELETE, PATCH
 * @param {object|null} body - Request body (will be JSON-stringified)
 * @returns {Promise<any>}  - Parsed JSON response
 */
async function fetchAPI(endpoint, method = 'GET', body = null) {
  const token = localStorage.getItem('token');

  const headers = {
    'Content-Type': 'application/json',
  };

  // Attach Bearer token if present
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  const options = { method, headers };

  if (body && method !== 'GET') {
    options.body = JSON.stringify(body);
  }

  const response = await fetch(`${BASE_URL}${endpoint}`, options);

  // Handle 204 No Content (DELETE responses)
  if (response.status === 204) {
    return null;
  }

  // Parse JSON; throw descriptive error on non-OK status
  const data = await response.json().catch(() => null);

  if (!response.ok) {
    const message = (data && (data.message || data.error)) || `HTTP ${response.status}`;
    throw new Error(message);
  }

  return data;
}

// ─── AUTH ────────────────────────────────────────────────────────────────────

/**
 * Login with username + password.
 * Returns { token, username, role }
 */
async function loginUser(username, password) {
  return fetchAPI('/api/auth/login', 'POST', { username, password });
}

/**
 * Register a new user.
 * role should be 'USER' or 'ADMIN'
 */
async function registerUser(username, password, role = 'USER') {
  return fetchAPI('/api/auth/register', 'POST', { username, password, role });
}

// ─── MOVIES ──────────────────────────────────────────────────────────────────

/** Fetch all movies */
async function getMovies() {
  return fetchAPI('/api/movies');
}

/** Fetch a single movie by ID */
async function getMovieById(id) {
  return fetchAPI(`/api/movies/${id}`);
}

/** Create a new movie (admin) */
async function createMovie(movieData) {
  return fetchAPI('/api/movies', 'POST', movieData);
}

/** Update an existing movie (admin) */
async function updateMovie(id, movieData) {
  return fetchAPI(`/api/movies/${id}`, 'PUT', movieData);
}

/** Delete a movie (admin) */
async function deleteMovie(id) {
  return fetchAPI(`/api/movies/${id}`, 'DELETE');
}

// ─── THEATRES ─────────────────────────────────────────────────────────────────

/** Fetch all theatres */
async function getTheatres() {
  return fetchAPI('/api/theatres');
}

/** Fetch a single theatre by ID */
async function getTheatreById(id) {
  return fetchAPI(`/api/theatres/${id}`);
}

/** Create a new theatre (admin) */
async function createTheatre(theatreData) {
  return fetchAPI('/api/theatres', 'POST', theatreData);
}

/** Update an existing theatre (admin) */
async function updateTheatre(id, theatreData) {
  return fetchAPI(`/api/theatres/${id}`, 'PUT', theatreData);
}

/** Delete a theatre (admin) */
async function deleteTheatre(id) {
  return fetchAPI(`/api/theatres/${id}`, 'DELETE');
}

// ─── SHOWS ────────────────────────────────────────────────────────────────────

/** Fetch all shows */
async function getAllShows() {
  return fetchAPI('/api/shows');
}

/** Fetch shows for a specific movie */
async function getShowsByMovie(movieId) {
  return fetchAPI(`/api/shows/movie/${movieId}`);
}

/** Fetch shows for a specific theatre */
async function getShowsByTheatre(theatreId) {
  return fetchAPI(`/api/shows/theatre/${theatreId}`);
}

/** Fetch a single show by ID */
async function getShowById(id) {
  return fetchAPI(`/api/shows/${id}`);
}

/** Create a new show (admin) */
async function createShow(showData) {
  return fetchAPI('/api/shows', 'POST', showData);
}

/** Update an existing show (admin) */
async function updateShow(id, showData) {
  return fetchAPI(`/api/shows/${id}`, 'PUT', showData);
}

/** Delete a show (admin) */
async function deleteShow(id) {
  return fetchAPI(`/api/shows/${id}`, 'DELETE');
}

// ─── BOOKINGS ─────────────────────────────────────────────────────────────────

/** Fetch all bookings */
async function getBookings() {
  return fetchAPI('/api/bookings');
}

/** Fetch a single booking by ID */
async function getBookingById(id) {
  return fetchAPI(`/api/bookings/${id}`);
}

/**
 * Create a new booking.
 * @param {object} bookingData - { showId, userId, seatCount, bookingReference }
 */
async function createBooking(bookingData) {
  return fetchAPI('/api/bookings', 'POST', bookingData);
}

// ─── PAYMENTS ─────────────────────────────────────────────────────────────────

/**
 * Create a new payment record.
 * @param {object} paymentData - { bookingId, amount, status }
 */
async function createPayment(paymentData) {
  return fetchAPI('/api/payments', 'POST', paymentData);
}

/**
 * Update payment status via PATCH.
 * @param {number} id     - Payment ID
 * @param {string} status - e.g. 'SUCCESS', 'FAILED'
 */
async function updatePaymentStatus(id, status) {
  return fetchAPI(`/api/payments/${id}/status?status=${status}`, 'PATCH');
}

// ─── USERS ────────────────────────────────────────────────────────────────────

/** Fetch all users (admin) */
async function getUsers() {
  return fetchAPI('/api/users');
}

/** Delete a user (admin) */
async function deleteUser(id) {
  return fetchAPI(`/api/users/${id}`, 'DELETE');
}
