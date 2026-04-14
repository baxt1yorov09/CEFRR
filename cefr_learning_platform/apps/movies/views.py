"""
Views for movies and books app.
"""
from rest_framework import generics, status, permissions
from rest_framework.decorators import api_view, permission_classes
from rest_framework.response import Response
from django.utils import timezone
from django.db.models import Q, Count, Avg, F, Sum
from django.shortcuts import get_object_or_404
from drf_spectacular.utils import extend_schema

from .models import (
    Movie, MovieSubtitle, UserMovieProgress, Book, UserBookProgress,
    BookChapter, MediaLibraryStats, MediaRecommendation
)
from .serializers import (
    MovieSerializer, MovieDetailSerializer, MovieSubtitleSerializer,
    UserMovieProgressSerializer, BookSerializer, BookDetailSerializer,
    BookChapterSerializer, UserBookProgressSerializer, MediaLibraryStatsSerializer,
    MediaRecommendationSerializer, MovieProgressUpdateSerializer,
    BookProgressUpdateSerializer, MediaStatsSummarySerializer
)
from .services import tmdb_service, map_tmdb_movie_to_django, map_tmdb_tv_to_django


class MovieListView(generics.ListAPIView):
    """List available movies."""
    serializer_class = MovieSerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def get_queryset(self):
        queryset = Movie.objects.filter(is_published=True)
        
        # Filter by level
        level = self.request.query_params.get('level')
        if level:
            queryset = queryset.filter(level=level)
        
        # Filter by genre
        genre = self.request.query_params.get('genre')
        if genre:
            queryset = queryset.filter(genres__contains=[genre])
        
        # Filter by year
        year = self.request.query_params.get('year')
        if year:
            queryset = queryset.filter(year=year)
        
        # Filter by speaking speed
        speaking_speed = self.request.query_params.get('speaking_speed')
        if speaking_speed:
            queryset = queryset.filter(speaking_speed=speaking_speed)
        
        # Search
        search = self.request.query_params.get('search')
        if search:
            queryset = queryset.filter(
                Q(title__icontains=search) |
                Q(description__icontains=search) |
                Q(director__icontains=search) |
                Q(actors__contains=[search])
            )
        
        # Sort
        sort_by = self.request.query_params.get('sort', '-published_at')
        if sort_by in ['published_at', '-published_at', 'title', 'year', 'average_rating', 'duration_minutes']:
            queryset = queryset.order_by(sort_by)
        
        return queryset


class MovieDetailView(generics.RetrieveAPIView):
    """Get movie details with full content."""
    serializer_class = MovieDetailSerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def get_queryset(self):
        return Movie.objects.filter(is_published=True)
    
    def retrieve(self, request, *args, **kwargs):
        """Increment view count when movie is accessed."""
        movie = self.get_object()
        movie.view_count += 1
        movie.save(update_fields=['view_count'])
        
        # Create or update user progress
        progress, created = UserMovieProgress.objects.get_or_create(
            user=request.user,
            movie=movie,
            defaults={
                'started_at': timezone.now(),
                'last_watched_at': timezone.now()
            }
        )
        
        if not created:
            progress.last_watched_at = timezone.now()
            progress.save(update_fields=['last_watched_at'])
        
        return super().retrieve(request, *args, **kwargs)


class BookListView(generics.ListAPIView):
    """List available books."""
    serializer_class = BookSerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def get_queryset(self):
        queryset = Book.objects.filter(is_published=True)
        
        # Filter by level
        level = self.request.query_params.get('level')
        if level:
            queryset = queryset.filter(level=level)
        
        # Filter by type
        book_type = self.request.query_params.get('type')
        if book_type:
            queryset = queryset.filter(book_type=book_type)
        
        # Filter by genre
        genre = self.request.query_params.get('genre')
        if genre:
            queryset = queryset.filter(genres__contains=[genre])
        
        # Filter by author
        author = self.request.query_params.get('author')
        if author:
            queryset = queryset.filter(author__icontains=author)
        
        # Search
        search = self.request.query_params.get('search')
        if search:
            queryset = queryset.filter(
                Q(title__icontains=search) |
                Q(description__icontains=search) |
                Q(author__icontains=search)
            )
        
        # Sort
        sort_by = self.request.query_params.get('sort', '-published_at')
        if sort_by in ['published_at', '-published_at', 'title', 'author', 'average_rating', 'publication_year']:
            queryset = queryset.order_by(sort_by)
        
        return queryset


