// Global variables
let currentPage = {
    movies: 1,
    series: 1,
    search: 1
};
let currentFilter = {
    movies: 'popular',
    series: 'popular'
};
let currentGenre = null;
let currentGenreType = 'movie';
let isLoading = false;

// DOM elements
const elements = {
    loading: document.getElementById('loading'),
    searchInput: document.getElementById('searchInput'),
    searchBtn: document.getElementById('searchBtn'),
    searchResults: document.getElementById('search-results'),
    searchContainer: document.getElementById('search-container'),
    modal: document.getElementById('modal'),
    modalBody: document.getElementById('modal-body'),
    tabBtns: document.querySelectorAll('.tab-btn'),
    tabContents: document.querySelectorAll('.tab-content'),
    genreTabBtns: document.querySelectorAll('.genre-tab-btn'),
    movieFilter: document.getElementById('movie-filter'),
    seriesFilter: document.getElementById('series-filter'),
    loadMoreMovies: document.getElementById('load-more-movies'),
    loadMoreSeries: document.getElementById('load-more-series')
};

// Initialize the application
document.addEventListener('DOMContentLoaded', async function() {
    setupEventListeners();
    await loadInitialContent();
    displayLocalContent();
    hideLoading();
});

// Setup event listeners
function setupEventListeners() {
    // Navigation tabs
    elements.tabBtns.forEach(btn => {
        btn.addEventListener('click', () => switchTab(btn.dataset.tab));
    });

    // Genre tabs
    elements.genreTabBtns.forEach(btn => {
        btn.addEventListener('click', () => switchGenreTab(btn.dataset.type));
    });

    // Search functionality
    elements.searchBtn.addEventListener('click', performSearch);
    elements.searchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') performSearch();
    });

    // Filters
    elements.movieFilter?.addEventListener('change', (e) => {
        currentFilter.movies = e.target.value;
        currentPage.movies = 1;
        loadMovies(true);
    });

    elements.seriesFilter?.addEventListener('change', (e) => {
        currentFilter.series = e.target.value;
        currentPage.series = 1;
        loadSeries(true);
    });

    // Load more buttons
    elements.loadMoreMovies?.addEventListener('click', () => {
        currentPage.movies++;
        loadMovies(false);
    });

    elements.loadMoreSeries?.addEventListener('click', () => {
        currentPage.series++;
        loadSeries(false);
    });

    // Modal close
    document.querySelector('.close')?.addEventListener('click', closeModal);
    elements.modal?.addEventListener('click', (e) => {
        if (e.target === elements.modal) closeModal();
    });

    // Navigation links
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const target = link.getAttribute('href').substring(1);
            if (target !== 'admin.html') {
                switchTab(target);
            }
        });
    });
}

// Load initial content
async function loadInitialContent() {
    try {
        showLoading();
        
        // Load trending content
        await loadTrending();
        
        // Load popular movies and series for home page
        await loadPopularMovies();
        await loadPopularSeries();
        
        // Load genres
        await loadGenres();
        
    } catch (error) {
        console.error('Error loading initial content:', error);
        showError('Erro ao carregar conteúdo inicial');
    }
}

// Load trending content
async function loadTrending() {
    try {
        const data = await movieAPI.getTrending();
        const container = document.getElementById('trending-container');
        if (container) {
            container.innerHTML = '';
            data.results.slice(0, 10).forEach(item => {
                container.appendChild(createMediaCard(item));
            });
        }
    } catch (error) {
        console.error('Error loading trending:', error);
    }
}

// Load popular movies for home page
async function loadPopularMovies() {
    try {
        const data = await movieAPI.getPopularMovies();
        const container = document.getElementById('popular-movies-container');
        if (container) {
            container.innerHTML = '';
            data.results.slice(0, 10).forEach(movie => {
                container.appendChild(createMediaCard(movie, 'movie'));
            });
        }
    } catch (error) {
        console.error('Error loading popular movies:', error);
    }
}

// Load popular series for home page
async function loadPopularSeries() {
    try {
        const data = await movieAPI.getPopularTVSeries();
        const container = document.getElementById('popular-series-container');
        if (container) {
            container.innerHTML = '';
            data.results.slice(0, 10).forEach(series => {
                container.appendChild(createMediaCard(series, 'tv'));
            });
        }
    } catch (error) {
        console.error('Error loading popular series:', error);
    }
}

