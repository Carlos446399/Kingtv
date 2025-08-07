// TMDb API Configuration
const API_CONFIG = {
    BASE_URL: 'https://api.themoviedb.org/3',
    IMAGE_BASE_URL: 'https://image.tmdb.org/t/p/',
    // Using a demo API key - users should replace with their own
    API_KEY: '3fd2be6f0c70a2a598f084ddfb75487c',
    IMAGE_SIZES: {
        POSTER: 'w500',
        BACKDROP: 'w1280',
        PROFILE: 'w185'
    }
};

// Movie API Service
class MovieAPIService {
    constructor() {
        this.baseURL = API_CONFIG.BASE_URL;
        this.apiKey = API_CONFIG.API_KEY;
        this.imageBaseURL = API_CONFIG.IMAGE_BASE_URL;
    }

    // Build API URL with parameters
    buildURL(endpoint, params = {}) {
        const url = new URL(`${this.baseURL}${endpoint}`);
        url.searchParams.append('api_key', this.apiKey);
        url.searchParams.append('language', 'pt-BR');
        
        Object.keys(params).forEach(key => {
            if (params[key] !== null && params[key] !== undefined) {
                url.searchParams.append(key, params[key]);
            }
        });
        
        return url.toString();
    }

    // Get full image URL
    getImageURL(path, size = 'w500') {
        if (!path) return '/placeholder-image.jpg';
        return `${this.imageBaseURL}${size}${path}`;
    }

    // Generic fetch method
    async fetchData(endpoint, params = {}) {
        try {
            const url = this.buildURL(endpoint, params);
            const response = await fetch(url);
            
            if (!response.ok) {
                throw new Error(`API Error: ${response.status}`);
            }
            
            return await response.json();
        } catch (error) {
            console.error('API fetch error:', error);
            throw error;
        }
    }

    // Get popular movies
    async getPopularMovies(page = 1) {
        return this.fetchData('/movie/popular', { page });
    }

    // Get popular TV series
    async getPopularTVSeries(page = 1) {
        return this.fetchData('/tv/popular', { page });
    }

    // Get trending movies and TV shows
    async getTrending(mediaType = 'all', timeWindow = 'day') {
        return this.fetchData(`/trending/${mediaType}/${timeWindow}`);
    }

    // Search movies
    async searchMovies(query, page = 1) {
        return this.fetchData('/search/movie', { query, page });
    }

    // Search TV series
    async searchTVSeries(query, page = 1) {
        return this.fetchData('/search/tv', { query, page });
    }

    // Multi search (movies, TV, people)
    async multiSearch(query, page = 1) {
        return this.fetchData('/search/multi', { query, page });
    }

    // Get movie details
    async getMovieDetails(movieId) {
        return this.fetchData(`/movie/${movieId}`, {
            append_to_response: 'credits,videos,images,similar'
        });
    }

    // Get TV series details
    async getTVSeriesDetails(seriesId) {
        return this.fetchData(`/tv/${seriesId}`, {
            append_to_response: 'credits,videos,images,similar'
        });
    }

    // Get movie genres
    async getMovieGenres() {
        return this.fetchData('/genre/movie/list');
    }

    // Get TV genres
    async getTVGenres() {
        return this.fetchData('/genre/tv/list');
    }

    // Get movies by genre
    async getMoviesByGenre(genreId, page = 1) {
        return this.fetchData('/discover/movie', { 
            with_genres: genreId, 
            page,
            sort_by: 'popularity.desc'
        });
    }

    // Get TV series by genre
    async getTVSeriesByGenre(genreId, page = 1) {
        return this.fetchData('/discover/tv', { 
            with_genres: genreId, 
            page,
            sort_by: 'popularity.desc'
        });
    }

    // Get now playing movies
    async getNowPlayingMovies(page = 1) {
        return this.fetchData('/movie/now_playing', { page });
    }

    // Get upcoming movies
    async getUpcomingMovies(page = 1) {
        return this.fetchData('/movie/upcoming', { page });
    }

    // Get top rated movies
    async getTopRatedMovies(page = 1) {
        return this.fetchData('/movie/top_rated', { page });
    }

    // Get top rated TV series
    async getTopRatedTVSeries(page = 1) {
        return this.fetchData('/tv/top_rated', { page });
    }

    // Get airing today TV series
    async getAiringTodayTVSeries(page = 1) {
        return this.fetchData('/tv/airing_today', { page });
    }

    // Get on the air TV series
    async getOnTheAirTVSeries(page = 1) {
        return this.fetchData('/tv/on_the_air', { page });
    }
}

// Initialize the API service
const movieAPI = new MovieAPIService();