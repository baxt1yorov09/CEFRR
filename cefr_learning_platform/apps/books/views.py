"""
Views for books and audiobooks library.
"""
from rest_framework import generics, status, permissions
from rest_framework.decorators import api_view, permission_classes
from rest_framework.response import Response
from django.utils import timezone
from django.db.models import Q, Count, Avg, Sum
from django.shortcuts import get_object_or_404
from django.core.files.storage import default_storage
from django.http import HttpResponse
import json

from .models import (
    Book, ReadingProgress, BookNote, BookRating, Bookmark, VocabularyWord,
    ReadingChallenge, UserChallengeProgress, BookClub, DiscussionThread,
    DiscussionMessage, ReadingSession, Recommendation
)
from .serializers import (
    BookSerializer, BookListSerializer, ReadingProgressSerializer, BookNoteSerializer,
    BookRatingSerializer, BookmarkSerializer, VocabularyWordSerializer,
    ReadingChallengeSerializer, UserChallengeProgressSerializer, BookClubSerializer,
    DiscussionThreadSerializer, DiscussionMessageSerializer, ReadingSessionSerializer,
    RecommendationSerializer, CreateBookNoteSerializer, CreateBookRatingSerializer,
    CreateBookmarkSerializer, UpdateReadingProgressSerializer, BookSearchSerializer,
    ReadingStatsSerializer, BookClubJoinSerializer, CreateDiscussionSerializer,
    DiscussionMessageCreateSerializer, StartReadingSessionSerializer, EndReadingSessionSerializer,
    ChallengeParticipationSerializer, UpdateChallengeProgressSerializer,
    RecommendationFeedbackSerializer, BookClubCreateSerializer, BookClubUpdateSerializer,
    VocabularyReviewSerializer
)


class BookListView(generics.ListAPIView):
    """Book list view with search and filtering."""
    serializer_class = BookListSerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def get_queryset(self):
        queryset = Book.objects.filter(is_active=True)
        
        # Apply filters
        level = self.request.query_params.get('level')
        genre = self.request.query_params.get('genre')
        author = self.request.query_params.get('author')
        min_rating = self.request.query_params.get('min_rating')
        is_premium = self.request.query_params.get('is_premium')
        has_audiobook = self.request.params.get('has_audiobook')
        is_featured = self.request.query_params.get('is_featured')
        
        if level:
            queryset = queryset.filter(level=level)
        
        if genre:
            queryset = queryset.filter(genre=genre)
        
        if author:
            queryset = queryset.filter(author__icontains=author)
        
        if min_rating:
            queryset = queryset.filter(average_rating__gte=min_rating)
        
        if is_premium:
            queryset = queryset.filter(is_premium=is_premium.lower() == 'true')
        
        if has_audiobook:
            queryset = queryset.filter(audiobook_file__isnull=False)
        
        if is_featured:
            queryset = queryset.filter(is_featured=is_featured.lower() == 'true')
        
        return queryset.order_by('-average_rating', '-created_at')


class BookDetailView(generics.RetrieveAPIView):
    """Book detail view."""
    serializer_class = BookSerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def get_queryset(self):
        return Book.objects.filter(is_active=True)


class ReadingProgressView(generics.RetrieveUpdateAPIView):
    """Reading progress view."""
    serializer_class = ReadingProgressSerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def get_object(self):
        book_id = self.kwargs.get('book_id')
        user = self.request.user
        
        progress, created = ReadingProgress.objects.get_or_create(
            user=user,
            book_id=book_id
        )
        
        return progress
    
    def update(self, request, *args, **kwargs):
        """Update reading progress."""
        progress = self.get_object()
        serializer = UpdateReadingProgressSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        
        # Update fields
        for field, value in serializer.validated_data.items():
            if hasattr(progress, field):
                setattr(progress, field, value)
        
        # Update progress percentage
        progress.update_progress()
        
        # Add reading time if provided
        if 'time_spent' in serializer.validated_data:
            progress.add_reading_time(serializer.validated_data['time_spent'])
        
        return Response(ReadingProgressSerializer(progress).data)


