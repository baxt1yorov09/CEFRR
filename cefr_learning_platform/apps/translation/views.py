"""
Views for translation and language learning tools.
"""
from rest_framework import generics, status, permissions
from rest_framework.decorators import api_view, permission_classes, authentication_classes
from rest_framework.response import Response
from django.utils import timezone
from django.db.models import Q, Count, Avg
from django.shortcuts import get_object_or_404
from django.core.files.storage import default_storage
from django.conf import settings
import hashlib
import json
import time

from .models import (
    Translation, Phrasebook, Phrase, TranslationHistory, LanguagePair,
    TranslationCache, GrammarNote, ContextExample, UserVocabulary, Idiom,
    ConversationPractice, VoiceRecording, TranslationRequest
)
from .serializers import (
    TranslationSerializer, TranslationCreateSerializer, PhrasebookSerializer,
    PhraseSerializer, PhraseCreateSerializer, TranslationHistorySerializer,
    LanguagePairSerializer, UserVocabularySerializer, UserVocabularyCreateSerializer,
    IdiomSerializer, ConversationPracticeSerializer, VoiceRecordingSerializer,
    TranslationRequestSerializer, GrammarNoteSerializer, ContextExampleSerializer,
    TranslationStatsSerializer, PhrasePracticeSerializer, VoicePracticeSerializer,
    BatchTranslationSerializer, VoiceRecordingUploadSerializer
)


class TranslationView(generics.ListCreateAPIView):
    """Translation list and create view."""
    permission_classes = [permissions.IsAuthenticated]
    
    def get_serializer_class(self):
        if self.request.method == 'POST':
            return TranslationCreateSerializer
        return TranslationSerializer
    
    def get_queryset(self):
        queryset = Translation.objects.filter(user=self.request.user)
        
        # Apply filters
        source_lang = self.request.query_params.get('source_language')
        target_lang = self.request.query_params.get('target_language')
        category = self.request.query_params.get('category')
        is_saved = self.request.query_params.get('is_saved')
        is_favorite = self.request.query_params.get('is_favorite')
        search = self.request.query_params.get('search')
        
        if source_lang:
            queryset = queryset.filter(source_language=source_lang)
        
        if target_lang:
            queryset = queryset.filter(target_language=target_lang)
        
        if category:
            queryset = queryset.filter(category=category)
        
        if is_saved:
            queryset = queryset.filter(is_saved=is_saved.lower() == 'true')
        
        if is_favorite:
            queryset = queryset.filter(is_favorite=is_favorite.lower() == 'true')
        
        if search:
            queryset = queryset.filter(
                Q(source_text__icontains=search) |
                Q(target_text__icontains=search)
            )
        
        return queryset.order_by('-created_at')
    
    def perform_create(self, serializer):
        """Create translation with AI processing."""
        source_text = serializer.validated_data['source_text']
        source_language = serializer.validated_data['source_language']
        target_language = serializer.validated_data['target_language']
        
        # Check cache first
        cache_key = self.get_cache_key(source_text, source_language, target_language)
        cached_translation = self.get_from_cache(cache_key)
        
        if cached_translation:
            target_text = cached_translation.translation
            confidence_score = cached_translation.usage_count / 100.0  # Simple confidence calculation
            alternative_translations = []
        else:
            # Process translation (mock implementation)
            translation_result = self.process_translation(
                source_text, source_language, target_language
            )
            target_text = translation_result['text']
            confidence_score = translation_result['confidence']
            alternative_translations = translation_result['alternatives']
            
            # Save to cache
            self.save_to_cache(cache_key, source_text, source_language, target_language, target_text)
        
        # Create translation record
        translation = serializer.save(
            user=self.request.user,
            target_text=target_text,
            confidence_score=confidence_score,
            alternative_translations=alternative_translations
        )
        
        # Create history record
        TranslationHistory.objects.create(
            user=self.request.user,
            source_text=source_text,
            source_language=source_language,
            target_language=target_language,
            translation_result=target_text,
            confidence_score=confidence_score,
            ip_address=self.request.META.get('REMOTE_ADDR'),
            user_agent=self.request.META.get('HTTP_USER_AGENT', '')
        )
        
        return translation
    
    def get_cache_key(self, text, source_lang, target_lang):
        """Generate cache key for translation."""
        content = f"{text}:{source_lang}:{target_lang}"
        return hashlib.md5(content.encode()).hexdigest()
    
    def get_from_cache(self, cache_key):
        """Get translation from cache."""
        try:
            return TranslationCache.objects.get(source_text_hash=cache_key)
        except TranslationCache.DoesNotExist:
            return None
    
    def save_to_cache(self, cache_key, source_text, source_lang, target_lang, translation):
        """Save translation to cache."""
        TranslationCache.objects.update_or_create(
            source_text_hash=cache_key,
            defaults={
                'source_language': source_lang,
                'target_language': target_lang,
                'translation': translation,
                'usage_count': 1
            }
        )
    
    def process_translation(self, text, source_lang, target_lang):
        """Process translation using AI service (mock implementation)."""
        # Mock translation service
        translations = {
            ('uz', 'en'): {
                'Men bugun do\'stimlar bilan kinodavdim': 'I went to the cinema with my friends today',
                'Qachon kelasan?': 'When will you come?',
                'Men bunga chidolmayman': 'I can\'t stand it'
            },
            ('en', 'uz'): {
                'I went to the cinema with my friends today': 'Men bugun do\'stimlar bilan kinodavdim',
                'When will you come?': 'Qachon kelasan?',
                'I can\'t stand it': 'Men bunga chidolmayman'
            }
        }
        
        key = (source_lang, target_lang)
        if key in translations and text in translations[key]:
            return {
                'text': translations[key][text],
                'confidence': 0.95,
                'alternatives': [
                    'I watched a movie with friends today',
                    'Today I went to see a film with friends'
                ]
            }
        
        # Fallback translation
        return {
            'text': f"[Translation of: {text}]",
            'confidence': 0.7,
            'alternatives': []
        }


