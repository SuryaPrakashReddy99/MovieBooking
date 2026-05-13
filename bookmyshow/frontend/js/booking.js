/**
 * booking.js - Interactive seat selection and booking summary.
 * Reads showId from URL, renders a 5×10 seat map, and saves selection to sessionStorage.
 */

const ROWS        = ['A', 'B', 'C', 'D', 'E'];
const COLS        = 10;
const PRICE_PER_SEAT = 200; // ₹200 per seat

let selectedSeats = [];
let bookedSeats   = [];  // Pre-booked seats (demo: random 10)
let showDetails   = null;

document.addEventListener('DOMContentLoaded', async () => {
  const showId = getQueryParam('showId');

  if (!showId) {
    showToast('No show selected. Redirecting...', 'error');
    setTimeout(() => window.location.href = '../index.html', 1500);
    return;
  }

  await loadShowDetails(showId);
  generateBookedSeats();
  renderSeatMap();
  updateSummary();
  setupProceedButton(showId);
});

// ─── SHOW DETAILS ─────────────────────────────────────────────────────────────

async function loadShowDetails(showId) {
  showSpinner();
  try {
    showDetails = await getShowById(showId);
    renderShowInfo(showDetails);
  } catch (err) {
    showToast('Could not load show details: ' + err.message, 'error');
    // Use placeholder data so the page still works
    showDetails = { id: showId, movie: { title: 'Movie' }, theatre: { name: 'Theatre' }, startTime: new Date().toISOString() };
    renderShowInfo(showDetails);
  } finally {
    hideSpinner();
  }
}

function renderShowInfo(show) {
  const el = document.getElementById('show-info');
  if (!el) return;

  const movieTitle   = show.movie   ? show.movie.title   : 'N/A';
  const theatreName  = show.theatre ? show.theatre.name  : 'N/A';
  const theatreAddr  = show.theatre ? (show.theatre.address || '') : '';
  const startTime    = formatDate(show.startTime);
  const availSeats   = show.availableSeats !== undefined ? show.availableSeats : 50;

  el.innerHTML = `
    <div class="show-detail-card">
      <h2 class="show-movie-title">🎬 ${movieTitle}</h2>
      <div class="show-meta-grid">
        <div class="show-meta-item"><span class="label">🏛️ Theatre</span><span>${theatreName}</span></div>
        <div class="show-meta-item"><span class="label">📍 Address</span><span>${theatreAddr || 'N/A'}</span></div>
        <div class="show-meta-item"><span class="label">🕐 Show Time</span><span>${startTime}</span></div>
        <div class="show-meta-item"><span class="label">💺 Available</span><span>${availSeats} seats</span></div>
      </div>
    </div>`;
}

// ─── SEAT MAP ─────────────────────────────────────────────────────────────────

/** Randomly mark 10 seats as already booked (demo) */
function generateBookedSeats() {
  const allSeats = [];
  ROWS.forEach(row => {
    for (let col = 1; col <= COLS; col++) {
      allSeats.push(`${row}${col}`);
    }
  });

  // Shuffle and pick 10
  for (let i = allSeats.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [allSeats[i], allSeats[j]] = [allSeats[j], allSeats[i]];
  }
  bookedSeats = allSeats.slice(0, 10);
}

/** Render the full seat map grid */
function renderSeatMap() {
  const container = document.getElementById('seat-map');
  if (!container) return;

  let html = `
    <div class="screen-indicator">
      <div class="screen-bar"></div>
      <p class="screen-label">SCREEN THIS WAY</p>
    </div>
    <div class="seat-legend">
      <span class="legend-item"><span class="seat-demo available"></span> Available</span>
      <span class="legend-item"><span class="seat-demo selected"></span> Selected</span>
      <span class="legend-item"><span class="seat-demo booked"></span> Booked</span>
    </div>
    <div class="seats-grid">`;

  ROWS.forEach(row => {
    html += `<div class="seat-row">
               <span class="row-label">${row}</span>`;

    for (let col = 1; col <= COLS; col++) {
      const seatId = `${row}${col}`;
      const isBooked   = bookedSeats.includes(seatId);
      const isSelected = selectedSeats.includes(seatId);
      const stateClass = isBooked ? 'booked' : (isSelected ? 'selected' : 'available');
      const disabled   = isBooked ? 'disabled' : '';

      html += `<button class="seat ${stateClass}"
                        id="seat-${seatId}"
                        data-seat="${seatId}"
                        ${disabled}
                        title="${seatId}"
                        onclick="toggleSeat('${seatId}')">
                 ${col}
               </button>`;
    }

    html += `</div>`;
  });

  html += `</div>`;
  container.innerHTML = html;
}

/**
 * Toggle a seat's selected state.
 * @param {string} seatId - e.g. "A3"
 */
function toggleSeat(seatId) {
  if (bookedSeats.includes(seatId)) return; // Can't select booked seat

  const btn = document.getElementById(`seat-${seatId}`);
  if (!btn) return;

  if (selectedSeats.includes(seatId)) {
    // Deselect
    selectedSeats = selectedSeats.filter(s => s !== seatId);
    btn.classList.remove('selected');
    btn.classList.add('available');
  } else {
    // Select (max 10 seats)
    if (selectedSeats.length >= 10) {
      showToast('You can select a maximum of 10 seats.', 'warning');
      return;
    }
    selectedSeats.push(seatId);
    btn.classList.remove('available');
    btn.classList.add('selected');
  }

  updateSummary();
}

// ─── BOOKING SUMMARY ──────────────────────────────────────────────────────────

/** Update the sidebar booking summary */
function updateSummary() {
  const seatsList  = document.getElementById('selected-seats-list');
  const seatCount  = document.getElementById('seat-count');
  const totalPrice = document.getElementById('total-price');
  const proceedBtn = document.getElementById('proceed-btn');

  if (seatsList) {
    if (selectedSeats.length === 0) {
      seatsList.innerHTML = '<li class="no-seats">No seats selected</li>';
    } else {
      seatsList.innerHTML = selectedSeats
        .sort()
        .map(s => `<li class="seat-item"><span class="seat-tag">${s}</span> <span>₹${PRICE_PER_SEAT}</span></li>`)
        .join('');
    }
  }

  if (seatCount)  seatCount.textContent  = selectedSeats.length;
  if (totalPrice) totalPrice.textContent = `₹${selectedSeats.length * PRICE_PER_SEAT}`;

  // Enable/disable proceed button
  if (proceedBtn) {
    proceedBtn.disabled = selectedSeats.length === 0;
  }
}

// ─── PROCEED TO PAYMENT ───────────────────────────────────────────────────────

function setupProceedButton(showId) {
  const btn = document.getElementById('proceed-btn');
  if (!btn) return;

  btn.addEventListener('click', () => {
    if (selectedSeats.length === 0) {
      showToast('Please select at least one seat.', 'warning');
      return;
    }

    if (!isLoggedIn()) {
      showToast('Please login to continue booking.', 'warning');
      setTimeout(() => window.location.href = 'login.html', 1200);
      return;
    }

    // Save booking data to sessionStorage for the payment page
    const bookingData = {
      showId:       showId,
      showDetails:  showDetails,
      selectedSeats: selectedSeats,
      seatCount:    selectedSeats.length,
      pricePerSeat: PRICE_PER_SEAT,
      totalAmount:  selectedSeats.length * PRICE_PER_SEAT,
      bookingRef:   generateBookingRef(),
    };

    sessionStorage.setItem('bookingData', JSON.stringify(bookingData));
    window.location.href = 'payment.html';
  });
}