class BookNoteListView(generics.ListCreateAPIView):
    """Book notes list and create view."""
    permission_classes = [permissions.IsAuthenticated]
    
    def get_serializer_class(self):
        if self.request.method == 'POST':
            return CreateBookNoteSerializer
        return BookNoteSerializer
    
    def get_queryset(self):
        book_id = self.kwargs.get('book_id')
        return BookNote.objects.filter(
            user=self.request.user,
            book_id=book_id
        ).order_by('page', 'created_at')
    
    def perform_create(self, serializer):
        """Create book note."""
        book_id = self.kwargs.get('book_id')
        book = get_object_or_404(Book, id=book_id)
        
        note = serializer.save(
            user=self.request.user,
            book=book
        )
        
        return note


class BookNoteDetailView(generics.RetrieveUpdateDestroyAPIView):
    """Book note detail view."""
    serializer_class = BookNoteSerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def get_queryset(self):
        return BookNote.objects.filter(
            user=self.request.user,
            book_id=self.kwargs.get('book_id')
        )


class BookRatingView(generics.CreateAPIView):
    """Book rating view."""
    permission_classes = [permissions.IsAuthenticated]
    
    def post(self, request, *args, **kwargs):
        book_id = self.kwargs.get('book_id')
        book = get_object_or_404(Book, id=book_id)
        
        serializer = CreateBookRatingSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        
        # Create or update rating
        rating, created = BookRating.objects.update_or_create(
            user=request.user,
            book=book,
            defaults={
                'rating': serializer.validated_data['rating'],
                'review': serializer.validated_data.get('review', '')
            }
        )
        
        if not created:
            # Update existing rating
            rating.rating = serializer.validated_data['rating']
            rating.review = serializer.validated_data.get('review', '')
            rating.save()
        
        # Update book's average rating
        book.update_rating()
        
        return Response({
            'message': 'Rating saved successfully',
            'rating': rating.rating
        })


class BookmarkListView(generics.ListCreateAPIView):
    """Bookmark list and create view."""
    permission_classes = [permissions.IsAuthenticated]
    
    def get_serializer_class(self):
        if self.request.method == 'POST':
            return CreateBookmarkSerializer
        return BookmarkSerializer
    
    def get_queryset(self):
        book_id = self.kwargs.get('book_id')
        return Bookmark.objects.filter(
            user=self.request.user,
            book_id=book_id
        ).order_by('-created_at')
    
    def perform_create(self, serializer):
        """Create bookmark."""
        book_id = self.kwargs.get('book_id')
        book = get_object_or_404(Book, id=book_id)
        
        bookmark = serializer.save(
            user=self.request.user,
            book=book
        )
        
        return bookmark


class VocabularyWordListView(generics.ListAPIView):
    """Vocabulary words list view."""
    serializer_class = VocabularyWordSerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def get_queryset(self):
        book_id = self.kwargs.get('book_id')
        return VocabularyWord.objects.filter(
            user=self.request.user,
            book_id=book_id
        ).order_by('-created_at')


class VocabularyWordDetailView(generics.RetrieveUpdateDestroyAPIView):
    """Vocabulary word detail view."""
    serializer_class = VocabularyWordSerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def get_queryset(self):
        return VocabularyWord.objects.filter(
            user=self.request.user,
            book_id=self.kwargs.get('book_id')
        )


@api_view(['POST'])
@permission_classes([permissions.IsAuthenticated])
def review_vocabulary(request, word_id):
    """Review vocabulary word."""
    vocabulary = get_object_or_404(
        VocabularyWord,
        id=word_id,
        user=request.user
    )
    
    serializer = VocabularyReviewSerializer(data=request.data)
    serializer.is_valid(raise_exception=True)
    
    if serializer.validated_data.get('is_learned'):
        vocabulary.mastery_score = 1.0
        vocabulary.save(update_fields=['mastery_score'])
    else:
        vocabulary.increment_mastery(serializer.validated_data.get('increment', 0.1))
    
    return Response({
        'message': 'Vocabulary reviewed successfully',
        'mastery_score': vocabulary.mastery_score
    })


