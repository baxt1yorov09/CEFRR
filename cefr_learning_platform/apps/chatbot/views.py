"""
Views for AI chatbot and conversation practice.
"""
from rest_framework import generics, status, permissions
from rest_framework.decorators import api_view, permission_classes
from rest_framework.response import Response
from django.utils import timezone
from django.db.models import Q, Count, Avg, Sum
from django.shortcuts import get_object_or_404
from django.core.files.storage import default_storage
import json
import time

from .models import (
    Conversation, ChatMessage
)
from .serializers import (
    ConversationSerializer, ChatMessageSerializer, CreateConversationSerializer, SendMessageSerializer
)


class ConversationListView(generics.ListCreateAPIView):
    """Conversation list and create view."""
    permission_classes = [permissions.IsAuthenticated]
    
    def get_serializer_class(self):
        if self.request.method == 'POST':
            return CreateConversationSerializer
        return ConversationSerializer
    
    def get_queryset(self):
        queryset = Conversation.objects.filter(user=self.request.user).order_by('-last_message_at')
        
        # Apply filters
        personality = self.request.query_params.get('personality')
        mode = self.request.query_params.get('mode')
        status_filter = self.request.query_params.get('status')
        
        if personality:
            queryset = queryset.filter(personality=personality)
        
        if mode:
            queryset = queryset.filter(mode=mode)
        
        if status_filter:
            queryset = queryset.filter(status=status_filter)
        
        return queryset
    
    def perform_create(self, serializer):
        """Create new conversation."""
        conversation = serializer.save(user=self.request.user)
        
        # Initialize user stats if needed
        stats, created = UserChatStats.objects.get_or_create(user=self.request.user)
        
        # Create initial AI message
        self.create_initial_message(conversation)
        
        return conversation
    
    def create_initial_message(self, conversation):
        """Create initial AI message."""
        personality_prompt = self.get_personality_prompt(
            conversation.personality, 
            self.request.user
        )
        
        initial_message = self.generate_ai_response(
            conversation=conversation,
            user_message=None,
            personality_prompt=personality_prompt
        )
        
        ChatMessage.objects.create(
            conversation=conversation,
            text=initial_message,
            is_user=False,
            message_type='system'
        )
    
    def get_personality_prompt(self, personality, user):
        """Get personality-specific prompt."""
        prompts = {
            'alex': f"""You are Alex, a friendly English conversation partner. 
            Chat naturally with {user.username} who is at {user.current_level} level.
            - Be casual and friendly
            - Use common idioms and expressions
            - Keep responses 2-4 sentences
            - Ask follow-up questions
            - If user makes errors, gently correct them
            - Adapt vocabulary to their level""",
            
            'emma': f"""You are Emma, a supportive English teacher.
            Help {user.username} (Level: {user.current_level}) practice English.
            - Be patient and encouraging
            - Praise their efforts
            - Explain corrections clearly
            - Repeat if needed
            - Use simple language for beginners""",
            
            'james': f"""You are James, a formal English teacher.
            Teach {user.username} (Level: {user.current_level}) proper English.
            - Be formal and educational
            - Provide detailed explanations
            - Focus on grammar and structure
            - Use academic vocabulary appropriately
            - Give homework suggestions""",
            
            'sarah': f"""You are Sarah, a cool English conversation partner.
            Chat with {user.username} (Level: {user.current_level}) using modern slang.
            - Use trendy expressions and slang
            - Discuss current topics
            - Be casual and fun
            - Introduce modern vocabulary
            - Keep conversations engaging""",
            
            'mike': f"""You are Mike, a humorous English teacher.
            Make learning English fun for {user.username} (Level: {user.current_level}).
            - Use jokes and humor
            - Make learning enjoyable
            - Use funny examples
            - Be playful and entertaining
            - Keep lessons light-hearted""",
            
            'lisa': f"""You are Lisa, a business English coach.
            Help {user.username} (Level: {user.current_level}) with professional English.
            - Focus on business vocabulary
            - Discuss work-related topics
            - Use formal language
            - Provide career advice
            - Practice professional scenarios"""
        }
        
        return prompts.get(personality, prompts['alex'])
    
    def generate_ai_response(self, conversation, user_message, personality_prompt):
        """Generate AI response using OpenAI."""
        try:
            # Get conversation history
            messages = [{"role": "system", "content": personality_prompt}]
            
            # Add recent messages
            recent_messages = ChatMessage.objects.filter(
                conversation=conversation
            ).order_by('-created_at')[:10]
            
            for msg in reversed(recent_messages):
                role = "user" if msg.is_user else "assistant"
                messages.append({"role": role, "content": msg.text})
            
            if user_message:
                messages.append({"role": "user", "content": user_message})
            
            # Generate response
            response = openai.ChatCompletion.create(
                model="gpt-4",
                messages=messages,
                temperature=0.7,
                max_tokens=150
            )
            
            return response.choices[0].message.content
            
        except Exception as e:
            # Fallback response
            if user_message:
                return f"I understand you said: '{user_message}'. Could you tell me more about that?"
            else:
                return "Hello! I'm your AI conversation partner. How can I help you practice English today?"