class PhrasebookListView(generics.ListCreateAPIView):
    """Phrasebook list and create view."""
    serializer_class = PhrasebookSerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def get_queryset(self):
        return Phrasebook.objects.filter(user=self.request.user).order_by('-created_at')
    
    def perform_create(self, serializer):
        serializer.save(user=self.request.user)


class PhrasebookDetailView(generics.RetrieveUpdateDestroyAPIView):
    """Phrasebook detail view."""
    serializer_class = PhrasebookSerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def get_queryset(self):
        return Phrasebook.objects.filter(user=self.request.user)


class PhraseListView(generics.ListCreateAPIView):
    """Phrase list and create view."""
    permission_classes = [permissions.IsAuthenticated]
    
    def get_serializer_class(self):
        if self.request.method == 'POST':
            return PhraseCreateSerializer
        return PhraseSerializer
    
    def get_queryset(self):
        phrasebook_id = self.kwargs.get('phrasebook_id')
        if phrasebook_id:
            return Phrase.objects.filter(phrasebook_id=phrasebook_id)
        return Phrase.objects.filter(phrasebook__user=self.request.user).order_by('-created_at')
    
    def perform_create(self, serializer):
        phrasebook_id = self.kwargs.get('phrasebook_id')
        if phrasebook_id:
            phrasebook = get_object_or_404(Phrasebook, id=phrasebook_id, user=self.request.user)
            serializer.save(phrasebook=phrasebook)


class PhraseDetailView(generics.RetrieveUpdateDestroyAPIView):
    """Phrase detail view."""
    serializer_class = PhraseSerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def get_queryset(self):
        return Phrase.objects.filter(phrasebook__user=self.request.user)


@api_view(['POST'])
@permission_classes([permissions.IsAuthenticated])
def practice_phrase(request, phrase_id):
    """Practice a phrase."""
    phrase = get_object_or_404(Phrase, id=phrase_id, phrasebook__user=request.user)
    
    serializer = PhrasePracticeSerializer(data=request.data)
    serializer.is_valid(raise_exception=True)
    
    # Update practice stats
    phrase.mark_practiced()
    
    return Response({
        'message': 'Practice recorded',
        'is_correct': serializer.validated_data['is_correct'],
        'practice_count': phrase.practice_count
    })