class ReadingChallengeListView(generics.ListAPIView):
    """Reading challenges list view."""
    serializer_class = ReadingChallengeSerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def get_queryset(self):
        return ReadingChallenge.objects.filter(is_active=True).order_by('-created_at')


@api_view(['POST'])
@permission_classes([permissions.IsAuthenticated])
def join_challenge(request):
    """Join reading challenge."""
    serializer = ChallengeParticipationSerializer(data=request.data)
    serializer.is_valid(raise_exception=True)
    
    challenge = get_object_or_404(ReadingChallenge, id=serializer.validated_data['challenge_id'])
    
    progress, created = UserChallengeProgress.objects.get_or_create(
        user=request.user,
        challenge=challenge,
        defaults={
            'status': 'not_started'
        }
    )
    
    if created:
        progress.status = 'in_progress'
        progress.started_at = timezone.now()
        progress.save()
    
    return Response({
        'message': 'Challenge joined successfully',
        'status': progress.status
    })


class UserChallengeProgressListView(generics.ListAPIView):
    """User challenge progress list view."""
    serializer_class = UserChallengeProgressSerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def get_queryset(self):
        return UserChallengeProgress.objects.filter(user=self.request.user).order_by('-updated_at')


@api_view(['POST'])
@permission_classes([permissions.IsAuthenticated])
def update_challenge_progress(request, progress_id):
    """Update challenge progress."""
    progress = get_object_or_404(
        UserChallengeProgress,
        id=progress_id,
        user=request.user
    )
    
    serializer = UpdateChallengeProgressSerializer(data=request.data)
    serializer.is_valid(raise_exception=True)
    
    # Update progress
    for field, value in serializer.validated_data.items():
        if hasattr(progress, field):
            setattr(progress, field, value)
    
    # Check if challenge is completed
    challenge = progress.challenge
    total_target = 0
    
    if challenge.target_books > 0:
        total_target = challenge.target_books
        progress.books_completed = min(progress.books_completed, total_target)
    
    if challenge.target_pages > 0:
        total_target = max(total_target, challenge.target_pages)
        progress.pages_read = min(progress.pages_read, total_target)
    
    if challenge.target_minutes > 0:
        total_target = max(total_target, challenge.target_minutes)
        progress.minutes_read = min(progress.minutes_read, total_target)
    
    # Calculate progress percentage
    if total_target > 0:
        progress.progress_percentage = (
            (progress.books_completed + progress.pages_read + progress.minutes_read) / total_target
        ) * 100
    
    # Check if completed
    if progress.progress_percentage >= 100 and not progress.completed:
        progress.status = 'completed'
        progress.completed_at = timezone.now()
        progress.save(update_fields=['books_completed', 'pages_read', 'minutes_read', 'progress_percentage', 'status', 'completed_at'])
    
    return Response(UserChallengeProgressSerializer(progress).data)


class BookClubListView(generics.ListAPIView):
    """Book club list view."""
    serializer_class = BookClubSerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def get_queryset(self):
        queryset = BookClub.objects.filter(is_active=True)
        
        # Apply filters
        level = self.request.query_params.get('level')
        is_public = self.request.query_params.get('is_public')
        
        if level:
            queryset = queryset.filter(level=level)
        
        if is_public:
            queryset = queryset.filter(is_public=is_public.lower() == 'true')
        
        return queryset.order_by('-created_at')


class BookClubDetailView(generics.RetrieveUpdateDestroyAPIView):
    """Book club detail view."""
    serializer_class = BookClubSerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def get_queryset(self):
        return BookClub.objects.filter(is_active=True)


@api_view(['POST'])
@permission_classes([permissions.IsAuthenticated])
def join_book_club(request):
    """Join book club."""
    serializer = BookClubJoinSerializer(data=request.data)
    serializer.is_valid(raise_exception=True)
    
    club = get_object_or_404(BookClub, id=serializer.validated_data['club_id'])
    
    if club.add_member(request.user):
        return Response({
            'message': 'Joined book club successfully',
            'member_count': club.get_member_count()
        })
    else:
        return Response({
            'error': 'Book club is full'
            }, status=status.HTTP_400_BAD_REQUEST)


