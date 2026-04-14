"""
TMDB API service for fetching movie and TV show data.
"""
import requests
from django.conf import settings
from typing import Dict, List, Optional
import logging

logger = logging.getLogger(__name__)


class TMDBService:
    """Service class for interacting with TMDB API."""
    
    def __init__(self):
        self.api_key = settings.TMDB_API_KEY
        self.base_url = settings.TMDB_BASE_URL
        self.image_base_url = settings.TMDB_IMAGE_BASE_URL
    
    def _make_request(self, endpoint: str, params: Dict = None) -> Optional[Dict]:
        """Make a request to TMDB API."""
        if params is None:
            params = {}
        
        params['api_key'] = self.api_key
        params['language'] = 'en-US'
        
        try:
            url = f"{self.base_url}/{endpoint}"
            response = requests.get(url, params=params, timeout=10)
            response.raise_for_status()
            return response.json()
        except requests.exceptions.RequestException as e:
            logger.error(f"TMDB API request failed: {e}")
            return None
    
    def get_popular_movies(self, page: int = 1) -> Optional[Dict]:
        """Get popular movies."""
        return self._make_request('movie/popular', {'page': page})
    
    def get_now_playing_movies(self, page: int = 1) -> Optional[Dict]:
        """Get now playing movies."""
        return self._make_request('movie/now_playing', {'page': page})
    
    def get_top_rated_movies(self, page: int = 1) -> Optional[Dict]:
        """Get top rated movies."""
        return self._make_request('movie/top_rated', {'page': page})
    
    def get_upcoming_movies(self, page: int = 1) -> Optional[Dict]:
        """Get upcoming movies."""
        return self._make_request('movie/upcoming', {'page': page})
    
    def get_popular_tv_shows(self, page: int = 1) -> Optional[Dict]:
        """Get popular TV shows."""
        return self._make_request('tv/popular', {'page': page})
    
    def get_on_the_air_tv_shows(self, page: int = 1) -> Optional[Dict]:
        """Get TV shows that are currently on the air."""
        return self._make_request('tv/on_the_air', {'page': page})
    
    def get_movie_details(self, movie_id: int) -> Optional[Dict]:
        """Get detailed information about a specific movie."""
        return self._make_request(f'movie/{movie_id}', {
            'append_to_response': 'credits,videos,recommendations'
        })
    
    def get_tv_show_details(self, tv_id: int) -> Optional[Dict]:
        """Get detailed information about a specific TV show."""
        return self._make_request(f'tv/{tv_id}', {
            'append_to_response': 'credits,videos,recommendations'
        })
    
    def search_movies(self, query: str, page: int = 1) -> Optional[Dict]:
        """Search for movies."""
        return self._make_request('search/movie', {
            'query': query,
            'page': page
        })
    
    def search_tv_shows(self, query: str, page: int = 1) -> Optional[Dict]:
        """Search for TV shows."""
        return self._make_request('search/tv', {
            'query': query,
            'page': page
        })
    
    def get_movie_genres(self) -> Optional[Dict]:
        """Get list of movie genres."""
        return self._make_request('genre/movie/list')
    
    def get_tv_genres(self) -> Optional[Dict]:
        """Get list of TV genres."""
        return self._make_request('genre/tv/list')
    
    def get_movie_credits(self, movie_id: int) -> Optional[Dict]:
        """Get movie credits (cast and crew)."""
        return self._make_request(f'movie/{movie_id}/credits')
    
    def get_tv_show_credits(self, tv_id: int) -> Optional[Dict]:
        """Get TV show credits (cast and crew)."""
        return self._make_request(f'tv/{tv_id}/credits')
    
    def get_movie_videos(self, movie_id: int) -> Optional[Dict]:
        """Get movie videos (trailers, teasers, etc.)."""
        return self._make_request(f'movie/{movie_id}/videos')
    
    def get_tv_show_videos(self, tv_id: int) -> Optional[Dict]:
        """Get TV show videos."""
        return self._make_request(f'tv/{tv_id}/videos')
    
    def get_movie_recommendations(self, movie_id: int, page: int = 1) -> Optional[Dict]:
        """Get movie recommendations."""
        return self._make_request(f'movie/{movie_id}/recommendations', {'page': page})
    
    def get_tv_show_recommendations(self, tv_id: int, page: int = 1) -> Optional[Dict]:
        """Get TV show recommendations."""
        return self._make_request(f'tv/{tv_id}/recommendations', {'page': page})
    
    def get_image_url(self, path: str, size: str = 'w500') -> str:
        """Get full image URL."""
        if not path:
            return ""
        return f"https://image.tmdb.org/t/p/{size}{path}"
    
    def get_backdrop_url(self, path: str, size: str = 'w1280') -> str:
        """Get full backdrop image URL."""
        if not path:
            return ""
        return f"https://image.tmdb.org/t/p/{size}{path}"
    
    def get_poster_url(self, path: str, size: str = 'w342') -> str:
        """Get full poster image URL."""
        if not path:
            return ""
        return f"https://image.tmdb.org/t/p/{size}{path}"


