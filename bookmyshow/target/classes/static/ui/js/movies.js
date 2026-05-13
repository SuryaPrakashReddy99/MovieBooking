/**
 * movies.js - Movie listing page logic.
 * Fetches all movies from the API, renders cards with poster images,
 * and handles client-side search + genre filtering.
 */

let allMovies = [];

document.addEventListener('DOMContentLoaded', async () => {
  await loadMovies();
  setupFilters();
});

// ─── LOAD ─────────────────────────────────────────────────────────────────────

async function loadMovies() {
  showSpinner();
  try {
    allMovies = await getMovies();
    renderMovies(allMovies);
  } catch (err) {
    showToast('Failed to load movies: ' + err.message, 'error');
    renderMovies([]);
  } finally {
    hideSpinner();
  }
}

// ─── RENDER ───────────────────────────────────────────────────────────────────

function renderMovies(movies) {
  const grid = document.getElementById('movies-grid');
  if (!grid) return;

  if (!movies || movies.length === 0) {
    grid.innerHTML = `<div class="no-results">
      <p>🎬 No movies found. Try adjusting your filters.</p>
    </div>`;
    return;
  }

  grid.innerHTML = movies.map(movie => createMovieCard(movie)).join('');
}

/**
 * Build HTML for a single movie card.
 * Uses imageUrl if available, otherwise shows a coloured placeholder.
 */
function createMovieCard(movie) {
  const duration = movie.durationMinutes
    ? `${Math.floor(movie.durationMinutes / 60)}h ${movie.durationMinutes % 60}m`
    : 'N/A';

  const genre    = movie.genre    || 'General';
  const language = movie.language || 'English';
  const rating   = movie.rating   || `8.${(movie.id % 9) + 1}`;

  // Poster: real image or coloured placeholder
  const posterHTML = movie.imageUrl
    ? `<img
         src="${movie.imageUrl}"
         alt="${movie.title} poster"
         class="poster-img"
         loading="lazy"
         onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';"
       />
       <div class="poster-fallback" style="display:none;">
         <span>${(movie.title || 'M').substring(0, 2).toUpperCase()}</span>
       </div>`
    : `<div class="poster-fallback">
         <span>${(movie.title || 'M').substring(0, 2).toUpperCase()}</span>
       </div>`;

  return `
    <div class="movie-card"
         data-id="${movie.id}"
         data-genre="${genre.toLowerCase()}"
         data-title="${(movie.title || '').toLowerCase()}"
         data-lang="${language.toLowerCase()}">

      <div class="movie-poster">
        ${posterHTML}
        <div class="movie-overlay">
          <p class="movie-desc">${movie.description || 'No description available.'}</p>
          <a href="movie-details.html?id=${movie.id}" class="btn btn-primary btn-sm">View Details</a>
        </div>
        <span class="poster-lang-badge">${language}</span>
      </div>

      <div class="movie-info">
        <span class="movie-genre-badge">${genre}</span>
        <h3 class="movie-title">${movie.title || 'Untitled'}</h3>
        <div class="movie-meta">
          <span class="movie-duration">⏱ ${duration}</span>
          <span class="movie-rating">⭐ ${rating}</span>
        </div>
        <a href="movie-details.html?id=${movie.id}" class="btn btn-primary book-btn">Book Now</a>
      </div>
    </div>`;
}

// ─── FILTERS ──────────────────────────────────────────────────────────────────

function setupFilters() {
  const searchInput = document.getElementById('search-input');
  const genreSelect = document.getElementById('genre-filter');
  const langSelect  = document.getElementById('lang-filter');

  const applyFilters = () => {
    const query = searchInput ? searchInput.value.toLowerCase().trim() : '';
    const genre = genreSelect ? genreSelect.value.toLowerCase() : '';
    const lang  = langSelect  ? langSelect.value.toLowerCase()  : '';

    const filtered = allMovies.filter(movie => {
      const titleMatch = !query || (movie.title    || '').toLowerCase().includes(query);
      const genreMatch = !genre || (movie.genre    || '').toLowerCase().includes(genre);
      const langMatch  = !lang  || (movie.language || '').toLowerCase().includes(lang);
      return titleMatch && genreMatch && langMatch;
    });

    renderMovies(filtered);
  };

  if (searchInput) searchInput.addEventListener('input',  applyFilters);
  if (genreSelect) genreSelect.addEventListener('change', applyFilters);
  if (langSelect)  langSelect.addEventListener('change',  applyFilters);
}
