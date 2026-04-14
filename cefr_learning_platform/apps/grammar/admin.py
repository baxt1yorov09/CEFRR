"""
Admin configuration for Grammar app.
"""
from django.contrib import admin
from .models import (
    GrammarTopic, GrammarExercise, UserGrammarProgress,
    GrammarTestAttempt, GrammarChatSession, GrammarUserStats
)


@admin.register(GrammarTopic)
class GrammarTopicAdmin(admin.ModelAdmin):
    list_display = ['title', 'level', 'category', 'difficulty', 'exercise_count', 'duration_minutes']
    list_filter = ['level', 'category', 'difficulty']
    search_fields = ['title', 'description']
    prepopulated_fields = {'slug': ('title',)}
    ordering = ['level', 'category', 'order']
    
    fieldsets = (
        ('Basic Information', {
            'fields': ('title', 'slug', 'level', 'category', 'difficulty')
        }),
        ('Content', {
            'fields': ('description', 'explanation', 'form_text')
        }),
        ('Advanced Content', {
            'fields': ('usage_rules', 'time_markers', 'common_mistakes', 'examples'),
            'classes': ('collapse',)
        }),
        ('Metadata', {
            'fields': ('duration_minutes', 'exercise_count', 'video_url', 'icon', 'color', 'order')
        }),
    )


@admin.register(GrammarExercise)
class GrammarExerciseAdmin(admin.ModelAdmin):
    list_display = ['topic', 'exercise_type', 'difficulty', 'order', 'points']
    list_filter = ['exercise_type', 'difficulty', 'topic__level']
    search_fields = ['topic__title', 'question_text']
    ordering = ['topic', 'order']
    
    fieldsets = (
        ('Basic Information', {
            'fields': ('topic', 'exercise_type', 'difficulty', 'order', 'points')
        }),
        ('Content', {
            'fields': ('question_text', 'options', 'correct_answer', 'explanation', 'hint')
        }),
    )


@admin.register(UserGrammarProgress)
class UserGrammarProgressAdmin(admin.ModelAdmin):
    list_display = ['user', 'topic', 'status', 'completion_percentage', 'accuracy_percentage', 'test_score']
    list_filter = ['status', 'topic__level', 'topic__category']
    search_fields = ['user__email', 'topic__title']
    ordering = ['-last_accessed']
    
    readonly_fields = ['completion_percentage', 'accuracy_percentage']


@admin.register(GrammarTestAttempt)
class GrammarTestAttemptAdmin(admin.ModelAdmin):
    list_display = ['user', 'topic', 'score_percentage', 'passed', 'started_at', 'time_taken_seconds']
    list_filter = ['passed', 'topic__level']
    search_fields = ['user__email', 'topic__title']
    ordering = ['-started_at']
    
    readonly_fields = ['score_percentage', 'passed', 'xp_earned', 'coins_earned']


@admin.register(GrammarChatSession)
class GrammarChatSessionAdmin(admin.ModelAdmin):
    list_display = ['user', 'session_id', 'topic', 'is_active', 'created_at']
    list_filter = ['is_active', 'topic']
    search_fields = ['user__email', 'session_id']
    ordering = ['-updated_at']


@admin.register(GrammarUserStats)
class GrammarUserStatsAdmin(admin.ModelAdmin):
    list_display = ['user', 'total_topics_completed', 'overall_progress_percentage', 'average_score', 'total_xp_earned']
    list_filter = ['overall_progress_percentage']
    search_fields = ['user__email']
    ordering = ['-total_xp_earned']
    
    readonly_fields = ['overall_progress_percentage']