// Load movies based on current filter
async function loadMovies(reset = false) {
    if (isLoading) return;
    isLoading = true;
    
    try {
        showLoading();
        const container = document.getElementById('movies-container');
        if (reset) {
            container.innerHTML = '';
            currentPage.movies = 1;
        }

        let data;
        switch (currentFilter.movies) {
            case 'top_rated':
                data = await movieAPI.getTopRatedMovies(currentPage.movies);
                break;
            case 'now_playing':
                data = await movieAPI.getNowPlayingMovies(currentPage.movies);
                break;
            case 'upcoming':
                data = await movieAPI.getUpcomingMovies(currentPage.movies);
                break;
            default:
                data = await movieAPI.getPopularMovies(currentPage.movies);
        }

        data.results.forEach(movie => {
            container.appendChild(createMediaCard(movie, 'movie'));
        });

        // Show/hide load more button
        const loadMoreBtn = elements.loadMoreMovies;
        if (loadMoreBtn) {
            loadMoreBtn.style.display = currentPage.movies < data.total_pages ? 'block' : 'none';
        }

    } catch (error) {
        console.error('Error loading movies:', error);
        showError('Erro ao carregar filmes');
    } finally {
        isLoading = false;
        hideLoading();
    }
}

// Load series based on current filter
async function loadSeries(reset = false) {
    if (isLoading) return;
    isLoading = true;
    
    try {
        showLoading();
        const container = document.getElementById('series-container');
        if (reset) {
            container.innerHTML = '';
            currentPage.series = 1;
        }

        let data;
        switch (currentFilter.series) {
            case 'top_rated':
                data = await movieAPI.getTopRatedTVSeries(currentPage.series);
                break;
            case 'airing_today':
                data = await movieAPI.getAiringTodayTVSeries(currentPage.series);
                break;
            case 'on_the_air':
                data = await movieAPI.getOnTheAirTVSeries(currentPage.series);
                break;
            default:
                data = await movieAPI.getPopularTVSeries(currentPage.series);
        }

        data.results.forEach(series => {
            container.appendChild(createMediaCard(series, 'tv'));
        });

        // Show/hide load more button
        const loadMoreBtn = elements.loadMoreSeries;
        if (loadMoreBtn) {
            loadMoreBtn.style.display = currentPage.series < data.total_pages ? 'block' : 'none';
        }

    } catch (error) {
        console.error('Error loading series:', error);
        showError('Erro ao carregar séries');
    } finally {
        isLoading = false;
        hideLoading();
    }
}

// Load genres
async function loadGenres() {
    try {
        const [movieGenres, tvGenres] = await Promise.all([
            movieAPI.getMovieGenres(),
            movieAPI.getTVGenres()
        ]);

        window.genres = {
            movie: movieGenres.genres,
            tv: tvGenres.genres
        };

        displayGenres('movie');
    } catch (error) {
        console.error('Error loading genres:', error);
    }
}

// Display genres
function displayGenres(type) {
    const container = document.getElementById('genres-list');
    if (!container || !window.genres) return;

    container.innerHTML = '';
    window.genres[type].forEach(genre => {
        const genreCard = document.createElement('div');
        genreCard.className = 'genre-card';
        genreCard.innerHTML = `<h3>${genre.name}</h3>`;
        genreCard.addEventListener('click', () => loadGenreContent(genre.id, type));
        container.appendChild(genreCard);
    });
}

// Load content by genre
async function loadGenreContent(genreId, type) {
    try {
        showLoading();
        currentGenre = genreId;
        currentGenreType = type;

        const container = document.getElementById('genre-content');
        container.innerHTML = '';

        const data = type === 'movie' 
            ? await movieAPI.getMoviesByGenre(genreId)
            : await movieAPI.getTVSeriesByGenre(genreId);

        data.results.forEach(item => {
            container.appendChild(createMediaCard(item, type));
        });

        // Scroll to content
        container.scrollIntoView({ behavior: 'smooth' });

    } catch (error) {
        console.error('Error loading genre content:', error);
        showError('Erro ao carregar conteúdo por gênero');
    } finally {
        hideLoading();
    }
}

// Perform search
async function performSearch() {
    const query = elements.searchInput.value.trim();
    if (!query) return;

    try {
        showLoading();
        elements.searchResults.style.display = 'block';
        elements.searchContainer.innerHTML = '';

        // Hide all tabs
        elements.tabContents.forEach(tab => tab.classList.remove('active'));
        
        const data = await movieAPI.multiSearch(query);
        
        if (data.results.length === 0) {
            elements.searchContainer.innerHTML = '<p class="no-results">Nenhum resultado encontrado.</p>';
            return;
        }

        data.results.forEach(item => {
            if (item.media_type === 'person') return; // Skip people results
            elements.searchContainer.appendChild(createMediaCard(item, item.media_type));
        });

    } catch (error) {
        console.error('Error performing search:', error);
        showError('Erro ao realizar busca');
    } finally {
        hideLoading();
    }
}