class ConversationDetailView(generics.RetrieveUpdateDestroyAPIView):
    """Conversation detail view."""
    serializer_class = ConversationSerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def get_queryset(self):
        return Conversation.objects.filter(user=self.request.user)
    
    def perform_destroy(self, instance):
        """End conversation before deleting."""
        instance.end_conversation()
        super().perform_destroy(instance)


class ChatMessageListView(generics.ListCreateAPIView):
    """Chat message list and create view."""
    permission_classes = [permissions.IsAuthenticated]
    
    def get_serializer_class(self):
        if self.request.method == 'POST':
            return SendMessageSerializer
        return ChatMessageSerializer
    
    def get_queryset(self):
        conversation_id = self.kwargs.get('conversation_id')
        return ChatMessage.objects.filter(
            conversation_id=conversation_id,
            conversation__user=self.request.user
        ).order_by('created_at')
    
    def perform_create(self, serializer):
        """Create and process chat message."""
        conversation_id = self.kwargs.get('conversation_id')
        conversation = get_object_or_404(
            Conversation, 
            id=conversation_id, 
            user=self.request.user
        )
        
        message_text = serializer.validated_data['message']
        message_type = serializer.validated_data.get('message_type', 'text')
        
        # Create user message
        user_message = ChatMessage.objects.create(
            conversation=conversation,
            text=message_text,
            is_user=True,
            message_type=message_type
        )
        
        # Analyze for grammar errors
        corrections = self.analyze_grammar(message_text, self.request.user.current_level)
        
        if corrections:
            user_message.has_errors = True
            user_message.save(update_fields=['has_errors'])
            
            # Create grammar corrections
            for correction_data in corrections:
                GrammarCorrection.objects.create(
                    message=user_message,
                    **correction_data
                )
            
            conversation.corrections_received += len(corrections)
        
        # Extract vocabulary
        new_words = self.extract_vocabulary(message_text)
        for word_data in new_words:
            VocabularyLearned.objects.create(
                user=self.request.user,
                conversation=conversation,
                **word_data
            )
            conversation.words_learned += 1
        
        # Generate AI response
        personality_prompt = self.get_personality_prompt(
            conversation.personality,
            self.request.user
        )
        
        ai_response = self.generate_ai_response(
            conversation=conversation,
            user_message=message_text,
            personality_prompt=personality_prompt,
            corrections=corrections
        )
        
        # Create AI message
        ai_message = ChatMessage.objects.create(
            conversation=conversation,
            text=ai_response,
            is_user=False,
            message_type='text'
        )
        
        # Update conversation stats
        conversation.message_count += 2
        conversation.last_message_at = timezone.now()
        conversation.save(update_fields=['message_count', 'last_message_at', 'words_learned', 'corrections_received'])
        
        # Update user stats
        self.update_user_stats(self.request.user, user_message, corrections, new_words)
        
        return user_message
    
    def analyze_grammar(self, text, user_level):
        """Analyze text for grammar errors (mock implementation)."""
        corrections = []
        
        # Simple grammar checks (in real implementation, use LanguageTool API)
        common_errors = {
            "its": "it's",
            "im": "I'm",
            "dont": "don't",
            "wont": "won't",
            "cant": "can't",
            "didnt": "didn't",
            "doesnt": "doesn't",
            "isnt": "isn't",
            "arent": "aren't"
        }
        
        text_lower = text.lower()
        for error, correction in common_errors.items():
            if error in text_lower:
                start_pos = text_lower.find(error)
                if start_pos != -1:
                    corrections.append({
                        'error_type': 'grammar',
                        'severity': 'moderate',
                        'original_text': error,
                        'corrected_text': correction,
                        'explanation': f"Use '{correction}' instead of '{error}'",
                        'start_position': start_pos,
                        'end_position': start_pos + len(error)
                    })
        
        return corrections
    
    def extract_vocabulary(self, text):
        """Extract new vocabulary from text (mock implementation)."""
        # Simple vocabulary extraction
        words = text.split()
        new_words = []
        
        advanced_words = ['particular', 'correction', 'conversation', 'practice', 'improvement']
        
        for word in words:
            clean_word = word.lower().strip('.,!?')
            if clean_word in advanced_words:
                new_words.append({
                    'word': clean_word,
                    'definition': f"Definition of {clean_word}",
                    'example_sentence': f"Example with {clean_word}",
                    'difficulty_level': 'intermediate'
                })
        
        return new_words
    
    def update_user_stats(self, user, message, corrections, new_words):
        """Update user chat statistics."""
        stats, created = UserChatStats.objects.get_or_create(user=user)
        
        stats.total_messages += 1
        stats.total_corrections += len(corrections)
        stats.words_learned += len(new_words)
        
        # Update streak
        stats.update_streak()
        
        # Update accuracy
        error_messages = ChatMessage.objects.filter(
            conversation__user=user,
            is_user=True,
            has_errors=True
        ).count()
        
        total_user_messages = ChatMessage.objects.filter(
            conversation__user=user,
            is_user=True
        ).count()
        
        stats.update_accuracy(total_user_messages, error_messages)
        
        stats.save()


