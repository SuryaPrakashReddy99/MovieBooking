# BookMyShow Clone

## Overview

A full‑stack ticket booking system similar to **BookMyShow** built with:

- **Backend**: Java, Spring Boot, Spring MVC, Spring Data JPA, REST, MySQL, Maven
- **Frontend**: HTML5, CSS3, JavaScript (plain, no framework)

The project follows a clean layered architecture:

```
src/main/java/com/bookmyshow
│
├── controller            // REST controllers
├── service               // Service interfaces
│   └── impl               // Service implementations
├── repository            // Spring Data JPA repositories
├── entity                // JPA entity classes
├── dto                   // Data Transfer Objects
├── exception             // Custom exceptions & global handler
├── config                // Application configuration (Swagger, etc.)
├── security              // JWT security configuration
├── util                  // Helper utilities
└── BookMyShowApplication.java
```

## Modules

| Module | Features |
|--------|----------|
| **User**      | Registration, login, JWT authentication, role‑based (ADMIN / USER) |
| **Movie**     | CRUD + search |
| **Theatre**   | CRUD, assign movies |
| **Show**      | Create show timings, seat availability |
| **Booking**   | Book / cancel tickets, generate booking ID, seat selection |
| **Payment**   | Dummy payment integration + confirmation |
| **Admin Dashboard** | Manage movies, users, shows, view bookings |

## Prerequisites

- Java 17 (or later)
- Maven 3.9+
- MySQL server (8.0+)
- Git (optional – to clone repo)

## Setup Instructions

1. **Clone / copy the project**
   ```bash
   git clone <repo‑url>  # if hosted on GitHub
   cd bookmyshow
   ```

2. **Create MySQL database**
   ```sql
   CREATE DATABASE bookmyshow CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
   ```
   Then run the provided `schema.sql` (see below) to create tables and insert sample data.

3. **Configure connection** – edit `src/main/resources/application.properties`:
   ```properties
   spring.datasource.url=jdbc:mysql://localhost:3306/bookmyshow?useSSL=false&serverTimezone=UTC
   spring.datasource.username=<your‑mysql‑user>
   spring.datasource.password=<your‑mysql‑password>
   ```

4. **Build & run**
   ```bash
   mvn clean install
   mvn spring-boot:run
   ```
   The API will be available at `http://localhost:8080/api`.

5. **Open the frontend**
   Open `frontend/index.html` (or any page) in a browser. The UI talks to the backend via the REST endpoints.

6. **API documentation** – Swagger UI is reachable at `http://localhost:8080/swagger-ui.html`.

## Testing with Postman

A sample Postman collection `BookMyShow.postman_collection.json` is included in the `postman/` folder. It contains requests for:
- User registration & login (receives JWT)
- CRUD on movies, theatres, shows
- Booking flow (select seats, pay, confirm)

All protected endpoints require the JWT token in the `Authorization` header as `Bearer <token>`.

## Directory Layout (frontend)

```
frontend/
│   index.html          # home page – lists movies
│   login.html
│   register.html
│   movies.html
│   theatres.html
│   booking.html
│   confirmation.html
│
├── css/
│   └── styles.css
└── js/
    └── app.js          # vanilla JS – fetch API calls, token handling
```

## Important Classes (Backend)

- **Entity examples**: `User`, `Movie`, `Theatre`, `Show`, `Booking`, `Payment`
- **DTO examples**: `UserDto`, `MovieDto`, `BookingRequestDto`, `JwtResponse`
- **Security**: `SecurityConfig`, `JwtAuthenticationFilter`, `JwtUtil`
- **Exception handling**: `ResourceNotFoundException`, `GlobalExceptionHandler`
- **Swagger**: `OpenApiConfig`

## Sample Data (SQL)

The file `schema.sql` contains the table definitions and a handful of records (admin user, sample movies, theatres, shows). Load it after creating the database:
```bash
mysql -u <user> -p bookmyshow < schema.sql
```

---

*Feel free to extend the UI, add real payment gateways, or integrate a front‑end framework.*
