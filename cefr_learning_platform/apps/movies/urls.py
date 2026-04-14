"""
URL configuration for movies and books app.
"""
from django.urls import path
from . import views

app_name = 'movies'

urlpatterns = [
    # Movies
    path('movies/', views.MovieListView.as_view(), name='movie_list'),
    path('movies/<int:pk>/', views.MovieDetailView.as_view(), name='movie_detail'),
    path('movies/<int:movie_id>/bookmark/', views.bookmark_movie, name='bookmark_movie'),
    path('movies/<int:movie_id>/rate/', views.rate_movie, name='rate_movie'),
    path('movies/progress/', views.UserMovieProgressListView.as_view(), name='movie_progress_list'),
    path('movies/progress/update/', views.UpdateMovieProgressView.as_view(), name='update_movie_progress'),
    
    # Books
    path('books/', views.BookListView.as_view(), name='book_list'),
    path('books/<int:pk>/', views.BookDetailView.as_view(), name='book_detail'),
    path('books/<int:book_id>/bookmark/', views.bookmark_book, name='bookmark_book'),
    path('books/<int:book_id>/rate/', views.rate_book, name='rate_book'),
    path('books/progress/', views.UserBookProgressListView.as_view(), name='book_progress_list'),
    path('books/progress/update/', views.UpdateBookProgressView.as_view(), name='update_book_progress'),
    
    # Recommendations
    path('recommendations/', views.MediaRecommendationListView.as_view(), name='recommendations'),
    
    # Statistics
    path('stats/', views.media_library_stats, name='media_library_stats'),
    
    # TMDB API endpoints
    path('tmdb/popular/', views.TMDBPopularMoviesView.as_view(), name='tmdb_popular_movies'),
    path('tmdb/now-playing/', views.TMDBNowPlayingMoviesView.as_view(), name='tmdb_now_playing'),
    path('tmdb/top-rated/', views.TMDBTopRatedMoviesView.as_view(), name='tmdb_top_rated'),
    path('tmdb/tv-popular/', views.TMDBPopularTVShowsView.as_view(), name='tmdb_popular_tv'),
    path('tmdb/search/', views.TMDBSearchView.as_view(), name='tmdb_search'),
    path('tmdb/movie/<int:movie_id>/', views.TMDBMovieDetailView.as_view(), name='tmdb_movie_detail'),
    path('tmdb/tv/<int:tv_id>/', views.TMDBTVShowDetailView.as_view(), name='tmdb_tv_detail'),
    path('tmdb/import-movie/', views.import_tmdb_movie, name='import_tmdb_movie'),
    path('tmdb/import-tv/', views.import_tmdb_tv_show, name='import_tmdb_tv'),
]