// Create media card
function createMediaCard(item, mediaType = null) {
    const type = mediaType || item.media_type || 'movie';
    const title = item.title || item.name;
    const releaseDate = item.release_date || item.first_air_date;
    const year = releaseDate ? new Date(releaseDate).getFullYear() : '';
    const rating = item.vote_average ? item.vote_average.toFixed(1) : 'N/A';
    const posterPath = movieAPI.getImageURL(item.poster_path, 'w500');

    const card = document.createElement('div');
    card.className = 'media-card';
    card.innerHTML = `
        <div class="media-poster">
            <img src="${posterPath}" alt="${title}" onerror="this.src='/placeholder-image.jpg'">
            <div class="media-overlay">
                <button class="play-btn" onclick="openModal(${item.id}, '${type}')">
                    <i class="fas fa-play"></i>
                </button>
            </div>
        </div>
        <div class="media-info">
            <h3 class="media-title">${title}</h3>
            <div class="media-meta">
                <span class="media-year">${year}</span>
                <span class="media-rating">
                    <i class="fas fa-star"></i> ${rating}
                </span>
            </div>
            <p class="media-overview">${item.overview ? item.overview.substring(0, 100) + '...' : 'Sem descrição disponível.'}</p>
        </div>
    `;

    return card;
}

// Open modal with details
async function openModal(id, type) {
    try {
        showLoading();
        const data = type === 'movie' 
            ? await movieAPI.getMovieDetails(id)
            : await movieAPI.getTVSeriesDetails(id);

        const title = data.title || data.name;
        const releaseDate = data.release_date || data.first_air_date;
        const runtime = data.runtime || (data.episode_run_time && data.episode_run_time[0]) || 'N/A';
        const genres = data.genres.map(g => g.name).join(', ');
        const rating = data.vote_average ? data.vote_average.toFixed(1) : 'N/A';
        const backdropPath = movieAPI.getImageURL(data.backdrop_path, 'w1280');
        const posterPath = movieAPI.getImageURL(data.poster_path, 'w500');

        // Get trailer
        let trailerKey = null;
        if (data.videos && data.videos.results.length > 0) {
            const trailer = data.videos.results.find(video => 
                video.type === 'Trailer' && video.site === 'YouTube'
            );
            trailerKey = trailer ? trailer.key : null;
        }

        elements.modalBody.innerHTML = `
            <div class="modal-backdrop" style="background-image: url('${backdropPath}')">
                <div class="modal-backdrop-overlay"></div>
            </div>
            <div class="modal-header">
                <img src="${posterPath}" alt="${title}" class="modal-poster">
                <div class="modal-info">
                    <h2>${title}</h2>
                    <div class="modal-meta">
                        <span><i class="fas fa-calendar"></i> ${releaseDate ? new Date(releaseDate).getFullYear() : 'N/A'}</span>
                        <span><i class="fas fa-clock"></i> ${runtime} min</span>
                        <span><i class="fas fa-star"></i> ${rating}</span>
                    </div>
                    <div class="modal-genres">${genres}</div>
                    <p class="modal-overview">${data.overview || 'Sem descrição disponível.'}</p>
                    ${trailerKey ? `
                        <div class="modal-actions">
                            <button class="watch-trailer-btn" onclick="watchTrailer('${trailerKey}')">
                                <i class="fas fa-play"></i> Assistir Trailer
                            </button>
                        </div>
                    ` : ''}
                </div>
            </div>
            ${data.credits && data.credits.cast.length > 0 ? `
                <div class="modal-cast">
                    <h3>Elenco Principal</h3>
                    <div class="cast-grid">
                        ${data.credits.cast.slice(0, 6).map(actor => `
                            <div class="cast-member">
                                <img src="${movieAPI.getImageURL(actor.profile_path, 'w185')}" alt="${actor.name}" onerror="this.src='/placeholder-image.jpg'">
                                <div class="cast-info">
                                    <p class="cast-name">${actor.name}</p>
                                    <p class="cast-character">${actor.character}</p>
                                </div>
                            </div>
                        `).join('')}
                    </div>
                </div>
            ` : ''}
            ${data.similar && data.similar.results.length > 0 ? `
                <div class="modal-similar">
                    <h3>Títulos Similares</h3>
                    <div class="similar-grid">
                        ${data.similar.results.slice(0, 6).map(item => `
                            <div class="similar-item" onclick="openModal(${item.id}, '${type}')">
                                <img src="${movieAPI.getImageURL(item.poster_path, 'w300')}" alt="${item.title || item.name}" onerror="this.src='/placeholder-image.jpg'">
                                <p>${item.title || item.name}</p>
                            </div>
                        `).join('')}
                    </div>
                </div>
            ` : ''}
        `;

        elements.modal.style.display = 'block';
        document.body.style.overflow = 'hidden';

    } catch (error) {
        console.error('Error loading details:', error);
        showError('Erro ao carregar detalhes');
    } finally {
        hideLoading();
    }
}