class BookDetailView(generics.RetrieveAPIView):
    """Get book details with full content."""
    serializer_class = BookDetailSerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def get_queryset(self):
        return Book.objects.filter(is_published=True)
    
    def retrieve(self, request, *args, **kwargs):
        """Increment read count when book is accessed."""
        book = self.get_object()
        book.read_count += 1
        book.save(update_fields=['read_count'])
        
        # Create or update user progress
        progress, created = UserBookProgress.objects.get_or_create(
            user=request.user,
            book=book,
            defaults={
                'started_at': timezone.now(),
                'last_read_at': timezone.now()
            }
        )
        
        if not created:
            progress.last_read_at = timezone.now()
            progress.save(update_fields=['last_read_at'])
        
        return super().retrieve(request, *args, **kwargs)


class UserMovieProgressListView(generics.ListAPIView):
    """List user's movie watching progress."""
    serializer_class = UserMovieProgressSerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def get_queryset(self):
        queryset = UserMovieProgress.objects.filter(user=self.request.user)
        
        # Filter by status
        status_filter = self.request.query_params.get('status')
        if status_filter == 'completed':
            queryset = queryset.filter(is_completed=True)
        elif status_filter == 'bookmarked':
            queryset = queryset.filter(is_bookmarked=True)
        elif status_filter == 'in_progress':
            queryset = queryset.filter(is_completed=False, percentage_watched__gt=0)
        
        return queryset.order_by('-last_watched_at')


class UserBookProgressListView(generics.ListAPIView):
    """List user's book reading progress."""
    serializer_class = UserBookProgressSerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def get_queryset(self):
        queryset = UserBookProgress.objects.filter(user=self.request.user)
        
        # Filter by status
        status_filter = self.request.query_params.get('status')
        if status_filter == 'completed':
            queryset = queryset.filter(is_completed=True)
        elif status_filter == 'bookmarked':
            queryset = queryset.filter(is_bookmarked=True)
        elif status_filter == 'in_progress':
            queryset = queryset.filter(is_completed=False, percentage_read__gt=0)
        
        return queryset.order_by('-last_read_at')


class UpdateMovieProgressView(generics.GenericAPIView):
    """Update movie watching progress."""
    serializer_class = MovieProgressUpdateSerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def post(self, request, *args, **kwargs):
        """Update user's movie watching progress."""
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        
        movie_id = serializer.validated_data['movie_id']
        current_position = serializer.validated_data['current_position']
        watch_time_seconds = serializer.validated_data['watch_time_seconds']
        
        try:
            movie = Movie.objects.get(id=movie_id)
        except Movie.DoesNotExist:
            return Response(
                {'error': 'Movie not found'},
                status=status.HTTP_404_NOT_FOUND
            )
        
        # Get or create progress
        progress, created = UserMovieProgress.objects.get_or_create(
            user=request.user,
            movie=movie,
            defaults={
                'current_position': current_position,
                'started_at': timezone.now()
            }
        )
        
        # Update progress
        progress.update_progress(current_position, watch_time_seconds)
        progress.last_position = current_position
        progress.save(update_fields=['last_position'])
        
        # Update daily stats
        self.update_daily_stats(request.user, watch_time_seconds, movie_type='movie')
        
        return Response({
            'message': 'Progress updated successfully',
            'percentage_watched': progress.percentage_watched,
            'current_position': progress.current_position,
            'is_completed': progress.is_completed
        })
    
    def update_daily_stats(self, user, time_seconds, movie_type):
        """Update daily media statistics."""
        today = timezone.now().date()
        
        stats, created = MediaLibraryStats.objects.get_or_create(
            user=user,
            date=today,
            defaults={
                'movies_watched': 0,
                'movie_time_minutes': 0,
                'books_read': 0,
                'book_time_minutes': 0,
                'audiobooks_listened': 0,
                'audiobook_time_minutes': 0
            }
        )
        
        if movie_type == 'movie':
            stats.movie_time_minutes += time_seconds // 60
            if stats.movies_watched == 0:
                stats.movies_watched += 1
        
        stats.save()


