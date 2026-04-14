"""
Admin configuration for listening app.
"""
from django.contrib import admin
from .models import (
    Podcast, PodcastRating, ListeningSession, DictationExercise, DictationAttempt,
    AccentTraining, AccentQuiz, ListeningComprehension, ComprehensionQuestion,
    ComprehensionAttempt, VocabularyFromListening, ListeningProgress
)


@admin.register(Podcast)
class PodcastAdmin(admin.ModelAdmin):
    """Podcast admin."""
    list_display = ['title', 'host', 'level', 'topic', 'accent', 'average_rating', 'play_count', 'is_featured', 'audio_player']
    list_filter = ['level', 'topic', 'accent', 'is_active', 'is_featured', 'has_transcript']
    search_fields = ['title', 'description', 'host']
    raw_id_fields = []
    date_hierarchy = 'created_at'
    actions = ['mark_as_featured', 'mark_as_inactive', 'duplicate_podcast']
    
    fieldsets = (
        ('Basic Information', {
            'fields': ('title', 'description', 'host', 'cover_image')
        }),
        ('Content', {
            'fields': ('audio_file', 'transcript')
        }),
        ('Metadata', {
            'fields': ('level', 'topic', 'duration_seconds', 'episode_number', 'season_number', 'accent')
        }),
        ('Statistics', {
            'fields': ('play_count', 'download_count', 'average_rating', 'rating_count')
        }),
        ('Status', {
            'fields': ('is_active', 'is_featured', 'has_transcript')
        }),
    )
    
    def audio_player(self, obj):
        """Show audio player in list view."""
        if obj.audio_file:
            return f'<audio controls style="width: 200px;"><source src="{obj.audio_file.url}" type="audio/wav"></audio>'
        return "No audio"
    audio_player.short_description = 'Audio Player'
    audio_player.allow_tags = True
    
    def mark_as_featured(self, request, queryset):
        """Mark selected podcasts as featured."""
        updated = queryset.update(is_featured=True)
        self.message_user(request, f'{updated} podcasts marked as featured.')
    mark_as_featured.short_description = 'Mark as featured'
    
    def mark_as_inactive(self, request, queryset):
        """Mark selected podcasts as inactive."""
        updated = queryset.update(is_active=False)
        self.message_user(request, f'{updated} podcasts marked as inactive.')
    mark_as_inactive.short_description = 'Mark as inactive'
    
    def duplicate_podcast(self, request, queryset):
        """Duplicate selected podcasts."""
        count = 0
        for podcast in queryset:
            podcast.pk = None
            podcast.title = f"{podcast.title} (Copy)"
            podcast.play_count = 0
            podcast.download_count = 0
            podcast.rating_count = 0
            podcast.save()
            count += 1
        self.message_user(request, f'{count} podcasts duplicated.')
    duplicate_podcast.short_description = 'Duplicate podcast'


@admin.register(PodcastRating)
class PodcastRatingAdmin(admin.ModelAdmin):
    """Podcast rating admin."""
    list_display = ['user', 'podcast', 'rating', 'created_at']
    list_filter = ['rating']
    search_fields = ['user__email', 'podcast__title', 'review']
    raw_id_fields = ['user', 'podcast']
    date_hierarchy = 'created_at'


@admin.register(ListeningSession)
class ListeningSessionAdmin(admin.ModelAdmin):
    """Listening session admin."""
    list_display = ['user', 'podcast', 'duration_seconds', 'completion_percentage', 'is_completed', 'created_at']
    list_filter = ['is_completed', 'playback_speed']
    search_fields = ['user__email', 'podcast__title']
    raw_id_fields = ['user', 'podcast']
    date_hierarchy = 'created_at'


@admin.register(DictationExercise)
class DictationExerciseAdmin(admin.ModelAdmin):
    """Dictation exercise admin."""
    list_display = ['title', 'level', 'difficulty', 'max_replays', 'average_score', 'attempts_count', 'is_active']
    list_filter = ['level', 'difficulty', 'is_active']
    search_fields = ['title', 'description']
    date_hierarchy = 'created_at'
    
    fieldsets = (
        ('Basic Info', {
            'fields': ('title', 'description', 'audio_file', 'correct_text')
        }),
        ('Settings', {
            'fields': ('level', 'difficulty', 'max_replays', 'time_limit_seconds', 'word_count')
        }),
        ('Statistics', {
            'fields': ('average_score', 'attempts_count')
        }),
        ('Status', {
            'fields': ('is_active',)
        }),
    )


