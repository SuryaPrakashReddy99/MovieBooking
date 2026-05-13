# BookMyShow Frontend

A complete responsive movie ticket booking application built with **HTML5, CSS3, and Vanilla JavaScript**.

## 🚀 Features

- ✅ **Responsive Design** - Works on desktop, tablet, and mobile
- ✅ **Modern UI** - Dark theme with smooth animations
- ✅ **User Authentication** - Login & Register with JWT
- ✅ **Movie Browsing** - Search, filter by genre
- ✅ **Interactive Seat Selection** - Visual seat map (5 rows × 10 seats)
- ✅ **Booking Flow** - Select seats → Payment → Confirmation
- ✅ **Admin Dashboard** - Manage movies, theatres, bookings, users
- ✅ **Real-time API Integration** - Connected to Spring Boot backend

## 📁 Project Structure

```
frontend/
├── index.html              # Home page
├── pages/
│   ├── login.html          # Login page
│   ├── register.html       # Registration page
│   ├── movies.html         # Movies listing
│   ├── movie-details.html  # Movie details + shows
│   ├── theatres.html       # Theatres listing
│   ├── booking.html        # Seat selection
│   ├── payment.html        # Payment form
│   ├── confirmation.html   # Booking confirmation
│   └── admin.html          # Admin dashboard
├── css/
│   ├── style.css           # Global styles
│   ├── login.css           # Auth pages
│   ├── movies.css          # Movie pages
│   ├── booking.css         # Booking flow
│   └── admin.css           # Admin dashboard
└── js/
    ├── api.js              # REST API client
    ├── auth.js             # Authentication helpers
    ├── app.js              # Shared utilities
    ├── login.js            # Login logic
    ├── register.js         # Registration logic
    ├── movies.js           # Movies listing
    ├── booking.js          # Seat selection
    └── payment.js          # Payment processing
```

## 🎯 How to Run

### 1. Start the Backend

Make sure the Spring Boot backend is running on `http://localhost:8080`:

```bash
cd c:\Users\Admin2\Downloads\bookmyshow\bookmyshow
.\mvnw.cmd spring-boot:run
```

### 2. Open the Frontend

Simply open `index.html` in your browser:

```bash
# Option 1: Double-click index.html in File Explorer

# Option 2: Use a local server (recommended)
# Install live-server globally:
npm install -g live-server

# Then run from the frontend folder:
cd frontend
live-server
```

The app will open at `http://localhost:8080` (live-server) or `file:///...` (direct open).

## 🧪 Testing the Application

### Step 1: Register a User

1. Click **Register** in the navbar
2. Fill in:
   - Username: `admin`
   - Password: `admin123`
   - Account Type: **Admin**
3. Click **Create Account**

### Step 2: Login

1. Click **Login** in the navbar
2. Enter credentials:
   - Username: `admin`
   - Password: `admin123`
3. Click **Login**

### Step 3: Add Sample Data (Admin)

1. Click **Admin** in the navbar
2. **Add a Movie:**
   - Title: `Inception`
   - Genre: `Sci-Fi`
   - Duration: `148` minutes
   - Description: `A mind-bending thriller`
3. **Add a Theatre:**
   - Name: `PVR Cinemas`
   - Address: `MG Road, Bangalore`
   - Total Seats: `200`
4. **Add a Show:**
   - Movie: Select `Inception`
   - Theatre: Select `PVR Cinemas`
   - Start Time: `2026-05-12T18:00:00`
   - End Time: `2026-05-12T20:30:00`
   - Available Seats: `50`

### Step 4: Book a Ticket

1. Go to **Movies** page
2. Click **Book Now** on `Inception`
3. Select a show
4. Choose seats (click to select/deselect)
5. Click **Proceed to Payment**
6. Fill payment details:
   - Card: `1234 5678 9012 3456`
   - Expiry: `12/25`
   - CVV: `123`
   - Name: `John Doe`
7. Click **Pay Now**
8. View confirmation page with booking details

## 🔗 API Endpoints Used

The frontend connects to these Spring Boot REST APIs:

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user

### Movies
- `GET /api/movies` - Get all movies
- `GET /api/movies/{id}` - Get movie by ID
- `POST /api/movies` - Create movie (admin)
- `PUT /api/movies/{id}` - Update movie (admin)
- `DELETE /api/movies/{id}` - Delete movie (admin)

### Theatres
- `GET /api/theatres` - Get all theatres
- `POST /api/theatres` - Create theatre (admin)
- `PUT /api/theatres/{id}` - Update theatre (admin)
- `DELETE /api/theatres/{id}` - Delete theatre (admin)

### Shows
- `GET /api/shows` - Get all shows
- `GET /api/shows/movie/{movieId}` - Get shows by movie
- `GET /api/shows/theatre/{theatreId}` - Get shows by theatre
- `POST /api/shows` - Create show (admin)

### Bookings
- `GET /api/bookings` - Get all bookings
- `POST /api/bookings` - Create booking

### Payments
- `POST /api/payments` - Create payment
- `PATCH /api/payments/{id}/status` - Update payment status

## 🎨 Design Features

- **Dark Theme** - Modern dark UI with red (#e50914) and yellow (#f5c518) accents
- **Responsive Grid** - CSS Grid & Flexbox for all screen sizes
- **Smooth Animations** - Hover effects, transitions, and loading states
- **Toast Notifications** - Success/error messages
- **Loading Spinner** - Full-page overlay during API calls
- **Interactive Seat Map** - Visual seat selection with booked/available states
- **Form Validation** - Client-side validation with helpful error messages

## 📱 Responsive Breakpoints

- **Desktop**: 1200px+
- **Tablet**: 768px - 1199px
- **Mobile**: < 768px

## 🔒 Security

- JWT tokens stored in `localStorage`
- Authorization header automatically attached to API calls
- Admin-only routes protected with role checks
- Password visibility toggle on auth forms

## 🐛 Troubleshooting

### CORS Errors
Make sure the Spring Boot backend has CORS enabled. The `CorsConfig.java` file should allow all origins for `/api/**`.

### API Connection Failed
1. Check if backend is running: `http://localhost:8080/api/movies`
2. Verify `BASE_URL` in `js/api.js` is set to `http://localhost:8080`

### Booking Not Working
1. Make sure you're logged in
2. Ensure movies, theatres, and shows exist in the database
3. Check browser console for errors

## 📝 Notes

- **No frameworks used** - Pure HTML, CSS, JavaScript
- **No Bootstrap** - Custom CSS Grid & Flexbox layouts
- **No React/Vue/Angular** - Vanilla JavaScript DOM manipulation
- **LocalStorage** - Used for JWT token and user info persistence
- **SessionStorage** - Used for booking flow data between pages

## 🎬 Demo Flow

1. **Home** → Browse featured movies
2. **Movies** → Search and filter all movies
3. **Movie Details** → View movie info and available shows
4. **Booking** → Select seats interactively
5. **Payment** → Enter payment details
6. **Confirmation** → View booking success with ticket details
7. **Admin** → Manage all content (movies, theatres, shows, users)

---

**Built with ❤️ for movie lovers**