class UpdateBookProgressView(generics.GenericAPIView):
    """Update book reading/listening progress."""
    serializer_class = BookProgressUpdateSerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def post(self, request, *args, **kwargs):
        """Update user's book progress."""
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        
        book_id = serializer.validated_data['book_id']
        progress_type = serializer.validated_data['progress_type']
        current_position = serializer.validated_data['current_position']
        time_seconds = serializer.validated_data['time_seconds']
        
        try:
            book = Book.objects.get(id=book_id)
        except Book.DoesNotExist:
            return Response(
                {'error': 'Book not found'},
                status=status.HTTP_404_NOT_FOUND
            )
        
        # Get or create progress
        progress, created = UserBookProgress.objects.get_or_create(
            user=request.user,
            book=book,
            defaults={
                'started_at': timezone.now()
            }
        )
        
        # Update progress based on type
        if progress_type == 'reading':
            pages_read = current_position - progress.current_page
            progress.update_reading_progress(pages_read, time_seconds)
        else:  # listening
            progress.update_listening_progress(current_position, time_seconds)
            progress.last_listened_at = timezone.now()
            progress.save(update_fields=['last_listened_at'])
        
        # Update daily stats
        self.update_daily_stats(request.user, time_seconds, book_type=book.book_type)
        
        return Response({
            'message': 'Progress updated successfully',
            'progress_type': progress_type,
            'percentage_read': progress.percentage_read,
            'audio_percentage_completed': progress.audio_percentage_completed,
            'is_completed': progress.is_completed
        })
    
    def update_daily_stats(self, user, time_seconds, book_type):
        """Update daily media statistics."""
        today = timezone.now().date()
        
        stats, created = MediaLibraryStats.objects.get_or_create(
            user=user,
            date=today
        )
        
        if book_type in ['ebook', 'both']:
            stats.book_time_minutes += time_seconds // 60
            if stats.books_read == 0:
                stats.books_read += 1
        
        if book_type in ['audiobook', 'both']:
            stats.audiobook_time_minutes += time_seconds // 60
            if stats.audiobooks_listened == 0:
                stats.audiobooks_listened += 1
        
        stats.save()


class MediaRecommendationListView(generics.ListAPIView):
    """List personalized media recommendations."""
    serializer_class = MediaRecommendationSerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def get_queryset(self):
        queryset = MediaRecommendation.objects.filter(
            user=self.request.user,
            is_viewed=False
        )
        
        # Filter by content type
        content_type = self.request.query_params.get('type')
        if content_type:
            queryset = queryset.filter(content_type=content_type)
        
        return queryset.order_by('-score', '-created_at')[:20]


@api_view(['GET'])
@permission_classes([permissions.IsAuthenticated])
def media_library_stats(request):
    """Get user's media library statistics."""
    user = request.user
    
    # Basic stats
    total_movies = UserMovieProgress.objects.filter(
        user=user, is_completed=True
    ).count()
    
    total_books = UserBookProgress.objects.filter(
        user=user, is_completed=True, book__book_type__in=['ebook', 'both']
    ).count()
    
    total_audiobooks = UserBookProgress.objects.filter(
        user=user, is_completed=True, book__book_type__in=['audiobook', 'both']
    ).count()
    
    # Time stats
    total_watch_time = UserMovieProgress.objects.filter(
        user=user
    ).aggregate(total=Sum('total_watch_time'))['total'] or 0
    
    total_read_time = UserBookProgress.objects.filter(
        user=user
    ).aggregate(total=Sum('total_reading_time'))['total'] or 0
    
    total_listen_time = UserBookProgress.objects.filter(
        user=user
    ).aggregate(total=Sum('total_listening_time'))['total'] or 0
    
    # Streak
    current_streak = user.current_streak
    longest_streak = user.longest_streak
    
    # Learning stats
    vocabulary_learned = UserMovieProgress.objects.filter(
        user=user, is_completed=True
    ).count() * 10 + UserBookProgress.objects.filter(
        user=user, is_completed=True
    ).count() * 15  # Estimate vocabulary learned
    
    phrases_learned = UserMovieProgress.objects.filter(
        user=user, is_completed=True
    ).count() * 5 + UserBookProgress.objects.filter(
        user=user, is_completed=True
    ).count() * 8  # Estimate phrases learned
    
    # Average rating
    movie_ratings = UserMovieProgress.objects.filter(
        user=user, user_rating__isnull=False
    ).aggregate(avg=Avg('user_rating'))['avg'] or 0
    
    book_ratings = UserBookProgress.objects.filter(
        user=user, user_rating__isnull=False
    ).aggregate(avg=Avg('user_rating'))['avg'] or 0
    
    total_ratings = (movie_ratings + book_ratings) / 2 if (movie_ratings + book_ratings) > 0 else 0
    
    # Completion rate
    total_movies_started = UserMovieProgress.objects.filter(user=user).count()
    total_books_started = UserBookProgress.objects.filter(user=user).count()
    
    completion_rate = 0
    if (total_movies_started + total_books_started) > 0:
        completion_rate = ((total_movies + total_books) / (total_movies_started + total_books_started)) * 100
    
    data = {
        'total_movies': total_movies,
        'total_books': total_books,
        'total_audiobooks': total_audiobooks,
        'total_watch_time': total_watch_time // 60,  # Convert to minutes
        'total_read_time': total_read_time // 60,
        'total_listen_time': total_listen_time // 60,
        'current_streak': current_streak,
        'longest_streak': longest_streak,
        'vocabulary_learned': vocabulary_learned,
        'phrases_learned': phrases_learned,
        'average_rating': round(total_ratings, 1),
        'completion_rate': round(completion_rate, 1)
    }
    
    serializer = MediaStatsSummarySerializer(data)
    return Response(serializer.data)