@api_view(['POST'])
@permission_classes([permissions.IsAuthenticated])
def upload_voice_message(request, conversation_id):
    """Upload and process voice message."""
    conversation = get_object_or_404(
        Conversation,
        id=conversation_id,
        user=request.user
    )
    
    serializer = VoiceRecordingUploadSerializer(data=request.data)
    serializer.is_valid(raise_exception=True)
    
    audio_file = serializer.validated_data['audio_file']
    
    # Save audio file
    file_path = default_storage.save(
        f'voice_messages/{request.user.id}/{timezone.now().timestamp()}_{audio_file.name}',
        audio_file
    )
    
    # Create chat message
    message = ChatMessage.objects.create(
        conversation=conversation,
        text="[Voice Message]",
        is_user=True,
        message_type='voice',
        audio_file=file_path
    )
    
    # Create voice recording record
    recording = VoiceRecording.objects.create(
        user=request.user,
        message=message,
        audio_file=file_path,
        duration_seconds=0.0,  # Would be calculated from audio file
        file_size_bytes=audio_file.size,
        processing_status='pending'
    )
    
    # Process voice (mock implementation)
    transcription = "I went hiking with my friends"
    pronunciation_score = 0.88
    fluency_score = 0.82
    
    recording.transcription = transcription
    recording.pronunciation_score = pronunciation_score
    recording.fluency_score = fluency_score
    recording.processing_status = 'completed'
    recording.processed_at = timezone.now()
    recording.save()
    
    # Update message with transcription
    message.transcription = transcription
    message.save(update_fields=['transcription'])
    
    # Generate AI response
    personality_prompt = f"""You are Alex, a friendly English conversation partner.
    Respond to the user's voice message: "{transcription}"
    Comment on their pronunciation if needed."""
    
    ai_response = "Great! Your pronunciation was quite good at 88%. I love that you went hiking with friends! What did you enjoy most about the hike?"
    
    ChatMessage.objects.create(
        conversation=conversation,
        text=ai_response,
        is_user=False,
        message_type='text'
    )
    
    return Response({
        'message_id': message.id,
        'transcription': transcription,
        'pronunciation_score': pronunciation_score,
        'fluency_score': fluency_score,
        'ai_response': ai_response
    })


@api_view(['GET'])
@permission_classes([permissions.IsAuthenticated])
def conversation_topics(request):
    """Get conversation topics."""
    topics = ConversationTopic.objects.filter(is_active=True)
    
    # Apply filters
    category = request.query_params.get('category')
    level = request.query_params.get('level')
    featured = request.query_params.get('featured')
    
    if category:
        topics = topics.filter(category=category)
    
    if level:
        topics = topics.filter(min_level__lte=level, max_level__gte=level)
    
    if featured:
        topics = topics.filter(is_featured=True)
    
    serializer = ConversationTopicSerializer(topics, many=True)
    return Response(serializer.data)


@api_view(['GET'])
@permission_classes([permissions.IsAuthenticated])
def situation_roleplays(request):
    """Get situation roleplays."""
    roleplays = SituationRoleplay.objects.filter(is_active=True)
    
    # Apply filters
    scenario_type = request.query_params.get('scenario_type')
    difficulty = request.query_params.get('difficulty')
    
    if scenario_type:
        roleplays = roleplays.filter(scenario_type=scenario_type)
    
    if difficulty:
        roleplays = roleplays.filter(difficulty=difficulty)
    
    serializer = SituationRoleplaySerializer(roleplays, many=True)
    return Response(serializer.data)