class DiscussionThreadListView(generics.ListCreateAPIView):
    """Discussion thread list and create view."""
    permission_classes = [permissions.IsAuthenticated]
    
    def get_serializer_class(self):
        if self.request.method == 'POST':
            return CreateDiscussionSerializer
        return DiscussionThreadSerializer
    
    def get_queryset(self):
        club_id = self.kwargs.get('club_id')
        return DiscussionThread.objects.filter(
            book_club_id=club_id
        ).order_by('-is_pinned', '-updated_at')
    
    def perform_create(self, serializer):
        """Create discussion thread."""
        club_id = self.kwargs.get('club_id')
        club = get_object_or_404(BookClub, id=club_id)
        
        thread = serializer.save(
            book_club=club,
            created_by=self.request.user
        )
        
        return thread


class DiscussionMessageListView(generics.ListCreateAPIView):
    """Discussion message list and create view."""
    permission_classes = [permissions.IsAuthenticated]
    
    def get_serializer_class(self):
        return DiscussionMessageCreateSerializer
    
    def get_queryset(self):
        thread_id = self.kwargs.get('thread_id')
        return DiscussionMessage.objects.filter(
            thread_id=thread_id
        ).order_by('created_at')
    
    def perform_create(self, serializer):
        """Create discussion message."""
        thread_id = self.kwargs.get('thread_id')
        thread = get_object_or_404(DiscussionThread, id=thread_id)
        
        message = serializer.save(
            thread=thread,
            user=self.request.user
        )
        
        # Update thread's updated_at
        thread.save()
        
        return message


class ReadingSessionListView(generics.ListCreateAPIView):
    """Reading session list and create view."""
    serializer_class = ReadingSessionSerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def get_queryset(self):
        return ReadingSession.objects.filter(
            user=self.request.user
        ).order_by('-created_at')
    
    def perform_create(self, serializer):
        """Create reading session."""
        book_id = serializer.validated_data['book_id']
        book = get_object_or_404(Book, id=book_id)
        
        session = serializer.save(
            user=self.request.user,
            book=book,
            start_time=timezone.now()
        )
        
        return session


@api_view(['POST'])
@permission_classes([permissions.IsAuthenticated])
def end_reading_session(request, session_id):
    """End reading session."""
    session = get_object_or_404(
        ReadingSession,
        id=session_id,
        user=request.user
    )
    
    serializer = EndReadingSessionSerializer(data=request.data)
    serializer.is_valid(raise_exception=True)
    
    # Update session
    session.end_time = timezone.now()
    session.duration_minutes = int((session.end_time - session.start_time).total_seconds() / 60)
    
    if 'pages_read' in serializer.validated_data:
        session.pages_read = serializer.validated_data['pages_read']
    
    if 'comprehension_score' in serializer.validated_data:
        session.comprehension_score = serializer.validated_data['comprehension_score']
    
    session.save(update_fields=['end_time', 'duration_minutes', 'pages_read', 'comprehension_score'])
    
    # Update reading progress
    progress = ReadingProgress.objects.get_or_create(
        user=request.user,
        book=session.book
    )
    progress.add_reading_time(session.duration_minutes)
    if session.pages_read > 0:
        progress.current_page += session.pages_read
        progress.update_progress()
    
    return Response(ReadingSessionSerializer(session).data)


