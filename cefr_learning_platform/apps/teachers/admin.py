"""
Admin configuration for teachers app.
"""
from django.contrib import admin
from .models import (
    Teacher, TeacherAvailability, TeacherUnavailableDate, Lesson,
    LessonPackage, TeacherReview, TeacherEarning, AITeacher, AITeacherSession
)


@admin.register(Teacher)
class TeacherAdmin(admin.ModelAdmin):
    """Teacher admin."""
    list_display = ['full_name', 'country', 'is_native', 'average_rating', 'total_lessons', 'is_approved', 'is_active', 'is_featured']
    list_filter = ['is_approved', 'is_active', 'is_native', 'country', 'verification_status']
    search_fields = ['first_name', 'last_name', 'bio', 'specializations']
    list_editable = ['is_approved', 'is_active', 'is_featured']
    raw_id_fields = ['user']
    
    fieldsets = (
        ('Basic Information', {
            'fields': ('user', 'first_name', 'last_name', 'gender', 'birth_date')
        }),
        ('Location', {
            'fields': ('country', 'city', 'timezone')
        }),
        ('Language', {
            'fields': ('is_native', 'native_language', 'other_languages')
        }),
        ('Qualifications', {
            'fields': ('certifications', 'education', 'experience_years')
        }),
        ('Profile', {
            'fields': ('bio', 'teaching_style', 'specializations', 'levels_taught')
        }),
        ('Media', {
            'fields': ('profile_photo', 'video_intro')
        }),
        ('Pricing', {
            'fields': ('trial_price', 'hourly_rate', 'package_5_price', 'package_10_price')
        }),
        ('Statistics', {
            'fields': ('total_students', 'total_lessons', 'total_hours_taught', 'average_rating', 'review_count')
        }),
        ('Status', {
            'fields': ('is_approved', 'is_active', 'is_featured', 'verification_status')
        }),
    )


@admin.register(TeacherAvailability)
class TeacherAvailabilityAdmin(admin.ModelAdmin):
    """Teacher Availability admin."""
    list_display = ['teacher', 'day_of_week', 'start_time', 'end_time', 'is_available']
    list_filter = ['day_of_week', 'is_available']
    search_fields = ['teacher__first_name', 'teacher__last_name']
    raw_id_fields = ['teacher']


@admin.register(TeacherUnavailableDate)
class TeacherUnavailableDateAdmin(admin.ModelAdmin):
    """Teacher Unavailable Date admin."""
    list_display = ['teacher', 'date', 'reason', 'is_full_day']
    list_filter = ['is_full_day']
    search_fields = ['teacher__first_name', 'teacher__last_name', 'reason']
    raw_id_fields = ['teacher']
    date_hierarchy = 'date'


@admin.register(Lesson)
class LessonAdmin(admin.ModelAdmin):
    """Lesson admin."""
    list_display = ['student', 'teacher', 'scheduled_time', 'status', 'lesson_type', 'duration_minutes', 'price_coins']
    list_filter = ['status', 'lesson_type', 'scheduled_time']
    search_fields = ['student__email', 'teacher__first_name', 'teacher__last_name']
    raw_id_fields = ['student', 'teacher']
    date_hierarchy = 'scheduled_time'
    
    fieldsets = (
        ('Basic Information', {
            'fields': ('student', 'teacher', 'scheduled_time', 'duration_minutes', 'status', 'lesson_type')
        }),
        ('Content', {
            'fields': ('focus_areas', 'student_notes', 'teacher_notes', 'lesson_materials')
        }),
        ('Video Call', {
            'fields': ('meeting_link', 'meeting_id', 'recording_url')
        }),
        ('Payment', {
            'fields': ('price_coins', 'is_paid', 'payment_id')
        }),
        ('Attendance', {
            'fields': ('student_joined_at', 'teacher_joined_at', 'lesson_ended_at', 'actual_duration_minutes')
        }),
        ('Feedback', {
            'fields': ('student_rating', 'student_review', 'teacher_feedback')
        }),
    )


@admin.register(LessonPackage)
class LessonPackageAdmin(admin.ModelAdmin):
    """Lesson Package admin."""
    list_display = ['student', 'teacher', 'package_type', 'total_lessons', 'lessons_remaining', 'is_active']
    list_filter = ['package_type', 'is_active']
    search_fields = ['student__email', 'teacher__first_name', 'teacher__last_name']
    raw_id_fields = ['student', 'teacher']


@admin.register(TeacherReview)
class TeacherReviewAdmin(admin.ModelAdmin):
    """Teacher Review admin."""
    list_display = ['teacher', 'student', 'lesson', 'rating', 'would_recommend', 'is_public', 'created_at']
    list_filter = ['rating', 'would_recommend', 'is_public', 'is_verified']
    search_fields = ['teacher__first_name', 'teacher__last_name', 'student__email', 'comment']
    raw_id_fields = ['teacher', 'student', 'lesson']
    date_hierarchy = 'created_at'


@admin.register(TeacherEarning)
class TeacherEarningAdmin(admin.ModelAdmin):
    """Teacher Earning admin."""
    list_display = ['teacher', 'lesson', 'gross_amount', 'platform_fee', 'net_amount', 'is_paid_to_teacher', 'created_at']
    list_filter = ['is_paid_to_teacher', 'created_at']
    search_fields = ['teacher__first_name', 'teacher__last_name']
    raw_id_fields = ['teacher', 'lesson']
    date_hierarchy = 'created_at'


@admin.register(AITeacher)
class AITeacherAdmin(admin.ModelAdmin):
    """AI Teacher admin."""
    list_display = ['name', 'ai_type', 'total_sessions', 'average_rating', 'is_active', 'is_featured']
    list_filter = ['ai_type', 'is_active', 'is_featured']
    search_fields = ['name', 'description', 'specializations']
    list_editable = ['is_active', 'is_featured']
    
    fieldsets = (
        ('Basic Information', {
            'fields': ('name', 'ai_type', 'description', 'avatar_url')
        }),
        ('Capabilities', {
            'fields': ('specializations', 'levels_supported', 'languages')
        }),
        ('Session Details', {
            'fields': ('session_duration_minutes', 'price_coins')
        }),
        ('AI Configuration', {
            'fields': ('model_version', 'system_prompt', 'personality_traits')
        }),
        ('Statistics', {
            'fields': ('total_sessions', 'average_rating', 'total_minutes_taught')
        }),
        ('Status', {
            'fields': ('is_active', 'is_featured')
        }),
    )


@admin.register(AITeacherSession)
class AITeacherSessionAdmin(admin.ModelAdmin):
    """AI Teacher Session admin."""
    list_display = ['ai_teacher', 'student', 'started_at', 'duration_minutes', 'price_coins', 'student_rating']
    list_filter = ['ai_teacher', 'started_at', 'student_rating']
    search_fields = ['ai_teacher__name', 'student__email', 'session_topic']
    raw_id_fields = ['ai_teacher', 'student']
    date_hierarchy = 'started_at'
