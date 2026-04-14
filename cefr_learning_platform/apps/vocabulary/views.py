"""
Views for vocabulary app.
"""
from rest_framework import generics, status, permissions
from rest_framework.decorators import api_view, permission_classes
from rest_framework.response import Response
from django.utils import timezone
from django.db.models import Q, Count, Avg
from drf_spectacular.utils import extend_schema

from .models import VocabularyWord, UserVocabulary, VocabularySet, WordOfTheDay
from .serializers import (
    VocabularyWordSerializer, UserVocabularySerializer, VocabularySetSerializer,
    VocabularySetDetailSerializer, WordOfTheDaySerializer, VocabularyReviewSerializer,
    VocabularyStatsSerializer
)


class VocabularyWordListView(generics.ListAPIView):
    """List vocabulary words with filtering."""
    serializer_class = VocabularyWordSerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def get_queryset(self):
        queryset = VocabularyWord.objects.filter(is_active=True)
        
        # Filter by level
        level = self.request.query_params.get('level')
        if level:
            queryset = queryset.filter(level=level)
        
        # Filter by part of speech
        pos = self.request.query_params.get('part_of_speech')
        if pos:
            queryset = queryset.filter(part_of_speech=pos)
        
        # Search by word
        search = self.request.query_params.get('search')
        if search:
            queryset = queryset.filter(word__icontains=search)
        
        return queryset.order_by('frequency_rank', 'word')


class UserVocabularyListView(generics.ListCreateAPIView):
    """List and create user vocabulary."""
    serializer_class = UserVocabularySerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def get_queryset(self):
        queryset = UserVocabulary.objects.filter(user=self.request.user)
        
        # Filter by status
        status_filter = self.request.query_params.get('status')
        if status_filter == 'due':
            queryset = queryset.filter(next_review__lte=timezone.now())
        elif status_filter == 'favorite':
            queryset = queryset.filter(is_favorite=True)
        elif status_filter == 'mastered':
            queryset = queryset.filter(mastery_level__gte=90)
        
        return queryset.order_by('next_review')


class UserVocabularyDetailView(generics.RetrieveUpdateDestroyAPIView):
    """Retrieve, update, or delete user vocabulary."""
    serializer_class = UserVocabularySerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def get_queryset(self):
        return UserVocabulary.objects.filter(user=self.request.user)