@api_view(['POST'])
@permission_classes([permissions.IsAuthenticated])
def upload_voice_recording(request):
    """Upload voice recording for pronunciation practice."""
    serializer = VoiceRecordingUploadSerializer(data=request.data)
    serializer.is_valid(raise_exception=True)
    
    phrase_id = serializer.validated_data['phrase_id']
    phrase = get_object_or_404(Phrase, id=phrase_id, phrasebook__user=request.user)
    
    audio_file = serializer.validated_data['audio_file']
    
    # Save audio file
    file_path = default_storage.save(
        f'voice_recordings/{request.user.id}/{timezone.now().timestamp()}_{audio_file.name}',
        audio_file
    )
    
    # Create voice recording record
    recording = VoiceRecording.objects.create(
        user=request.user,
        phrase=phrase,
        audio_file=file_path,
        duration=0.0,  # Would be calculated from audio file
        recording_device=request.META.get('HTTP_USER_AGENT', 'Unknown')
    )
    
    # Process audio (mock implementation)
    transcription = phrase.target_phrase  # Mock transcription
    pronunciation_score = 0.85  # Mock score
    
    recording.transcription = transcription
    recording.pronunciation_score = pronunciation_score
    recording.save()
    
    return Response({
        'message': 'Voice recording uploaded successfully',
        'recording_id': recording.id,
        'pronunciation_score': pronunciation_score,
        'transcription': transcription
    })


@api_view(['GET'])
@permission_classes([permissions.IsAuthenticated])
def translation_stats(request):
    """Get user's translation statistics."""
    serializer = TranslationStatsSerializer()
    stats = serializer.get_user_stats(request.user)
    return Response(stats)


@api_view(['GET'])
@permission_classes([permissions.IsAuthenticated])
def language_pairs(request):
    """Get available language pairs."""
    pairs = LanguagePair.objects.filter(is_active=True).order_by('source_language', 'target_language')
    serializer = LanguagePairSerializer(pairs, many=True)
    return Response(serializer.data)


@api_view(['GET'])
@permission_classes([permissions.AllowAny])
@authentication_classes([])
def translation_history(request):
    """Get user's translation history."""
    # Return mock data for development
    return Response({
        'history': [
            {
                'id': 1,
                'source_text': 'Hello world',
                'target_text': 'Salom dunyo',
                'source_language': 'en',
                'target_language': 'uz',
                'created_at': '2024-01-01T10:00:00Z'
            },
            {
                'id': 2,
                'source_text': 'Good morning',
                'target_text': 'Xayrli tong',
                'source_language': 'en',
                'target_language': 'uz',
                'created_at': '2024-01-01T09:00:00Z'
            }
        ],
        'total_count': 2,
        'page': 1,
        'page_size': 20,
        'total_pages': 1
    })


@api_view(['POST'])
@permission_classes([permissions.IsAuthenticated])
def batch_translation(request):
    """Process batch translation request."""
    serializer = BatchTranslationSerializer(data=request.data)
    serializer.is_valid(raise_exception=True)
    
    texts = serializer.validated_data['texts']
    source_language = serializer.validated_data['source_language']
    target_language = serializer.validated_data['target_language']
    
    # Create translation request
    translation_request = TranslationRequest.objects.create(
        user=request.user,
        source_language=source_language,
        target_language=target_language,
        texts=texts,
        status='processing',
        processing_started_at=timezone.now()
    )
    
    # Process translations (mock implementation)
    translations = []
    for text in texts:
        # Mock translation
        translated_text = f"[Translation of: {text}]"
        translations.append({
            'original': text,
            'translated': translated_text,
            'confidence': 0.85
        })
    
    # Update request
    translation_request.translations = translations
    translation_request.status = 'completed'
    translation_request.completed_at = timezone.now()
    translation_request.save()
    
    return Response({
        'request_id': translation_request.id,
        'status': 'completed',
        'translations': translations
    })