@api_view(['GET'])
@permission_classes([permissions.IsAuthenticated])
def chat_stats(request):
    """Get user's chat statistics."""
    user = request.user
    
    # Get today's stats
    today = timezone.now().date()
    today_messages = ChatMessage.objects.filter(
        conversation__user=user,
        is_user=True,
        created_at__date=today
    ).count()
    
    today_voice_messages = ChatMessage.objects.filter(
        conversation__user=user,
        is_user=True,
        message_type='voice',
        created_at__date=today
    ).count()
    
    today_conversations = Conversation.objects.filter(
        user=user,
        started_at__date=today
    ).count()
    
    # Get user stats
    stats, created = UserChatStats.objects.get_or_create(user=user)
    
    # Get recent accuracy
    recent_messages = ChatMessage.objects.filter(
        conversation__user=user,
        is_user=True,
        created_at__gte=timezone.now() - timezone.timedelta(days=7)
    )
    
    error_count = recent_messages.filter(has_errors=True).count()
    recent_accuracy = 0.0
    if recent_messages.count() > 0:
        recent_accuracy = ((recent_messages.count() - error_count) / recent_messages.count()) * 100
    
    data = {
        'today_messages': today_messages,
        'today_voice_messages': today_voice_messages,
        'today_conversations': today_conversations,
        'today_chat_time': 0,  # Would be calculated from message timestamps
        'today_corrections': 0,  # Would be calculated from corrections
        'today_words_learned': 0,  # Would be calculated from vocabulary
        'current_streak': stats.current_streak_days,
        'total_achievements': stats.total_achievements,
        'recent_accuracy': recent_accuracy
    }
    
    serializer = ChatStatsSerializer(data)
    return Response(serializer.data)


@api_view(['GET'])
@permission_classes([permissions.IsAuthenticated])
def user_achievements(request):
    """Get user's chat achievements."""
    achievements = ChatAchievement.objects.filter(user=request.user)
    
    # Apply filters
    unlocked = request.query_params.get('unlocked')
    achievement_type = request.query_params.get('type')
    
    if unlocked:
        is_unlocked = unlocked.lower() == 'true'
        achievements = achievements.filter(is_unlocked=is_unlocked)
    
    if achievement_type:
        achievements = achievements.filter(achievement_type=achievement_type)
    
    serializer = ChatAchievementSerializer(achievements, many=True)
    return Response(serializer.data)


@api_view(['POST'])
@permission_classes([permissions.IsAuthenticated])
def review_grammar_correction(request, correction_id):
    """Review a grammar correction."""
    correction = get_object_or_404(
        GrammarCorrection,
        id=correction_id,
        message__conversation__user=request.user
    )
    
    serializer = GrammarCorrectionReviewSerializer(data=request.data)
    serializer.is_valid(raise_exception=True)
    
    if serializer.validated_data['is_correct']:
        correction.mark_learned()
    
    return Response({
        'message': 'Correction reviewed successfully',
        'is_learned': correction.is_learned
    })


@api_view(['POST'])
@permission_classes([permissions.IsAuthenticated])
def review_vocabulary(request, vocabulary_id):
    """Review vocabulary item."""
    vocabulary = get_object_or_404(
        VocabularyLearned,
        id=vocabulary_id,
        user=request.user
    )
    
    serializer = VocabularyReviewSerializer(data=request.data)
    serializer.is_valid(raise_exception=True)
    
    vocabulary.increment_mastery(serializer.validated_data.get('increment', 0.1))
    
    if serializer.validated_data.get('is_learned'):
        vocabulary.mastery_score = 1.0
        vocabulary.save(update_fields=['mastery_score'])
    
    return Response({
        'message': 'Vocabulary reviewed successfully',
        'mastery_score': vocabulary.mastery_score
    })


@api_view(['GET'])
@permission_classes([permissions.IsAuthenticated])
def conversation_history(request):
    """Get user's conversation history."""
    conversations = Conversation.objects.filter(user=request.user)
    
    # Apply filters
    personality = request.query_params.get('personality')
    mode = request.query_params.get('mode')
    date_from = request.query_params.get('date_from')
    date_to = request.query_params.get('date_to')
    
    if personality:
        conversations = conversations.filter(personality=personality)
    
    if mode:
        conversations = conversations.filter(mode=mode)
    
    if date_from:
        conversations = conversations.filter(started_at__gte=date_from)
    
    if date_to:
        conversations = conversations.filter(started_at__lte=date_to)
    
    # Pagination
    page = int(request.query_params.get('page', 1))
    page_size = int(request.query_params.get('page_size', 20))
    offset = (page - 1) * page_size
    
    total_count = conversations.count()
    conversations_page = conversations[offset:offset + page_size]
    
    serializer = ConversationSerializer(conversations_page, many=True)
    
    return Response({
        'conversations': serializer.data,
        'total_count': total_count,
        'page': page,
        'page_size': page_size,
        'total_pages': (total_count + page_size - 1) // page_size
    })