@api_view(['POST'])
@permission_classes([permissions.IsAuthenticated])
def bookmark_movie(request, movie_id):
    """Bookmark or unbookmark a movie."""
    try:
        movie = Movie.objects.get(id=movie_id)
    except Movie.DoesNotExist:
        return Response(
            {'error': 'Movie not found'},
            status=status.HTTP_404_NOT_FOUND
        )
    
    progress, created = UserMovieProgress.objects.get_or_create(
        user=request.user,
        movie=movie
    )
    
    progress.is_bookmarked = not progress.is_bookmarked
    progress.save(update_fields=['is_bookmarked'])
    
    return Response({
        'is_bookmarked': progress.is_bookmarked,
        'message': 'Movie bookmarked' if progress.is_bookmarked else 'Bookmark removed'
    })


@api_view(['POST'])
@permission_classes([permissions.IsAuthenticated])
def bookmark_book(request, book_id):
    """Bookmark or unbookmark a book."""
    try:
        book = Book.objects.get(id=book_id)
    except Book.DoesNotExist:
        return Response(
            {'error': 'Book not found'},
            status=status.HTTP_404_NOT_FOUND
        )
    
    progress, created = UserBookProgress.objects.get_or_create(
        user=request.user,
        book=book
    )
    
    progress.is_bookmarked = not progress.is_bookmarked
    progress.save(update_fields=['is_bookmarked'])
    
    return Response({
        'is_bookmarked': progress.is_bookmarked,
        'message': 'Book bookmarked' if progress.is_bookmarked else 'Bookmark removed'
    })


@api_view(['POST'])
@permission_classes([permissions.IsAuthenticated])
def rate_movie(request, movie_id):
    """Rate a movie."""
    try:
        movie = Movie.objects.get(id=movie_id)
    except Movie.DoesNotExist:
        return Response(
            {'error': 'Movie not found'},
            status=status.HTTP_404_NOT_FOUND
        )
    
    rating = request.data.get('rating')
    if not rating or not (1 <= rating <= 5):
        return Response(
            {'error': 'Rating must be between 1 and 5'},
            status=status.HTTP_400_BAD_REQUEST
        )
    
    progress, created = UserMovieProgress.objects.get_or_create(
        user=request.user,
        movie=movie
    )
    
    progress.user_rating = rating
    progress.save(update_fields=['user_rating'])
    
    # Update movie average rating
    ratings = UserMovieProgress.objects.filter(
        movie=movie, user_rating__isnull=False
    ).aggregate(avg=Avg('user_rating'))['avg']
    
    movie.average_rating = round(ratings, 1) if ratings else 0
    movie.save(update_fields=['average_rating'])
    
    return Response({
        'message': 'Rating submitted successfully',
        'rating': rating,
        'average_rating': movie.average_rating
    })