@api_view(['GET'])
@permission_classes([permissions.IsAuthenticated])
def idioms(request):
    """Get idioms with translations."""
    idioms = Idiom.objects.all()
    
    # Apply filters
    category = request.query_params.get('category')
    difficulty = request.query_params.get('difficulty')
    search = request.query_params.get('search')
    
    if category:
        idioms = idioms.filter(category=category)
    
    if difficulty:
        idioms = idioms.filter(difficulty=difficulty)
    
    if search:
        idioms = idioms.filter(
            Q(idiom__icontains=search) |
            Q(meaning__icontains=search)
        )
    
    serializer = IdiomSerializer(idioms, many=True)
    return Response(serializer.data)


@api_view(['GET'])
@permission_classes([permissions.IsAuthenticated])
def user_vocabulary(request):
    """Get user's vocabulary."""
    vocabulary = UserVocabulary.objects.filter(user=request.user).order_by('-created_at')
    
    # Apply filters
    difficulty = request.query_params.get('difficulty')
    search = request.query_params.get('search')
    
    if difficulty:
        vocabulary = vocabulary.filter(difficulty=difficulty)
    
    if search:
        vocabulary = vocabulary.filter(
            Q(word__icontains=search) |
            Q(definition__icontains=search)
        )
    
    serializer = UserVocabularySerializer(vocabulary, many=True)
    return Response(serializer.data)


@api_view(['POST'])
@permission_classes([permissions.IsAuthenticated])
def add_vocabulary(request):
    """Add word to user vocabulary."""
    serializer = UserVocabularyCreateSerializer(data=request.data)
    serializer.is_valid(raise_exception=True)
    
    word = serializer.validated_data['word']
    
    # Check if word already exists
    existing = UserVocabulary.objects.filter(user=request.user, word__iexact=word).first()
    if existing:
        # Add translation if provided
        if 'translations' in serializer.validated_data:
            for lang, trans_data in serializer.validated_data['translations'].items():
                existing.add_translation(lang, trans_data['translation'], trans_data.get('definition', ''))
        return Response({
            'message': 'Word already exists in vocabulary',
            'vocabulary_id': existing.id
        })
    
    # Create new vocabulary entry
    vocabulary = serializer.save(user=request.user)
    
    return Response({
        'message': 'Word added to vocabulary',
        'vocabulary_id': vocabulary.id
    })


@api_view(['GET'])
@permission_classes([permissions.IsAuthenticated])
def conversation_practice(request):
    """Get conversation practice sessions."""
    conversations = ConversationPractice.objects.filter(user=request.user).order_by('-created_at')
    
    # Apply filters
    difficulty = request.query_params.get('difficulty')
    is_completed = request.query_params.get('is_completed')
    
    if difficulty:
        conversations = conversations.filter(difficulty=difficulty)
    
    if is_completed:
        conversations = conversations.filter(is_completed=is_completed.lower() == 'true')
    
    serializer = ConversationPracticeSerializer(conversations, many=True)
    return Response(serializer.data)


@api_view(['POST'])
@permission_classes([permissions.IsAuthenticated])
def start_conversation(request):
    """Start a new conversation practice session."""
    # Mock conversation creation
    conversation = ConversationPractice.objects.create(
        user=request.user,
        title='Daily Conversation Practice',
        scenario='restaurant',
        difficulty='beginner',
        language_pair=LanguagePair.objects.filter(is_default=True).first(),
        turns=[
            {
                'speaker': 'assistant',
                'text': 'Hello! Welcome to our restaurant. How can I help you today?',
                'translation': 'Assalomu alaykum! Restoranimizga xush kelibsiz. Bugun sizga qanday yordam bera olaman?'
            },
            {
                'speaker': 'user',
                'text': 'I would like to order some food.',
                'translation': 'Men ozib-ovqat buyurtma qilishni xohlayman.'
            }
        ]
    )
    
    serializer = ConversationPracticeSerializer(conversation)
    return Response(serializer.data)