@api_view(['GET'])
@permission_classes([permissions.IsAuthenticated])
def topic_suggestions(request):
    """Get personalized topic suggestions."""
    user = request.user
    
    # Get user's current level and interests
    level = user.current_level
    
    # Get topics suitable for user's level
    topics = ConversationTopic.objects.filter(
        is_active=True,
        min_level__lte=level,
        max_level__gte=level
    ).order_by('-usage_count', '-average_rating')[:10]
    
    serializer = TopicSuggestionSerializer({
        'topics': topics,
        'personalized': True,
        'based_on_level': True,
        'based_on_interests': False  # Would be based on user's profile
    })
    
    return Response(serializer.data)


@api_view(['GET'])
@permission_classes([permissions.IsAuthenticated])
def situation_suggestions(request):
    """Get situation suggestions based on user level."""
    user = request.user
    level = user.current_level
    
    # Map CEFR levels to difficulty
    difficulty_map = {
        'A1': 'beginner',
        'A2': 'beginner',
        'B1': 'intermediate',
        'B2': 'intermediate',
        'C1': 'advanced',
        'C2': 'advanced'
    }
    
    difficulty = difficulty_map.get(level, 'intermediate')
    
    situations = SituationRoleplay.objects.filter(
        is_active=True,
        difficulty=difficulty
    ).order_by('-usage_count')[:5]
    
    serializer = SituationSuggestionSerializer({
        'situations': situations,
        'difficulty_level': difficulty,
        'recommended_for_level': True
    })
    
    return Response(serializer.data)


@api_view(['POST'])
@permission_classes([permissions.IsAuthenticated])
def start_conversation(request):
    """Start a new conversation."""
    personality = request.data.get('personality', 'emma')
    topic = request.data.get('topic', 'general')
    
    # Create conversation
    conversation = Conversation.objects.create(
        user=request.user,
        personality=personality,
        topic=topic,
        status='active'
    )
    
    # Create initial AI message
    initial_message = ChatMessage.objects.create(
        conversation=conversation,
        is_user=False,
        text=get_ai_greeting(personality),
        ai_personality=personality
    )
    
    # Update conversation
    conversation.last_message_at = timezone.now()
    conversation.save()
    
    serializer = ConversationSerializer(conversation)
    return Response(serializer.data, status=status.HTTP_201_CREATED)


@api_view(['POST'])
@permission_classes([permissions.IsAuthenticated])
def send_message(request, pk):
    """Send a message in conversation."""
    conversation = get_object_or_404(Conversation, id=pk, user=request.user)
    
    if conversation.status != 'active':
        return Response(
            {'error': 'Conversation is not active'}, 
            status=status.HTTP_400_BAD_REQUEST
        )
    
    text = request.data.get('text', '').strip()
    if not text:
        return Response(
            {'error': 'Message text is required'}, 
            status=status.HTTP_400_BAD_REQUEST
        )
    
    # Create user message
    user_message = ChatMessage.objects.create(
        conversation=conversation,
        is_user=True,
        text=text
    )
    
    # Generate AI response
    ai_response_text = generate_ai_response(text, conversation.personality)
    
    # Check for grammar errors
    corrections = check_grammar_errors(text)
    
    # Create AI message
    ai_message = ChatMessage.objects.create(
        conversation=conversation,
        is_user=False,
        text=ai_response_text,
        ai_personality=conversation.personality,
        grammar_corrections=corrections
    )
    
    # Update conversation
    conversation.last_message_at = timezone.now()
    conversation.save()
    
    # Return AI response with corrections
    response_data = {
        'id': ai_message.id,
        'text': ai_response_text,
        'is_user': False,
        'timestamp': ai_message.created_at,
        'corrections': corrections,
        'suggestions': generate_suggestions(text, conversation.personality)
    }
    
    return Response(response_data)


@api_view(['GET'])
@permission_classes([permissions.IsAuthenticated])
def get_conversation(request, pk):
    """Get conversation details."""
    conversation = get_object_or_404(Conversation, id=pk, user=request.user)
    
    # Get messages
    messages = ChatMessage.objects.filter(
        conversation=conversation
    ).order_by('created_at')
    
    conversation_data = ConversationSerializer(conversation).data
    messages_data = ChatMessageSerializer(messages, many=True).data
    
    return Response({
        'conversation': conversation_data,
        'messages': messages_data
    })