@api_view(['GET'])
@permission_classes([permissions.IsAuthenticated])
def reading_stats(request):
    """Get user's reading statistics."""
    user = request.user
    
    # Get reading progress data
    completed_books = ReadingProgress.objects.filter(
        user=user,
        completed=True
    ).count()
    
    total_pages = ReadingProgress.objects.filter(user=user).aggregate(
        total=Sum('current_page')
    )['total'] or 0
    
    total_time = ReadingProgress.objects.filter(user=user).aggregate(
        total=Sum('time_spent')
    )['total'] or 0
    
    # Calculate reading streak
    recent_dates = ReadingProgress.objects.filter(
        user=user,
        last_read__date__gte=timezone.now() - timezone.timedelta(days=30)
    ).values_list('last_read__date', flat=True)
    
    streak = 0
    today = timezone.now().date()
    
    for i, date in enumerate(recent_dates):
        expected_date = today - timezone.timedelta(days=i)
        if date == expected_date:
            streak += 1
        else:
            break
    
    # Get favorite genre and author
    favorite_genre = ReadingProgress.objects.filter(
        user=user,
        completed=True
    ).values('book__genre').annotate(
        count=Count('book__genre')
    ).order_by('-count').first()
    
    favorite_author = ReadingProgress.objects.filter(
        user=user,
        completed=True
    ).values('book__author').annotate(
        count=Count('book__author')
    ).order_by('-count').first()
    
    # Calculate average reading speed
    total_pages = total_time * 200  # Rough estimate: 200 words per minute
    average_speed = total_pages / max(total_time, 1) if total_time > 0 else 0
    
    # Get vocabulary count
    vocabulary_count = VocabularyWord.objects.filter(user=user).count()
    
    # Get current level from user profile
    current_level = user.current_level if hasattr(user, 'current_level') else 'B1'
    
    # Calculate monthly goal progress (assuming 30 pages per month)
    monthly_goal = 30
    pages_this_month = ReadingProgress.objects.filter(
        user=user,
        last_read__month=timezone.now().month,
        last_read__year=timezone.now().year
    ).aggregate(total=Sum('current_page'))['total'] or 0
    
    monthly_goal_progress = (pages_this_month / monthly_goal) * 100 if monthly_goal > 0 else 0
    
    data = {
        'total_books_read': completed_books,
        'total_pages_read': total_pages,
        'total_reading_time': total_time,
        'current_streak_days': streak,
        'favorite_genre': favorite_genre['book__genre'] if favorite_genre else '',
        'favorite_author': favorite_author['book__author'] if favorite_author else '',
        'average_reading_speed': average_speed,
        'vocabulary_words_learned': vocabulary_count,
        'current_level': current_level,
        'monthly_goal_progress': monthly_goal_progress
    }
    
    serializer = ReadingStatsSerializer(data)
    return Response(serializer.data)


@api_view(['GET'])
@permission_classes([permissions.IsAuthenticated])
def book_search(request):
    """Search books."""
    serializer = BookSearchSerializer(data=request.query_params)
    serializer.is_valid(raise_exception=True)
    
    queryset = Book.objects.filter(is_active=True)
    
    # Apply search filters
    if serializer.validated_data['query']:
        queryset = queryset.filter(
            Q(title__icontains=serializer.validated_data['query']) |
            Q(author__icontains=serializer.validated_data['query']) |
            Q(description__icontains=serializer.validated_data['query'])
        )
    
    if serializer.validated_data.get('level'):
        queryset = queryset.filter(level=serializer.validated_data['level'])
    
    if serializer.validated_data.get('genre'):
        queryset = queryset.filter(genre=serializer.validated_data['genre'])
    
    if serializer.validated_data.get('author'):
        queryset = queryset.filter(author__icontains=serializer.validated_data['author'])
    
    if serializer.validated_data.get('min_rating'):
        queryset = queryset.filter(average_rating__gte=serializer.validated_data['min_rating'])
    
    if serializer.validated_data.get('is_free'):
        queryset = queryset.filter(unlock_price=0)
    
    if serializer.validated_data.get('has_audiobook'):
        queryset = queryset.filter(audiobook_file__isnull=False)
    
    # Pagination
    page = serializer.validated_data.get('page', 1)
    page_size = serializer.validated_data.get('page_size', 20)
    offset = (page - 1) * page_size
    
    total_count = queryset.count()
    books = queryset[offset:offset + page_size]
    
    serializer = BookListSerializer(books, many=True)
    
    return Response({
        'books': serializer.data,
        'total_count': total_count,
        'page': page,
        'page_size': page_size,
        'total_pages': (total_count + page_size - 1) // page_size
    })