# Create a singleton instance
tmdb_service = TMDBService()


def map_tmdb_movie_to_django(tmdb_movie: Dict) -> Dict:
    """Map TMDB movie data to Django Movie model format."""
    if not tmdb_movie:
        return {}
    
    # Map TMDB genres to our genre choices
    genre_mapping = {
        28: 'action',
        12: 'adventure',
        16: 'animation',
        35: 'comedy',
        80: 'crime',
        99: 'documentary',
        18: 'drama',
        10751: 'family',
        14: 'fantasy',
        36: 'history',
        27: 'horror',
        10402: 'music',
        9648: 'mystery',
        10749: 'romance',
        878: 'sci_fi',
        53: 'thriller',
        10752: 'war',
        37: 'western',
        10770: 'educational'
    }
    
    # Extract genres
    genres = []
    for genre in tmdb_movie.get('genres', []):
        genre_id = genre.get('id')
        if genre_id in genre_mapping:
            genres.append(genre_mapping[genre_id])
    
    # Determine CEFR level based on content (simplified logic)
    level = 'B1'  # Default level
    if tmdb_movie.get('vote_average', 0) > 7.5:
        level = 'C1'
    elif tmdb_movie.get('vote_average', 0) > 6.5:
        level = 'B2'
    elif tmdb_movie.get('vote_average', 0) < 5.5:
        level = 'A2'
    
    return {
        'tmdb_id': tmdb_movie.get('id'),
        'title': tmdb_movie.get('title', ''),
        'original_title': tmdb_movie.get('original_title', ''),
        'description': tmdb_movie.get('overview', ''),
        'year': int(tmdb_movie.get('release_date', '0000')[:4]) if tmdb_movie.get('release_date') else 2023,
        'duration_minutes': tmdb_movie.get('runtime', 120),
        'level': level,
        'genres': genres,
        'director': '',  # Will be filled from credits
        'actors': [],    # Will be filled from credits
        'writer': '',    # Will be filled from credits
        'original_language': tmdb_movie.get('original_language', 'en'),
        'poster_url': tmdb_service.get_poster_url(tmdb_movie.get('poster_path', '')),
        'backdrop_url': tmdb_service.get_backdrop_url(tmdb_movie.get('backdrop_path', '')),
        'trailer_url': '',  # Will be filled from videos
        'average_rating': float(tmdb_movie.get('vote_average', 0.0)),
        'view_count': tmdb_movie.get('popularity', 0),
        'is_published': True,
        'is_featured': tmdb_movie.get('vote_average', 0) > 7.0,
        'vocabulary_difficulty': max(1, min(10, int(10 - tmdb_movie.get('vote_average', 5)))),
        'speaking_speed': 'normal'  # Default, could be determined by genre
    }


def map_tmdb_tv_to_django(tmdb_tv: Dict) -> Dict:
    """Map TMDB TV show data to Django Movie model format (for TV shows)."""
    if not tmdb_tv:
        return {}
    
    # Use similar mapping as movies but adapt for TV shows
    movie_data = map_tmdb_movie_to_django(tmdb_tv)
    
    # Update TV-specific fields
    movie_data.update({
        'title': tmdb_tv.get('name', ''),
        'original_title': tmdb_tv.get('original_name', ''),
        'year': int(tmdb_tv.get('first_air_date', '0000')[:4]) if tmdb_tv.get('first_air_date') else 2023,
        'duration_minutes': 45,  # Typical TV episode duration
        'description': tmdb_tv.get('overview', ''),
    })
    
    return movie_data