@api_view(['POST'])
@permission_classes([permissions.IsAuthenticated])
def rate_book(request, book_id):
    """Rate a book."""
    try:
        book = Book.objects.get(id=book_id)
    except Book.DoesNotExist:
        return Response(
            {'error': 'Book not found'},
            status=status.HTTP_404_NOT_FOUND
        )
    
    rating = request.data.get('rating')
    if not rating or not (1 <= rating <= 5):
        return Response(
            {'error': 'Rating must be between 1 and 5'},
            status=status.HTTP_400_BAD_REQUEST
        )
    
    progress, created = UserBookProgress.objects.get_or_create(
        user=request.user,
        book=book
    )
    
    progress.user_rating = rating
    progress.save(update_fields=['user_rating'])
    
    # Update book average rating
    ratings = UserBookProgress.objects.filter(
        book=book, user_rating__isnull=False
    ).aggregate(avg=Avg('user_rating'))['avg']
    
    book.average_rating = round(ratings, 1) if ratings else 0
    book.save(update_fields=['average_rating'])
    
    return Response({
        'message': 'Rating submitted successfully',
        'rating': rating,
        'average_rating': book.average_rating
    })


# TMDB API Views

class TMDBPopularMoviesView(generics.ListAPIView):
    """Get popular movies from TMDB API."""
    permission_classes = [permissions.IsAuthenticated]
    
    def get(self, request, *args, **kwargs):
        page = int(request.query_params.get('page', 1))
        data = tmdb_service.get_popular_movies(page)
        
        if data:
            return Response(data)
        return Response(
            {'error': 'Failed to fetch popular movies'},
            status=status.HTTP_500_INTERNAL_SERVER_ERROR
        )


class TMDBNowPlayingMoviesView(generics.ListAPIView):
    """Get now playing movies from TMDB API."""
    permission_classes = [permissions.IsAuthenticated]
    
    def get(self, request, *args, **kwargs):
        page = int(request.query_params.get('page', 1))
        data = tmdb_service.get_now_playing_movies(page)
        
        if data:
            return Response(data)
        return Response(
            {'error': 'Failed to fetch now playing movies'},
            status=status.HTTP_500_INTERNAL_SERVER_ERROR
        )


class TMDBTopRatedMoviesView(generics.ListAPIView):
    """Get top rated movies from TMDB API."""
    permission_classes = [permissions.IsAuthenticated]
    
    def get(self, request, *args, **kwargs):
        page = int(request.query_params.get('page', 1))
        data = tmdb_service.get_top_rated_movies(page)
        
        if data:
            return Response(data)
        return Response(
            {'error': 'Failed to fetch top rated movies'},
            status=status.HTTP_500_INTERNAL_SERVER_ERROR
        )


class TMDBPopularTVShowsView(generics.ListAPIView):
    """Get popular TV shows from TMDB API."""
    permission_classes = [permissions.IsAuthenticated]
    
    def get(self, request, *args, **kwargs):
        page = int(request.query_params.get('page', 1))
        data = tmdb_service.get_popular_tv_shows(page)
        
        if data:
            return Response(data)
        return Response(
            {'error': 'Failed to fetch popular TV shows'},
            status=status.HTTP_500_INTERNAL_SERVER_ERROR
        )


class TMDBSearchView(generics.ListAPIView):
    """Search movies and TV shows from TMDB API."""
    permission_classes = [permissions.IsAuthenticated]
    
    def get(self, request, *args, **kwargs):
        query = request.query_params.get('query', '')
        page = int(request.query_params.get('page', 1))
        search_type = request.query_params.get('type', 'movie')  # movie, tv, or both
        
        if not query:
            return Response(
                {'error': 'Search query is required'},
                status=status.HTTP_400_BAD_REQUEST
            )
        
        results = {}
        
        if search_type in ['movie', 'both']:
            movie_data = tmdb_service.search_movies(query, page)
            if movie_data:
                results['movies'] = movie_data
        
        if search_type in ['tv', 'both']:
            tv_data = tmdb_service.search_tv_shows(query, page)
            if tv_data:
                results['tv_shows'] = tv_data
        
        if results:
            return Response(results)
        return Response(
            {'error': 'No results found'},
            status=status.HTTP_404_NOT_FOUND
        )