// Watch trailer
function watchTrailer(key) {
    const trailerContainer = document.createElement('div');
    trailerContainer.className = 'trailer-container';
    trailerContainer.innerHTML = `
        <div class="trailer-overlay">
            <div class="trailer-content">
                <button class="close-trailer" onclick="closeTrailer()">
                    <i class="fas fa-times"></i>
                </button>
                <iframe src="https://www.youtube.com/embed/${key}?autoplay=1" 
                        frameborder="0" 
                        allow="autoplay; encrypted-media" 
                        allowfullscreen>
                </iframe>
            </div>
        </div>
    `;
    document.body.appendChild(trailerContainer);
}

// Close trailer
function closeTrailer() {
    const trailerContainer = document.querySelector('.trailer-container');
    if (trailerContainer) {
        trailerContainer.remove();
    }
}

// Close modal
function closeModal() {
    elements.modal.style.display = 'none';
    document.body.style.overflow = 'auto';
}

// Switch tabs
function switchTab(tabName) {
    // Update active tab button
    elements.tabBtns.forEach(btn => {
        btn.classList.toggle('active', btn.dataset.tab === tabName);
    });

    // Update active tab content
    elements.tabContents.forEach(content => {
        content.classList.toggle('active', content.id === tabName);
    });

    // Update navigation links
    document.querySelectorAll('.nav-link').forEach(link => {
        const href = link.getAttribute('href');
        link.classList.toggle('active', href === `#${tabName}`);
    });

    // Hide search results
    elements.searchResults.style.display = 'none';

    // Load content based on tab
    switch (tabName) {
        case 'filmes':
            if (document.getElementById('movies-container').children.length === 0) {
                loadMovies(true);
            }
            break;
        case 'series':
            if (document.getElementById('series-container').children.length === 0) {
                loadSeries(true);
            }
            break;
        case 'generos':
            if (document.getElementById('genres-list').children.length === 0) {
                displayGenres(currentGenreType);
            }
            break;
    }
}

// Switch genre tabs
function switchGenreTab(type) {
    elements.genreTabBtns.forEach(btn => {
        btn.classList.toggle('active', btn.dataset.type === type);
    });
    
    currentGenreType = type;
    displayGenres(type);
    
    // Clear genre content
    document.getElementById('genre-content').innerHTML = '';
}

// Display local content (existing functionality)
function displayLocalContent() {
    const categorias = ['filmes', 'series', 'tv-ao-vivo'];

    categorias.forEach(categoria => {
        const categoriaElement = document.getElementById(`categoria-${categoria}`);
        if (!categoriaElement) return;

        const conteudos = JSON.parse(localStorage.getItem(categoria)) || [];

        conteudos.forEach(item => {
            const itemElement = document.createElement('div');
            itemElement.classList.add('item');
            itemElement.innerHTML = `
                <h3>${item.titulo}</h3>
                <img src="${item.imagem}" alt="${item.titulo}" onerror="this.src='/placeholder-image.jpg'">
                <a href="${item.link}" target="_blank">Assistir</a>
            `;
            categoriaElement.appendChild(itemElement);
        });
    });
}

// Utility functions
function showLoading() {
    if (elements.loading) {
        elements.loading.style.display = 'flex';
    }
}

function hideLoading() {
    if (elements.loading) {
        elements.loading.style.display = 'none';
    }
}

function showError(message) {
    // Create a simple error notification
    const errorDiv = document.createElement('div');
    errorDiv.className = 'error-notification';
    errorDiv.textContent = message;
    document.body.appendChild(errorDiv);
    
    setTimeout(() => {
        errorDiv.remove();
    }, 5000);
}

// Make functions globally available
window.openModal = openModal;
window.watchTrailer = watchTrailer;
window.closeTrailer = closeTrailer;