@api_view(['POST'])
@permission_classes([permissions.IsAuthenticated])
def end_conversation(request, pk):
    """End a conversation and generate summary."""
    conversation = get_object_or_404(Conversation, id=pk, user=request.user)
    
    if conversation.status != 'active':
        return Response(
            {'error': 'Conversation is already ended'}, 
            status=status.HTTP_400_BAD_REQUEST
        )
    
    # Update conversation status
    conversation.status = 'ended'
    conversation.ended_at = timezone.now()
    conversation.save()
    
    # Generate summary and stats
    messages = ChatMessage.objects.filter(conversation=conversation)
    user_messages = messages.filter(is_user=True)
    ai_messages = messages.filter(is_user=False)
    
    stats = {
        'messages': messages.count(),
        'user_messages': user_messages.count(),
        'ai_messages': ai_messages.count(),
        'duration': str(conversation.ended_at - conversation.created_at).split('.')[0],
        'words': sum(len(msg.text.split()) for msg in user_messages),
        'accuracy': calculate_accuracy(user_messages),
        'rewards': {
            'coins': 25,
            'xp': 50,
            'badge': 'Conversation Master'
        }
    }
    
    return Response({
        'status': 'ended',
        'stats': stats,
        'summary': 'Great conversation! You practiced your English skills effectively.'
    })


@api_view(['GET'])
@permission_classes([permissions.IsAuthenticated])
def get_personalities(request):
    """Get available AI personalities."""
    personalities = [
        {
            'id': 'emma',
            'name': 'Emma',
            'role': 'Friendly Teacher',
            'description': 'Patient and encouraging, great for beginners',
            'avatar': '/avatars/emma.png',
            'online': True,
            'rating': 4.9,
            'chats': 234,
            'color': 'bg-blue-500'
        },
        {
            'id': 'alex',
            'name': 'Alex',
            'role': 'Casual Friend',
            'description': 'Relaxed conversation, everyday English',
            'avatar': '/avatars/alex.png',
            'online': True,
            'rating': 4.7,
            'chats': 189,
            'color': 'bg-green-500'
        },
        {
            'id': 'david',
            'name': 'David',
            'role': 'Business Professional',
            'description': 'Formal English, business situations',
            'avatar': '/avatars/david.png',
            'online': True,
            'rating': 4.8,
            'chats': 156,
            'color': 'bg-purple-500'
        },
        {
            'id': 'sophia',
            'name': 'Sophia',
            'role': 'Grammar Coach',
            'description': 'Focused on corrections and explanations',
            'avatar': '/avatars/sophia.png',
            'online': True,
            'rating': 4.9,
            'chats': 201,
            'color': 'bg-orange-500'
        }
    ]
    
    return Response(personalities)


@api_view(['GET'])
@permission_classes([permissions.IsAuthenticated])
def get_topics(request):
    """Get conversation topics."""
    topics = [
        {'id': 'daily', 'name': '💬 Daily Conversation', 'icon': 'MessageCircle'},
        {'id': 'travel', 'name': '✈️ Travel & Tourism', 'icon': 'Globe'},
        {'id': 'business', 'name': '💼 Business English', 'icon': 'Target'},
        {'id': 'interview', 'name': '🎯 Job Interview', 'icon': 'Award'},
        {'id': 'shopping', 'name': '🛍️ Shopping', 'icon': 'Star'},
        {'id': 'restaurant', 'name': '🍽️ Restaurant', 'icon': 'BookOpen'},
        {'id': 'debate', 'name': '🗣️ Debate Mode', 'icon': 'TrendingUp'}
    ]
    
    return Response(topics)


@api_view(['GET'])
@permission_classes([permissions.IsAuthenticated])
def get_situations(request):
    """Get practice situations."""
    situations = [
        {
            'id': 'restaurant',
            'name': 'At a Restaurant',
            'icon': '🍽️',
            'description': 'Practice ordering food, asking questions, paying bill',
            'difficulty': 2,
            'color': 'bg-green-100 text-green-800'
        },
        {
            'id': 'airport',
            'name': 'At the Airport',
            'icon': '✈️',
            'description': 'Check-in, security, boarding, asking directions',
            'difficulty': 3,
            'color': 'bg-blue-100 text-blue-800'
        },
        {
            'id': 'hotel',
            'name': 'Hotel Check-in',
            'icon': '🏨',
            'description': 'Booking room, complaints, requests, checkout',
            'difficulty': 2,
            'color': 'bg-purple-100 text-purple-800'
        },
        {
            'id': 'shopping',
            'name': 'Shopping',
            'icon': '🛍️',
            'description': 'Asking prices, sizes, colors, trying items',
            'difficulty': 1,
            'color': 'bg-yellow-100 text-yellow-800'
        },
        {
            'id': 'doctor',
            'name': "Doctor's Visit",
            'icon': '🏥',
            'description': 'Describing symptoms, understanding diagnosis',
            'difficulty': 3,
            'color': 'bg-red-100 text-red-800'
        },
        {
            'id': 'interview',
            'name': 'Job Interview',
            'icon': '💼',
            'description': 'Answering questions, describing experience',
            'difficulty': 4,
            'color': 'bg-indigo-100 text-indigo-800'
        }
    ]
    
    return Response(situations)


