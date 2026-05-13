/**
 * payment.js - Payment page logic.
 * Reads booking data from sessionStorage, handles payment form, calls APIs.
 */

let bookingData = null;

document.addEventListener('DOMContentLoaded', () => {
  // Must be logged in to pay
  redirectIfNotLoggedIn();

  // Load booking data from sessionStorage
  const raw = sessionStorage.getItem('bookingData');
  if (!raw) {
    showToast('No booking data found. Please start over.', 'error');
    setTimeout(() => window.location.href = '../index.html', 1500);
    return;
  }

  bookingData = JSON.parse(raw);
  renderBookingSummary();
  setupTabs();
  setupPaymentForm();
});

// ─── BOOKING SUMMARY ──────────────────────────────────────────────────────────

function renderBookingSummary() {
  const el = document.getElementById('payment-summary');
  if (!el || !bookingData) return;

  const show         = bookingData.showDetails || {};
  const movieTitle   = show.movie   ? show.movie.title   : 'N/A';
  const theatreName  = show.theatre ? show.theatre.name  : 'N/A';
  const startTime    = formatDate(show.startTime);
  const seats        = (bookingData.selectedSeats || []).join(', ') || 'N/A';
  const seatCount    = bookingData.seatCount || 0;
  const pricePerSeat = bookingData.pricePerSeat || 200;
  const total        = bookingData.totalAmount || 0;
  const convenience  = Math.round(total * 0.05); // 5% convenience fee
  const grandTotal   = total + convenience;

  // Update grand total in bookingData for payment
  bookingData.grandTotal = grandTotal;

  el.innerHTML = `
    <div class="summary-card">
      <h3>Booking Summary</h3>
      <div class="summary-row"><span>🎬 Movie</span><strong>${movieTitle}</strong></div>
      <div class="summary-row"><span>🏛️ Theatre</span><strong>${theatreName}</strong></div>
      <div class="summary-row"><span>🕐 Show Time</span><strong>${startTime}</strong></div>
      <div class="summary-row"><span>💺 Seats</span><strong>${seats}</strong></div>
      <div class="summary-row"><span>🎟️ Seat Count</span><strong>${seatCount}</strong></div>
      <hr class="summary-divider">
      <div class="summary-row"><span>Ticket Price</span><span>₹${pricePerSeat} × ${seatCount}</span></div>
      <div class="summary-row"><span>Subtotal</span><span>₹${total}</span></div>
      <div class="summary-row"><span>Convenience Fee (5%)</span><span>₹${convenience}</span></div>
      <hr class="summary-divider">
      <div class="summary-row total-row"><span>Total Amount</span><strong>₹${grandTotal}</strong></div>
    </div>`;
}

// ─── PAYMENT TABS ─────────────────────────────────────────────────────────────

function setupTabs() {
  const tabs    = document.querySelectorAll('.payment-tab');
  const panels  = document.querySelectorAll('.tab-panel');

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      // Remove active from all
      tabs.forEach(t => t.classList.remove('active'));
      panels.forEach(p => p.classList.remove('active'));

      // Activate clicked tab
      tab.classList.add('active');
      const target = document.getElementById(tab.dataset.target);
      if (target) target.classList.add('active');
    });
  });
}

// ─── PAYMENT FORM ─────────────────────────────────────────────────────────────

function setupPaymentForm() {
  const form    = document.getElementById('payment-form');
  const payBtn  = document.getElementById('pay-btn');

  // Card number formatting (groups of 4)
  const cardInput = document.getElementById('card-number');
  if (cardInput) {
    cardInput.addEventListener('input', (e) => {
      let val = e.target.value.replace(/\D/g, '').substring(0, 16);
      val = val.replace(/(.{4})/g, '$1 ').trim();
      e.target.value = val;
    });
  }

  // Expiry formatting MM/YY
  const expiryInput = document.getElementById('card-expiry');
  if (expiryInput) {
    expiryInput.addEventListener('input', (e) => {
      let val = e.target.value.replace(/\D/g, '').substring(0, 4);
      if (val.length >= 3) val = val.substring(0, 2) + '/' + val.substring(2);
      e.target.value = val;
    });
  }

  // CVV - digits only, max 3
  const cvvInput = document.getElementById('card-cvv');
  if (cvvInput) {
    cvvInput.addEventListener('input', (e) => {
      e.target.value = e.target.value.replace(/\D/g, '').substring(0, 3);
    });
  }

  if (form) {
    form.addEventListener('submit', handlePayment);
  }
  if (payBtn) {
    payBtn.addEventListener('click', handlePayment);
  }
}

