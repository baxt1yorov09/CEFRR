"""
Views for speaking practice app with AI integration.
"""
import json
import uuid
from rest_framework import generics, status, permissions
from rest_framework.decorators import api_view, permission_classes
from rest_framework.response import Response
from rest_framework.parsers import MultiPartParser, FormParser
from django.utils import timezone
from django.db.models import Q, Count, Avg, F
from django.conf import settings
from drf_spectacular.utils import extend_schema
try:
    import openai
except ModuleNotFoundError:  # pragma: no cover - optional dependency
    openai = None
from google.cloud import speech_v1p1beta1 as speech
from google.cloud import texttospeech

from .models import (
    SpeakingTopic, SpeakingSession, SpeakingMessage, PronunciationAssessment,
    SpeakingGoal, SpeakingProgress, SpeakingChallenge, UserChallengeParticipation
)
from .serializers import (
    SpeakingTopicSerializer, SpeakingSessionSerializer, SpeakingSessionCreateSerializer,
    SpeakingMessageSerializer, PronunciationAssessmentSerializer, SpeakingGoalSerializer,
    SpeakingProgressSerializer, SpeakingChallengeSerializer, UserChallengeParticipationSerializer,
    SpeakingStatsSerializer, AIConversationRequestSerializer, AIConversationResponseSerializer
)


class SpeakingTopicListView(generics.ListAPIView):
    """List available speaking topics."""
    serializer_class = SpeakingTopicSerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def get_queryset(self):
        queryset = SpeakingTopic.objects.filter(is_active=True)
        
        # Filter by level
        level = self.request.query_params.get('level')
        if level:
            queryset = queryset.filter(level=level)
        
        # Filter by type
        topic_type = self.request.query_params.get('type')
        if topic_type:
            queryset = queryset.filter(topic_type=topic_type)
        
        # Search
        search = self.request.query_params.get('search')
        if search:
            queryset = queryset.filter(
                Q(title__icontains=search) | Q(description__icontains=search)
            )
        
        return queryset.order_by('-is_featured', 'usage_count')


class SpeakingSessionListView(generics.ListCreateAPIView):
    """List and create speaking sessions."""
    permission_classes = [permissions.IsAuthenticated]
    
    def get_serializer_class(self):
        if self.request.method == 'POST':
            return SpeakingSessionCreateSerializer
        return SpeakingSessionSerializer
    
    def get_queryset(self):
        return SpeakingSession.objects.filter(
            user=self.request.user
        ).order_by('-started_at')
    
    def perform_create(self, serializer):
        session = serializer.save()
        # Create initial AI message
        SpeakingMessage.objects.create(
            session=session,
            message_type='ai',
            text=session.topic.prompt,
            metadata={'is_initial': True}
        )


class SpeakingSessionDetailView(generics.RetrieveUpdateAPIView):
    """Retrieve and update speaking sessions."""
    serializer_class = SpeakingSessionSerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def get_queryset(self):
        return SpeakingSession.objects.filter(user=self.request.user)