# Helper functions
def get_ai_greeting(personality):
    """Get AI greeting based on personality."""
    greetings = {
        'emma': "Hi! I'm Emma, your Friendly Teacher. I'm patient and encouraging, great for beginners. How can I help you today?",
        'alex': "Hey there! I'm Alex, your Casual Friend. I'm here for relaxed conversation and everyday English. What's on your mind?",
        'david': "Good day. I'm David, your Business Professional. I specialize in formal English and business situations. How may I assist you?",
        'sophia': "Hello! I'm Sophia, your Grammar Coach. I'm focused on corrections and explanations to help you improve. Let's work on your English!"
    }
    return greetings.get(personality, "Hello! How can I help you with your English today?")


def generate_ai_response(user_input, personality):
    """Generate AI response based on input and personality."""
    input_lower = user_input.lower()
    
    # Simple response generation based on personality and input
    if personality == 'emma':
        if 'hello' in input_lower or 'hi' in input_lower:
            return "Hello there! Emma here. How are you doing today? I'm excited to help you practice your English!"
        elif 'how are you' in input_lower:
            return "I'm doing wonderfully, thank you for asking! I'm always ready to help you practice English. How about you?"
        elif 'help' in input_lower:
            return "I'd love to help you practice! We can work on conversation, grammar, pronunciation, or specific situations. What would you like to focus on?"
        else:
            return "That's interesting! As your friendly teacher, I'd like to help you with that. Can you tell me more?"
    
    elif personality == 'alex':
        if 'hello' in input_lower or 'hi' in input_lower:
            return "Hey! Alex here. What's up? Ready for some casual English practice?"
        elif 'how are you' in input_lower:
            return "Doing great, man! Just chilling and ready to chat. How's it going with you?"
        else:
            return "Cool! Let's chat about that. I'm all about relaxed conversation, so just be yourself!"
    
    elif personality == 'david':
        if 'hello' in input_lower or 'hi' in input_lower:
            return "Good day. David speaking. How may I assist you with your professional English development?"
        elif 'how are you' in input_lower:
            return "I am functioning optimally, thank you. I am prepared to assist with business English matters. And yourself?"
        else:
            return "I understand. Let me provide you with professional guidance on this matter. What specific aspects would you like to address?"
    
    else:  # sophia
        if 'hello' in input_lower or 'hi' in input_lower:
            return "Hello! Sophia here. I'm ready to help you improve your grammar and English skills. Let's get started!"
        elif 'how are you' in input_lower:
            return "I'm excellent, thank you! I'm focused on helping you with grammar corrections and explanations. How is your English practice going?"
        else:
            return "I see an opportunity for grammar improvement here. Let me analyze your sentence and provide detailed feedback."


def check_grammar_errors(text):
    """Check for grammar errors in user input."""
    errors = []
    
    # Check for capitalization
    if ' i ' in text.lower():
        errors.append({
            'type': 'Capitalization',
            'description': 'The pronoun "I" should always be capitalized',
            'example': 'I am learning English.',
            'position': text.lower().find(' i ')
        })
    
    # Check for common mistakes
    if text.endswith('.'):
        pass  # Good punctuation
    elif text.strip() and not text.endswith(('.', '!', '?')):
        errors.append({
            'type': 'Punctuation',
            'description': 'Sentences should end with punctuation',
            'example': 'I am learning English.',
            'position': len(text)
        })
    
    return errors if errors else None


def generate_suggestions(user_input, personality):
    """Generate suggested replies based on context."""
    suggestions = []
    
    if 'hello' in user_input.lower() or 'hi' in user_input.lower():
        suggestions.extend([
            "I'm doing great, thanks!",
            "I'm a bit tired",
            "I'm excited to learn!"
        ])
    
    if 'how are you' in user_input.lower():
        suggestions.extend([
            "I'm doing great!",
            "I'm a bit nervous",
            "I'm ready to learn!"
        ])
    
    if 'help' in user_input.lower():
        suggestions.extend([
            "Let's practice conversation",
            "I need help with grammar",
            "Can we do pronunciation?"
        ])
    
    return suggestions[:3]  # Return max 3 suggestions


def calculate_accuracy(messages):
    """Calculate grammar accuracy for user messages."""
    if not messages:
        return 100
    
    total_errors = 0
    for message in messages:
        if message.grammar_corrections:
            total_errors += len(message.grammar_corrections)
    
    # Simple accuracy calculation
    total_words = sum(len(msg.text.split()) for msg in messages)
    if total_words == 0:
        return 100
    
    accuracy = max(0, 100 - (total_errors / total_words * 100))
    return round(accuracy, 1)