@api_view(['GET'])
@permission_classes([permissions.IsAuthenticated])
def recommendations(request):
    """Get personalized book recommendations."""
    user = request.user
    
    # Get recommendations for user
    recommendations = Recommendation.objects.filter(
        user=user,
        is_viewed=False
    ).order_by('-score', '-created_at')[:10]
    
    serializer = RecommendationSerializer(recommendations, many=True)
    return Response(serializer.data)


@api_view(['POST'])
@permission_classes([permissions.IsAuthenticated])
def recommendation_feedback(request):
    """Provide feedback on recommendations."""
    serializer = RecommendationFeedbackSerializer(data=request.data)
    serializer.is_valid(raise_exception=True)
    
    recommendation = get_object_or_404(
        Recommendation,
        id=serializer.validated_data['recommendation_id'],
        user=user
    )
    
    # Update recommendation
    recommendation.is_viewed = serializer.validated_data['is_viewed']
    recommendation.is_dismissed = serializer.validated_data.get('is_dismissed', False)
    
    if serializer.validated_data.get('feedback'):
        # Store feedback (in real implementation)
        pass
    
    recommendation.save(update_fields=['is_viewed', 'is_dismissed'])
    
    return Response({
        'message': 'Feedback recorded successfully'
    })


@api_view(['GET'])
@permission_classes([permissions.IsAuthenticated])
def download_book(request, book_id):
    """Download e-book or audiobook."""
    book = get_object_or_404(Book, id=book_id)
    
    file_type = request.query_params.get('type', 'ebook')
    
    if file_type == 'ebook' and book.ebook_file:
        file_path = book.ebook_file.path
        filename = f"{book.title}.epub"
    elif file_type == 'audiobook' and book.audiobook_file:
        file_path = book.audiobook_file.path
        filename = f"{book.title}.mp3"
    else:
        return Response(
            {'error': 'File not available'},
            status=status.HTTP_404_NOT_FOUND
        )
    
    try:
        file_handle = default_storage.open(file_path, 'rb')
        response = HttpResponse(file_handle.read(), content_type='application/octet-stream')
        response['Content-Disposition'] = f'attachment; filename="{filename}"'
        return response
    except Exception as e:
        return Response(
            {'error': 'File not found'},
            status=status.HTTP_404_NOT_FOUND
        )


@api_view(['GET'])
@permission_classes([permissions.IsAuthenticated])
def book_club_discussions(request, club_id):
    """Get discussions for a book club."""
    club = get_object_or_404(BookClub, id=club_id)
    
    threads = DiscussionThread.objects.filter(
        book_club=club,
        is_active=True
    ).order_by('-is_pinned', '-updated_at')
    
    serializer = DiscussionThreadSerializer(threads, many=True)
    return Response(serializer.data)


@api_view(['GET'])
@permission_classes([permissions.IsAuthenticated])
def user_book_clubs(request):
    """Get user's book clubs."""
    clubs = BookClub.objects.filter(
        Q(members=request.user) | Q(owner=request.user),
        is_active=True
    ).distinct()
    
    serializer = BookClubSerializer(clubs, many=True)
    return Response(serializer.data)


@api_view(['GET'])
@permission_classes([permissions.IsAuthenticated])
def book_club_members(request, club_id):
    """Get members of a book club."""
    club = get_object_or_404(BookClub, id=club_id)
    
    members = club.members.all()
    member_data = []
    
    for member in members:
        member_data.append({
            'id': member.id,
            'email': member.email,
            'first_name': member.first_name,
            'last_name': member.last_name,
            'profile_picture': member.profile.profile_picture.url if hasattr(member, 'profile') else None,
            'date_joined': club.members.through(models.DateTimeField('date_joined').first().date_joined)
        })
    
    return Response({
        'members': member_data,
        'total_count': len(member_data)
    })