@admin.register(DictationAttempt)
class DictationAttemptAdmin(admin.ModelAdmin):
    """Dictation attempt admin."""
    list_display = ['user', 'exercise', 'accuracy_score', 'is_correct', 'time_taken_seconds', 'created_at']
    list_filter = ['is_correct', 'replays_used']
    search_fields = ['user__email', 'exercise__title', 'user_text']
    raw_id_fields = ['user', 'exercise']
    date_hierarchy = 'created_at'


@admin.register(AccentTraining)
class AccentTrainingAdmin(admin.ModelAdmin):
    """Accent training admin."""
    list_display = ['title', 'level', 'category', 'usage_count', 'is_active']
    list_filter = ['level', 'category', 'is_active']
    search_fields = ['title', 'description', 'sentence']
    date_hierarchy = 'created_at'


@admin.register(AccentQuiz)
class AccentQuizAdmin(admin.ModelAdmin):
    """Accent quiz admin."""
    list_display = ['user', 'training', 'played_accent', 'user_guess', 'is_correct', 'created_at']
    list_filter = ['played_accent', 'user_guess', 'is_correct']
    search_fields = ['user__email', 'training__title']
    raw_id_fields = ['user', 'training']
    date_hierarchy = 'created_at'


@admin.register(ListeningComprehension)
class ListeningComprehensionAdmin(admin.ModelAdmin):
    """Listening comprehension admin."""
    list_display = ['title', 'level', 'test_type', 'duration_seconds', 'question_count', 'average_score', 'is_active']
    list_filter = ['level', 'test_type', 'is_active']
    search_fields = ['title', 'description']
    date_hierarchy = 'created_at'
    
    fieldsets = (
        ('Basic Info', {
            'fields': ('title', 'description', 'audio_file', 'transcript')
        }),
        ('Settings', {
            'fields': ('level', 'test_type', 'duration_seconds', 'max_plays', 'time_limit_minutes', 'question_count')
        }),
        ('Statistics', {
            'fields': ('average_score', 'attempts_count')
        }),
        ('Status', {
            'fields': ('is_active',)
        }),
    )


@admin.register(ComprehensionQuestion)
class ComprehensionQuestionAdmin(admin.ModelAdmin):
    """Comprehension question admin."""
    list_display = ['test', 'question_number', 'question_type', 'points']
    list_filter = ['question_type']
    search_fields = ['question_text', 'test__title']
    raw_id_fields = ['test']
    ordering = ['test', 'question_number']


@admin.register(ComprehensionAttempt)
class ComprehensionAttemptAdmin(admin.ModelAdmin):
    """Comprehension attempt admin."""
    list_display = ['user', 'test', 'score', 'percentage', 'time_taken_minutes', 'created_at']
    list_filter = ['percentage']
    search_fields = ['user__email', 'test__title']
    raw_id_fields = ['user', 'test']
    date_hierarchy = 'created_at'


@admin.register(VocabularyFromListening)
class VocabularyFromListeningAdmin(admin.ModelAdmin):
    """Vocabulary from listening admin."""
    list_display = ['user', 'word', 'source_type', 'mastery_level', 'review_count', 'created_at']
    list_filter = ['source_type', 'mastery_level']
    search_fields = ['user__email', 'word', 'definition']
    raw_id_fields = ['user']
    date_hierarchy = 'created_at'


@admin.register(ListeningProgress)
class ListeningProgressAdmin(admin.ModelAdmin):
    """Listening progress admin."""
    list_display = ['user', 'total_listening_time', 'podcasts_completed', 'current_streak_days', 'current_level', 'level_progress']
    list_filter = ['current_level', 'current_streak_days']
    search_fields = ['user__email']
    raw_id_fields = ['user']
    date_hierarchy = 'last_practice_date'
    
    fieldsets = (
        ('Statistics', {
            'fields': ('total_listening_time', 'podcasts_completed', 'dictation_attempts', 'comprehension_tests')
        }),
        ('Performance', {
            'fields': ('average_dictation_score', 'average_comprehension_score', 'accent_identification_accuracy')
        }),
        ('Progress', {
            'fields': ('current_streak_days', 'longest_streak_days', 'last_practice_date', 'current_level', 'level_progress')
        }),
    )