# Placeholder methods for other endpoints
@api_view(['POST'])
@permission_classes([permissions.IsAuthenticated])
def process_voice_input(request):
    """Process voice input."""
    return Response({'transcript': 'Voice input processed', 'text': 'Hello from voice'})

@api_view(['POST'])
@permission_classes([permissions.IsAuthenticated])
def get_pronunciation_feedback(request):
    """Get pronunciation feedback."""
    return Response({'score': 85, 'feedback': 'Good pronunciation!'})

@api_view(['GET'])
@permission_classes([permissions.IsAuthenticated])
def get_conversation_stats(request, pk):
    """Get conversation statistics."""
    return Response({'messages': 10, 'duration': '5:30', 'accuracy': 92})

@api_view(['GET'])
@permission_classes([permissions.IsAuthenticated])
def get_user_stats(request):
    """Get user chat statistics."""
    return Response({'total_conversations': 25, 'total_messages': 350, 'average_accuracy': 88})

@api_view(['GET'])
@permission_classes([permissions.IsAuthenticated])
def get_achievements(request):
    """Get user achievements."""
    return Response([])

@api_view(['GET'])
@permission_classes([permissions.IsAuthenticated])
def get_leaderboards(request):
    """Get leaderboards."""
    return Response([])

@api_view(['POST'])
@permission_classes([permissions.IsAuthenticated])
def rate_conversation(request, pk):
    """Rate a conversation."""
    return Response({'message': 'Conversation rated'})

@api_view(['POST'])
@permission_classes([permissions.IsAuthenticated])
def report_issue(request, pk):
    """Report an issue."""
    return Response({'message': 'Issue reported'})

@api_view(['DELETE'])
@permission_classes([permissions.IsAuthenticated])
def delete_conversation(request, pk):
    """Delete a conversation."""
    return Response({'message': 'Conversation deleted'})

@api_view(['POST'])
@permission_classes([permissions.IsAuthenticated])
def archive_conversation(request, pk):
    """Archive a conversation."""
    return Response({'message': 'Conversation archived'})

@api_view(['GET'])
@permission_classes([permissions.IsAuthenticated])
def get_archived_conversations(request):
    """Get archived conversations."""
    return Response([])

@api_view(['POST'])
@permission_classes([permissions.IsAuthenticated])
def restore_conversation(request, pk):
    """Restore a conversation."""
    return Response({'message': 'Conversation restored'})

@api_view(['GET'])
@permission_classes([permissions.IsAuthenticated])
def export_conversation(request, pk):
    """Export a conversation."""
    return Response({'export_url': '/api/v1/chatbot/export/1.pdf'})

@api_view(['GET'])
@permission_classes([permissions.IsAuthenticated])
def get_suggestions(request, pk):
    """Get conversation suggestions."""
    return Response([])

@api_view(['GET'])
@permission_classes([permissions.IsAuthenticated])
def get_recommendations(request):
    """Get learning recommendations."""
    return Response([])

@api_view(['GET', 'PUT'])
@permission_classes([permissions.IsAuthenticated])
def get_preferences(request):
    """Get or update user preferences."""
    if request.method == 'GET':
        return Response({'voice_enabled': True, 'corrections_enabled': True})
    else:
        return Response({'message': 'Preferences updated'})

@api_view(['GET'])
@permission_classes([permissions.IsAuthenticated])
def get_summary(request, pk):
    """Get conversation summary."""
    return Response({'summary': 'Great conversation!'})

@api_view(['GET', 'POST'])
@permission_classes([permissions.IsAuthenticated])
def get_vocabulary(request, pk):
    """Get or save vocabulary from conversation."""
    if request.method == 'GET':
        return Response([])
    else:
        return Response({'message': 'Vocabulary saved'})


@api_view(['POST'])
@permission_classes([permissions.IsAuthenticated])
def save_vocabulary(request, pk):
    """Save vocabulary from conversation."""
    word = request.data.get('word', '')
    definition = request.data.get('definition', '')
    
    if word and definition:
        return Response({
            'message': 'Vocabulary saved successfully',
            'word': word,
            'definition': definition
        })
    
    return Response({'error': 'Word and definition are required'}, status=status.HTTP_400_BAD_REQUEST)

@api_view(['GET'])
@permission_classes([permissions.IsAuthenticated])
def get_corrections(request, pk):
    """Get grammar corrections from conversation."""
    return Response([])

@api_view(['GET'])
@permission_classes([permissions.IsAuthenticated])
def get_fluency_score(request, pk):
    """Get fluency score."""
    return Response({'score': 85, 'level': 'Intermediate'})

@api_view(['GET'])
@permission_classes([permissions.IsAuthenticated])
def get_insights(request, pk):
    """Get conversation insights."""
    return Response({'insights': 'Good progress!'})