class AIConversationView(generics.GenericAPIView):
    """AI-powered conversation endpoint."""
    serializer_class = AIConversationRequestSerializer
    permission_classes = [permissions.IsAuthenticated]
    parser_classes = [MultiPartParser, FormParser]
    
    @extend_schema(
        responses={200: AIConversationResponseSerializer},
        description="Process user message and get AI response"
    )
    def post(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        
        session_id = serializer.validated_data['session_id']
        message_text = serializer.validated_data['message']
        audio_data = serializer.validated_data.get('audio_data')
        
        try:
            session = SpeakingSession.objects.get(
                session_id=session_id, user=request.user
            )
        except SpeakingSession.DoesNotExist:
            return Response(
                {'error': 'Session not found'},
                status=status.HTTP_404_NOT_FOUND
            )
        
        # Create user message
        user_message = SpeakingMessage.objects.create(
            session=session,
            message_type='user',
            text=message_text,
            audio_url=audio_data
        )
        
        # Process audio if provided
        transcription = None
        pronunciation_assessment = None
        
        if audio_data:
            transcription = self.transcribe_audio(audio_data)
            user_message.transcription = transcription
            user_message.save()
            
            # Assess pronunciation
            pronunciation_assessment = self.assess_pronunciation(
                user_message, transcription
            )
        
        # Get AI response
        ai_response = self.get_ai_response(session, message_text)
        
        # Create AI message
        ai_message = SpeakingMessage.objects.create(
            session=session,
            message_type='ai',
            text=ai_response['text'],
            processing_time_ms=ai_response.get('processing_time_ms')
        )
        
        # Generate AI speech if needed
        audio_url = None
        if session.topic.ai_personality != 'text_only':
            audio_url = self.generate_speech(ai_response['text'])
            ai_message.audio_url = audio_url
            ai_message.save()
        
        # Update session progress
        self.update_session_progress(session)
        
        response_data = {
            'message': ai_response['text'],
            'audio_url': audio_url,
            'suggestions': ai_response.get('suggestions', []),
            'next_questions': ai_response.get('next_questions', [])
        }
        
        if pronunciation_assessment:
            response_data['pronunciation_assessment'] = PronunciationAssessmentSerializer(
                pronunciation_assessment
            ).data
        
        return Response(response_data)
    
    def transcribe_audio(self, audio_data):
        """Transcribe audio using Google Cloud Speech-to-Text."""
        try:
            client = speech.SpeechClient()
            
            # Convert base64 to bytes
            import base64
            audio_bytes = base64.b64decode(audio_data)
            
            audio = speech.RecognitionAudio(content=audio_bytes)
            config = speech.RecognitionConfig(
                encoding=speech.RecognitionConfig.AudioEncoding.ENCODING_UNSPECIFIED,
                sample_rate_hertz=16000,
                language_code="en-US",
                enable_automatic_punctuation=True,
                enable_word_confidence=True,
            )
            
            response = client.recognize(config=config, audio=audio)
            
            if response.results:
                return response.results[0].alternatives[0].transcript
            
            return ""
        except Exception as e:
            print(f"Transcription error: {e}")
            return ""
    
    def assess_pronunciation(self, message, transcription):
        """Assess pronunciation using Google Cloud Speech."""
        try:
            # This is a simplified assessment
            # In production, you'd use more sophisticated pronunciation scoring
            assessment = PronunciationAssessment.objects.create(
                user=message.session.user,
                session=message.session,
                message=message,
                overall_score=85,  # Placeholder
                accuracy_score=80,
                fluency_score=85,
                completeness_score=90,
                audio_duration_ms=5000,  # Placeholder
                speech_rate_wpm=120,  # Placeholder
                pause_ratio=0.1,  # Placeholder
                practice_words=['hello', 'world'],  # Placeholder
                tips=['Speak more slowly', 'Practice these sounds']
            )
            
            return assessment
        except Exception as e:
            print(f"Pronunciation assessment error: {e}")
            return None
    
    def get_ai_response(self, session, user_message):
        """Get AI response using OpenAI."""
        try:
            # Get conversation history
            messages = SpeakingMessage.objects.filter(
                session=session
            ).order_by('timestamp')
            
            # Build conversation context
            conversation = [
                {
                    "role": "system",
                    "content": f"""You are a friendly English tutor helping a {session.topic.level} level student practice speaking.
                    Topic: {session.topic.title}
                    Personality: {session.topic.ai_personality}
                    Context: {session.topic.ai_context}
                    
                    Provide encouraging, helpful responses. Keep responses concise and engaging.
                    Ask follow-up questions to continue the conversation.
                    Focus on the student's level and provide appropriate vocabulary and grammar."""
                }
            ]
            
            # Add conversation history
            for msg in messages:
                if msg.message_type == 'user':
                    conversation.append({"role": "user", "content": msg.text})
                elif msg.message_type == 'ai':
                    conversation.append({"role": "assistant", "content": msg.text})
            
            # Add current message
            conversation.append({"role": "user", "content": user_message})
            
            # Get AI response
            response = openai.ChatCompletion.create(
                model="gpt-4",
                messages=conversation,
                temperature=session.topic.ai_temperature or 0.7,
                max_tokens=session.topic.ai_max_tokens or 500
            )
            
            ai_text = response.choices[0].message.content
            
            return {
                'text': ai_text,
                'processing_time_ms': response.usage.total_tokens,
                'suggestions': ['Try using more descriptive words', 'Practice your pronunciation'],
                'next_questions': ['What did you do yesterday?', 'How do you feel about that?']
            }
            
        except Exception as e:
            print(f"AI response error: {e}")
            return {
                'text': "I'm having trouble understanding. Could you please repeat that?",
                'suggestions': ['Speak more clearly', 'Try again'],
                'next_questions': []
            }
    
    def generate_speech(self, text):
        """Generate speech using Google Cloud Text-to-Speech."""
        try:
            client = texttospeech.TextToSpeechClient()
            
            synthesis_input = texttospeech.SynthesisInput(text=text)
            
            voice = texttospeech.VoiceSelectionParams(
                language_code="en-US",
                ssml_gender=texttospeech.SsmlVoiceGender.NEUTRAL
            )
            
            audio_config = texttospeech.AudioConfig(
                audio_encoding=texttospeech.AudioEncoding.MP3
            )
            
            response = client.synthesize_speech(
                input=synthesis_input,
                voice=voice,
                audio_config=audio_config
            )
            
            # Save to file and return URL
            filename = f"speech_{uuid.uuid4()}.mp3"
            filepath = f"media/speech/{filename}"
            
            with open(filepath, "wb") as out:
                out.write(response.audio_content)
            
            return f"/media/speech/{filename}"
            
        except Exception as e:
            print(f"Speech generation error: {e}")
            return None
    
    def update_session_progress(self, session):
        """Update session progress and calculate scores."""
        messages = SpeakingMessage.objects.filter(session=session)
        user_messages = messages.filter(message_type='user')
        
        # Calculate basic scores (simplified)
        total_messages = user_messages.count()
        if total_messages > 0:
            # This is a simplified scoring system
            session.overall_score = min(100, 70 + total_messages * 2)
            session.fluency_score = min(100, 65 + total_messages * 3)
            session.pronunciation_score = min(100, 60 + total_messages * 4)
            session.grammar_score = min(100, 75 + total_messages * 2)
            session.vocabulary_score = min(100, 70 + total_messages * 3)
            
            session.save(update_fields=[
                'overall_score', 'fluency_score', 'pronunciation_score',
                'grammar_score', 'vocabulary_score'
            ])


@api_view(['POST'])
@permission_classes([permissions.IsAuthenticated])
def complete_session(request, session_id):
    """Complete a speaking session."""
    try:
        session = SpeakingSession.objects.get(
            session_id=session_id, user=request.user
        )
    except SpeakingSession.DoesNotExist:
        return Response(
            {'error': 'Session not found'},
            status=status.HTTP_404_NOT_FOUND
        )
    
    session.ended_at = timezone.now()
    session.is_completed = True
    session.calculate_duration()
    session.save()
    
    # Update user progress
    update_user_progress(request.user, session)
    
    # Award coins and XP
    coins = min(50, session.duration_seconds // 60 * 2)  # 2 coins per minute
    xp = min(100, session.duration_seconds // 60 * 4)   # 4 XP per minute
    
    request.user.add_coins(coins, f"Speaking practice: {session.title}")
    request.user.add_xp(xp, f"Speaking practice: {session.title}")
    
    return Response({
        'message': 'Session completed successfully',
        'duration_seconds': session.duration_seconds,
        'coins_earned': coins,
        'xp_earned': xp,
        'overall_score': session.overall_score
    })


def update_user_progress(user, session):
    """Update user's speaking progress."""
    today = timezone.now().date()
    
    progress, created = SpeakingProgress.objects.get_or_create(
        user=user,
        date=today,
        defaults={
            'total_sessions': 1,
            'total_minutes': session.duration_seconds // 60,
            'average_score': session.overall_score,
            'average_fluency': session.fluency_score,
            'average_pronunciation': session.pronunciation_score,
        }
    )
    
    if not created:
        # Update existing progress
        progress.total_sessions += 1
        progress.total_minutes += session.duration_seconds // 60
        
        # Update averages
        total_sessions = progress.total_sessions
        progress.average_score = (
            (progress.average_score * (total_sessions - 1) + session.overall_score) / total_sessions
        )
        progress.average_fluency = (
            (progress.average_fluency * (total_sessions - 1) + session.fluency_score) / total_sessions
        )
        progress.average_pronunciation = (
            (progress.average_pronunciation * (total_sessions - 1) + session.pronunciation_score) / total_sessions
        )
        
        progress.save()


@api_view(['GET'])
@permission_classes([permissions.IsAuthenticated])
def speaking_stats(request):
    """Get user speaking statistics."""
    user = request.user
    
    # Basic stats
    total_sessions = SpeakingSession.objects.filter(
        user=user, is_completed=True
    ).count()
    
    total_minutes = SpeakingSession.objects.filter(
        user=user, is_completed=True
    ).aggregate(
        total=Avg('duration_seconds')
    )['total'] or 0
    
    total_minutes = int(total_minutes // 60)
    
    # Average scores
    avg_scores = SpeakingSession.objects.filter(
        user=user, is_completed=True
    ).aggregate(
        avg_score=Avg('overall_score'),
        avg_fluency=Avg('fluency_score'),
        avg_pronunciation=Avg('pronunciation_score')
    )
    
    # Streak
    current_streak = user.current_streak
    longest_streak = user.longest_streak
    
    # Words spoken (simplified)
    words_spoken = SpeakingMessage.objects.filter(
        session__user=user, message_type='user'
    ).count() * 10  # Estimate 10 words per message
    
    # Unique topics
    unique_topics = SpeakingSession.objects.filter(
        user=user
    ).values('topic').distinct().count()
    
    # Improvement rate (simplified)
    improvement_rate = 0.0
    if total_sessions > 1:
        recent_avg = SpeakingSession.objects.filter(
            user=user, is_completed=True
        ).order_by('-started_at')[:5].aggregate(
            avg=Avg('overall_score')
        )['avg'] or 0
        
        overall_avg = SpeakingSession.objects.filter(
            user=user, is_completed=True
        ).aggregate(
            avg=Avg('overall_score')
        )['avg'] or 0
        
        if overall_avg > 0:
            improvement_rate = ((recent_avg - overall_avg) / overall_avg) * 100
    
    data = {
        'total_sessions': total_sessions,
        'total_minutes': total_minutes,
        'average_score': round(avg_scores['avg_score'] or 0, 1),
        'average_fluency': round(avg_scores['avg_fluency'] or 0, 1),
        'average_pronunciation': round(avg_scores['avg_pronunciation'] or 0, 1),
        'current_streak': current_streak,
        'longest_streak': longest_streak,
        'words_spoken': words_spoken,
        'unique_topics': unique_topics,
        'improvement_rate': round(improvement_rate, 1)
    }
    
    serializer = SpeakingStatsSerializer(data)
    return Response(serializer.data)


class SpeakingGoalsListView(generics.ListCreateAPIView):
    """List and create speaking goals."""
    serializer_class = SpeakingGoalSerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def get_queryset(self):
        return SpeakingGoal.objects.filter(
            user=self.request.user, is_active=True
        ).order_by('target_date')


class SpeakingGoalsDetailView(generics.RetrieveUpdateDestroyAPIView):
    """Retrieve, update, or delete speaking goals."""
    serializer_class = SpeakingGoalSerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def get_queryset(self):
        return SpeakingGoal.objects.filter(user=self.request.user)


class SpeakingChallengeListView(generics.ListAPIView):
    """List available speaking challenges."""
    serializer_class = SpeakingChallengeSerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def get_queryset(self):
        now = timezone.now()
        return SpeakingChallenge.objects.filter(
            is_active=True,
            start_date__lte=now,
            end_date__gte=now
        ).order_by('start_date')