@api_view(['GET'])
@permission_classes([permissions.IsAuthenticated])
def grammar_notes(request, translation_id):
    """Get grammar notes for a translation."""
    translation = get_object_or_404(Translation, id=translation_id, user=request.user)
    notes = GrammarNote.objects.filter(translation=translation)
    
    serializer = GrammarNoteSerializer(notes, many=True)
    return Response(serializer.data)


@api_view(['GET'])
@permission_classes([permissions.IsAuthenticated])
def context_examples(request, translation_id):
    """Get context examples for a translation."""
    translation = get_object_or_404(Translation, id=translation_id, user=request.user)
    examples = ContextExample.objects.filter(translation=translation)
    
    serializer = ContextExampleSerializer(examples, many=True)
    return Response(serializer.data)


@api_view(['POST'])
@permission_classes([permissions.IsAuthenticated])
def save_translation(request, translation_id):
    """Save or unsave a translation."""
    translation = get_object_or_404(Translation, id=translation_id, user=request.user)
    
    is_saved = request.data.get('is_saved', True)
    translation.is_saved = is_saved
    translation.save(update_fields=['is_saved'])
    
    return Response({
        'message': f'Translation {"saved" if is_saved else "unsaved"} successfully',
        'is_saved': translation.is_saved
    })


@api_view(['POST'])
@permission_classes([permissions.IsAuthenticated])
def favorite_translation(request, translation_id):
    """Mark translation as favorite or unfavorite."""
    translation = get_object_or_404(Translation, id=translation_id, user=request.user)
    
    is_favorite = request.data.get('is_favorite', True)
    translation.is_favorite = is_favorite
    translation.save(update_fields=['is_favorite'])
    
    return Response({
        'message': f'Translation {"favorited" if is_favorite else "unfavorited"} successfully',
        'is_favorite': translation.is_favorite
    })


@api_view(['GET'])
@permission_classes([permissions.IsAuthenticated])
def voice_recordings(request, phrase_id):
    """Get voice recordings for a phrase."""
    phrase = get_object_or_404(Phrase, id=phrase_id, phrasebook__user=request.user)
    recordings = VoiceRecording.objects.filter(user=request.user, phrase=phrase).order_by('-created_at')
    
    serializer = VoiceRecordingSerializer(recordings, many=True)
    return Response(serializer.data)


@api_view(['DELETE'])
@permission_classes([permissions.IsAuthenticated])
def delete_voice_recording(request, recording_id):
    """Delete a voice recording."""
    recording = get_object_or_404(VoiceRecording, id=recording_id, user=request.user)
    
    # Delete audio file
    if recording.audio_file:
        default_storage.delete(recording.audio_file.path)
    
    recording.delete()
    
    return Response({'message': 'Voice recording deleted successfully'})


@api_view(['POST'])
@permission_classes([permissions.AllowAny])
@authentication_classes([])
def translate_text(request):
    """Translate text between languages."""
    text = request.data.get('text', '').strip()
    source_lang = request.data.get('source', 'en')
    target_lang = request.data.get('target', 'uz')
    
    if not text:
        return Response(
            {'error': 'Text is required'}, 
            status=status.HTTP_400_BAD_REQUEST
        )
    
    # Mock translation for now
    translations = {
        ('en', 'uz'): {
            'hello': 'salom',
            'world': 'dunyo',
            'how are you': 'qalaysiz',
            'good morning': 'xayrli tong'
        },
        ('uz', 'en'): {
            'salom': 'hello',
            'dunyo': 'world',
            'qalaysiz': 'how are you',
            'xayrli tong': 'good morning'
        }
    }
    
    # Simple mock translation
    key = (source_lang, target_lang)
    mock_translation = translations.get(key, {}).get(text.lower(), f"[{target_lang.upper()}] {text}")
    
    # Save to history only if user is authenticated
    if request.user.is_authenticated:
        TranslationHistory.objects.create(
            user=request.user,
            source_text=text,
            target_text=mock_translation,
            source_language=source_lang,
            target_language=target_lang
        )
    
    return Response({
        'translation': mock_translation,
        'source': source_lang,
        'target': target_lang,
        'alternatives': [mock_translation + " (alt)"]
    })