class VocabularyReviewView(generics.GenericAPIView):
    """Review vocabulary words."""
    serializer_class = VocabularyReviewSerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def post(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        
        user_vocab_id = serializer.validated_data['user_vocabulary_id']
        quality = serializer.validated_data['quality']
        
        try:
            user_vocab = UserVocabulary.objects.get(
                id=user_vocab_id, user=request.user
            )
        except UserVocabulary.DoesNotExist:
            return Response(
                {'error': 'User vocabulary not found'},
                status=status.HTTP_404_NOT_FOUND
            )
        
        # Record the review
        user_vocab.times_seen += 1
        if quality >= 3:
            user_vocab.times_correct += 1
        
        user_vocab.calculate_next_review(quality)
        
        return Response({
            'message': 'Review recorded successfully',
            'next_review': user_vocab.next_review,
            'mastery_level': user_vocab.mastery_level
        })


class VocabularySetListView(generics.ListAPIView):
    """List vocabulary sets."""
    serializer_class = VocabularySetSerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def get_queryset(self):
        queryset = VocabularySet.objects.filter(is_published=True)
        
        # Filter by type
        set_type = self.request.query_params.get('type')
        if set_type:
            queryset = queryset.filter(set_type=set_type)
        
        # Filter by level
        level = self.request.query_params.get('level')
        if level:
            queryset = queryset.filter(target_level=level)
        
        return queryset.order_by('-created_at')


class VocabularySetDetailView(generics.RetrieveAPIView):
    """Get vocabulary set details."""
    serializer_class = VocabularySetDetailSerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def get_queryset(self):
        return VocabularySet.objects.filter(is_published=True)


class WordOfTheDayView(generics.RetrieveAPIView):
    """Get word of the day."""
    serializer_class = WordOfTheDaySerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def get_object(self):
        today = timezone.now().date()
        try:
            return WordOfTheDay.objects.get(date=today)
        except WordOfTheDay.DoesNotExist:
            # Create a random word of the day
            word = VocabularyWord.objects.order_by('?').first()
            return WordOfTheDay.objects.create(
                date=today,
                word=word,
                explanation=f"Today's featured word is {word.word}. Learn its meaning and usage!",
                fun_fact=f"Did you know? {word.word} is a {word.part_of_speech} commonly used in {word.level} level English."
            )


@api_view(['GET'])
@permission_classes([permissions.IsAuthenticated])
def vocabulary_stats(request):
    """Get user vocabulary statistics."""
    user = request.user
    
    # Basic stats
    total_words = UserVocabulary.objects.filter(user=user).count()
    mastered_words = UserVocabulary.objects.filter(
        user=user, mastery_level__gte=90
    ).count()
    words_to_review = UserVocabulary.objects.filter(
        user=user, next_review__lte=timezone.now()
    ).count()
    
    # Today's stats
    today = timezone.now().date()
    words_learned_today = UserVocabulary.objects.filter(
        user=user, added_at__date=today
    ).count()
    
    # Average mastery
    avg_mastery = UserVocabulary.objects.filter(user=user).aggregate(
        avg=Avg('mastery_level')
    )['avg'] or 0
    
    data = {
        'total_words': total_words,
        'mastered_words': mastered_words,
        'words_to_review': words_to_review,
        'words_learned_today': words_learned_today,
        'current_streak': user.current_streak,
        'average_mastery': round(avg_mastery, 1)
    }
    
    serializer = VocabularyStatsSerializer(data)
    return Response(serializer.data)


@api_view(['POST'])
@permission_classes([permissions.IsAuthenticated])
def add_word_to_vocabulary(request):
    """Add a word to user vocabulary."""
    word_id = request.data.get('word_id')
    source = request.data.get('source', 'manual')
    personal_notes = request.data.get('personal_notes', '')
    
    try:
        word = VocabularyWord.objects.get(id=word_id)
    except VocabularyWord.DoesNotExist:
        return Response(
            {'error': 'Word not found'},
            status=status.HTTP_404_NOT_FOUND
        )
    
    # Check if already added
    if UserVocabulary.objects.filter(user=request.user, word=word).exists():
        return Response(
            {'error': 'Word already in vocabulary'},
            status=status.HTTP_400_BAD_REQUEST
        )
    
    # Create user vocabulary entry
    user_vocab = UserVocabulary.objects.create(
        user=request.user,
        word=word,
        source=source,
        personal_notes=personal_notes
    )
    
    serializer = UserVocabularySerializer(user_vocab)
    return Response(serializer.data, status=status.HTTP_201_CREATED)


@api_view(['GET'])
@permission_classes([permissions.IsAuthenticated])
def get_review_queue(request):
    """Get words due for review."""
    user = request.user
    
    # Get words due for review
    due_words = UserVocabulary.objects.filter(
        user=user,
        next_review__lte=timezone.now()
    ).order_by('next_review')[:20]  # Limit to 20 words
    
    serializer = UserVocabularySerializer(due_words, many=True)
    return Response(serializer.data)


@api_view(['POST'])
@permission_classes([permissions.IsAuthenticated])
def bulk_review(request):
    """Review multiple words at once."""
    reviews = request.data.get('reviews', [])
    
    results = []
    for review_data in reviews:
        try:
            user_vocab = UserVocabulary.objects.get(
                id=review_data['user_vocabulary_id'],
                user=request.user
            )
            quality = review_data['quality']
            
            user_vocab.times_seen += 1
            if quality >= 3:
                user_vocab.times_correct += 1
            
            user_vocab.calculate_next_review(quality)
            
            results.append({
                'user_vocabulary_id': user_vocab.id,
                'success': True,
                'next_review': user_vocab.next_review,
                'mastery_level': user_vocab.mastery_level
            })
        except Exception as e:
            results.append({
                'user_vocabulary_id': review_data.get('user_vocabulary_id'),
                'success': False,
                'error': str(e)
            })
    
    return Response({'results': results})