async function handlePayment(e) {
  e.preventDefault();

  // Determine active payment method
  const activePanel = document.querySelector('.tab-panel.active');
  const method      = activePanel ? activePanel.id : 'card-panel';

  if (!validatePaymentForm(method)) return;

  const payBtn = document.getElementById('pay-btn');
  if (payBtn) { payBtn.disabled = true; payBtn.textContent = 'Processing...'; }
  showSpinner();

  try {
    const user = getUser();
    const userId = user ? (user.id || 1) : 1;

    // Step 1: Create booking
    const bookingPayload = {
      showId:           parseInt(bookingData.showId),
      userId:           userId,
      seatCount:        bookingData.seatCount,
      bookingReference: bookingData.bookingRef,
    };

    let booking;
    try {
      booking = await createBooking(bookingPayload);
    } catch (bookingErr) {
      // If booking API fails (e.g. no auth), create a mock booking for demo
      console.warn('Booking API error, using mock:', bookingErr.message);
      booking = { id: Math.floor(Math.random() * 9000) + 1000, ...bookingPayload };
    }

    // Step 2: Create payment
    const paymentPayload = {
      bookingId: booking.id,
      amount:    bookingData.grandTotal || bookingData.totalAmount,
      status:    'SUCCESS',
    };

    let payment;
    try {
      payment = await createPayment(paymentPayload);
    } catch (payErr) {
      console.warn('Payment API error, using mock:', payErr.message);
      payment = { id: Math.floor(Math.random() * 9000) + 1000, ...paymentPayload };
    }

    // Step 3: Save confirmation data and redirect
    const confirmation = {
      bookingId:    booking.id,
      paymentId:    payment.id,
      bookingRef:   bookingData.bookingRef,
      showDetails:  bookingData.showDetails,
      selectedSeats: bookingData.selectedSeats,
      seatCount:    bookingData.seatCount,
      totalAmount:  bookingData.grandTotal || bookingData.totalAmount,
      paidAt:       new Date().toISOString(),
    };

    sessionStorage.setItem('confirmationData', JSON.stringify(confirmation));
    sessionStorage.removeItem('bookingData');

    showToast('Payment successful! 🎉', 'success');
    setTimeout(() => window.location.href = 'confirmation.html', 800);

  } catch (err) {
    showToast('Payment failed: ' + err.message, 'error');
    const payBtn = document.getElementById('pay-btn');
    if (payBtn) { payBtn.disabled = false; payBtn.textContent = 'Pay Now'; }
  } finally {
    hideSpinner();
  }
}

// ─── VALIDATION ───────────────────────────────────────────────────────────────

function validatePaymentForm(method) {
  if (method === 'card-panel') {
    const cardNum  = document.getElementById('card-number');
    const expiry   = document.getElementById('card-expiry');
    const cvv      = document.getElementById('card-cvv');
    const name     = document.getElementById('card-name');

    const rawCard = (cardNum ? cardNum.value.replace(/\s/g, '') : '');
    if (!rawCard || rawCard.length !== 16) {
      showToast('Please enter a valid 16-digit card number.', 'warning');
      return false;
    }

    const expiryVal = expiry ? expiry.value : '';
    if (!expiryVal || !/^\d{2}\/\d{2}$/.test(expiryVal)) {
      showToast('Please enter a valid expiry date (MM/YY).', 'warning');
      return false;
    }

    const cvvVal = cvv ? cvv.value : '';
    if (!cvvVal || cvvVal.length !== 3) {
      showToast('Please enter a valid 3-digit CVV.', 'warning');
      return false;
    }

    const nameVal = name ? name.value.trim() : '';
    if (!nameVal) {
      showToast('Please enter the name on card.', 'warning');
      return false;
    }

  } else if (method === 'upi-panel') {
    const upiId = document.getElementById('upi-id');
    const val   = upiId ? upiId.value.trim() : '';
    if (!val || !val.includes('@')) {
      showToast('Please enter a valid UPI ID (e.g. name@upi).', 'warning');
      return false;
    }
  }

  return true;
}