@api_view(['POST'])
@permission_classes([permissions.IsAuthenticated])
def translate_image(request):
    """Translate text from uploaded image."""
    if 'image' not in request.FILES:
        return Response(
            {'error': 'Image file is required'}, 
            status=status.HTTP_400_BAD_REQUEST
        )
    
    image_file = request.FILES['image']
    
    # Mock OCR and translation
    mock_detected_text = "Hello world"
    mock_translation = "Salom dunyo"
    
    return Response({
        'detected_text': mock_detected_text,
        'translation': mock_translation,
        'confidence': 0.95
    })


@api_view(['POST'])
@permission_classes([permissions.IsAuthenticated])
def translate_document(request):
    """Translate uploaded document."""
    if 'document' not in request.FILES:
        return Response(
            {'error': 'Document file is required'}, 
            status=status.HTTP_400_BAD_REQUEST
        )
    
    document = request.FILES['document']
    source_lang = request.data.get('source', 'en')
    target_lang = request.data.get('target', 'uz')
    
    # Mock document translation
    return Response({
        'document_id': 1,
        'status': 'processing',
        'message': 'Document translation started',
        'estimated_time': '2 minutes'
    })


@api_view(['POST'])
@permission_classes([permissions.IsAuthenticated])
def save_phrase(request):
    """Save a phrase to phrasebook."""
    english = request.data.get('english', '').strip()
    uzbek = request.data.get('uzbek', '').strip()
    collection = request.data.get('collection', 'general')
    
    if not english or not uzbek:
        return Response(
            {'error': 'Both English and Uzbek text are required'}, 
            status=status.HTTP_400_BAD_REQUEST
        )
    
    # Get or create phrasebook
    phrasebook, created = Phrasebook.objects.get_or_create(
        user=request.user,
        name=collection,
        defaults={'description': f'{collection.title()} phrases'}
    )
    
    # Create phrase
    phrase = Phrase.objects.create(
        phrasebook=phrasebook,
        english=english,
        uzbek=uzbek,
        category=collection
    )
    
    serializer = PhraseSerializer(phrase)
    return Response(serializer.data, status=status.HTTP_201_CREATED)


@api_view(['GET'])
@permission_classes([permissions.AllowAny])
@authentication_classes([])
def get_phrasebook(request):
    """Get user's phrasebook."""
    # Return mock data for development
    return Response({
        'phrases': [
            {
                'id': 1,
                'english': 'Hello',
                'uzbek': 'Salom',
                'category': 'greetings',
                'difficulty': 'beginner',
                'created_at': '2024-01-01T00:00:00Z'
            },
            {
                'id': 2,
                'english': 'Thank you',
                'uzbek': 'Rahmat',
                'category': 'greetings',
                'difficulty': 'beginner',
                'created_at': '2024-01-01T00:00:00Z'
            }
        ],
        'collections': [
            {'name': 'greetings', 'description': 'Common greetings'},
            {'name': 'general', 'description': 'General phrases'}
        ],
        'total_count': 2,
        'page': 1,
        'total_pages': 1
    })


@api_view(['GET'])
@permission_classes([permissions.IsAuthenticated])
def get_collections(request):
    """Get phrasebook collections."""
    collections = Phrasebook.objects.filter(user=request.user).annotate(
        phrase_count=Count('phrases')
    ).values('id', 'name', 'description', 'phrase_count')
    
    return Response(list(collections))


@api_view(['POST'])
@permission_classes([permissions.IsAuthenticated])
def create_collection(request):
    """Create a new phrasebook collection."""
    name = request.data.get('name', '').strip()
    description = request.data.get('description', '').strip()
    
    if not name:
        return Response(
            {'error': 'Collection name is required'}, 
            status=status.HTTP_400_BAD_REQUEST
        )
    
    collection = Phrasebook.objects.create(
        user=request.user,
        name=name,
        description=description
    )
    
    return Response({
        'id': collection.id,
        'name': collection.name,
        'description': collection.description,
        'phrase_count': 0
    }, status=status.HTTP_201_CREATED)