class TMDBMovieDetailView(generics.RetrieveAPIView):
    """Get detailed movie information from TMDB API."""
    permission_classes = [permissions.IsAuthenticated]
    
    def get(self, request, movie_id, *args, **kwargs):
        data = tmdb_service.get_movie_details(movie_id)
        
        if data:
            # Get additional data
            credits = tmdb_service.get_movie_credits(movie_id)
            videos = tmdb_service.get_movie_videos(movie_id)
            recommendations = tmdb_service.get_movie_recommendations(movie_id)
            
            # Enhance the movie data
            if credits:
                data['credits'] = credits
            if videos:
                data['videos'] = videos
            if recommendations:
                data['recommendations'] = recommendations
            
            return Response(data)
        return Response(
            {'error': 'Movie not found'},
            status=status.HTTP_404_NOT_FOUND
        )


class TMDBTVShowDetailView(generics.RetrieveAPIView):
    """Get detailed TV show information from TMDB API."""
    permission_classes = [permissions.IsAuthenticated]
    
    def get(self, request, tv_id, *args, **kwargs):
        data = tmdb_service.get_tv_show_details(tv_id)
        
        if data:
            # Get additional data
            credits = tmdb_service.get_tv_show_credits(tv_id)
            videos = tmdb_service.get_tv_show_videos(tv_id)
            recommendations = tmdb_service.get_tv_show_recommendations(tv_id)
            
            # Enhance the TV show data
            if credits:
                data['credits'] = credits
            if videos:
                data['videos'] = videos
            if recommendations:
                data['recommendations'] = recommendations
            
            return Response(data)
        return Response(
            {'error': 'TV show not found'},
            status=status.HTTP_404_NOT_FOUND
        )


@api_view(['POST'])
@permission_classes([permissions.IsAuthenticated])
def import_tmdb_movie(request):
    """Import a movie from TMDB to local database."""
    movie_id = request.data.get('movie_id')
    if not movie_id:
        return Response(
            {'error': 'Movie ID is required'},
            status=status.HTTP_400_BAD_REQUEST
        )
    
    # Get movie data from TMDB
    tmdb_movie = tmdb_service.get_movie_details(movie_id)
    if not tmdb_movie:
        return Response(
            {'error': 'Movie not found in TMDB'},
            status=status.HTTP_404_NOT_FOUND
        )
    
    # Map TMDB data to Django format
    movie_data = map_tmdb_movie_to_django(tmdb_movie)
    
    # Check if movie already exists
    existing_movie = Movie.objects.filter(
        title=movie_data['title'],
        year=movie_data['year']
    ).first()
    
    if existing_movie:
        return Response({
            'message': 'Movie already exists',
            'movie_id': existing_movie.id
        })
    
    # Create new movie
    try:
        movie = Movie.objects.create(**movie_data)
        return Response({
            'message': 'Movie imported successfully',
            'movie_id': movie.id,
            'movie': MovieSerializer(movie).data
        })
    except Exception as e:
        return Response(
            {'error': f'Failed to import movie: {str(e)}'},
            status=status.HTTP_500_INTERNAL_SERVER_ERROR
        )


@api_view(['POST'])
@permission_classes([permissions.IsAuthenticated])
def import_tmdb_tv_show(request):
    """Import a TV show from TMDB to local database."""
    tv_id = request.data.get('tv_id')
    if not tv_id:
        return Response(
            {'error': 'TV show ID is required'},
            status=status.HTTP_400_BAD_REQUEST
        )
    
    # Get TV show data from TMDB
    tmdb_tv = tmdb_service.get_tv_show_details(tv_id)
    if not tmdb_tv:
        return Response(
            {'error': 'TV show not found in TMDB'},
            status=status.HTTP_404_NOT_FOUND
        )
    
    # Map TMDB data to Django format
    movie_data = map_tmdb_tv_to_django(tmdb_tv)
    
    # Check if TV show already exists
    existing_movie = Movie.objects.filter(
        title=movie_data['title'],
        year=movie_data['year']
    ).first()
    
    if existing_movie:
        return Response({
            'message': 'TV show already exists',
            'movie_id': existing_movie.id
        })
    
    # Create new movie (TV show)
    try:
        movie = Movie.objects.create(**movie_data)
        return Response({
            'message': 'TV show imported successfully',
            'movie_id': movie.id,
            'movie': MovieSerializer(movie).data
        })
    except Exception as e:
        return Response(
            {'error': f'Failed to import TV show: {str(e)}'},
            status=status.HTTP_500_INTERNAL_SERVER_ERROR
        )
