"""
Serializers for teachers platform app.
"""
from rest_framework import serializers
from django.utils import timezone
from django.db.models import Avg, Count
from .models import (
    Teacher, TeacherAvailability, TeacherUnavailableDate, Lesson,
    LessonPackage, TeacherReview, TeacherEarning, AITeacher, AITeacherSession
)


class TeacherSerializer(serializers.ModelSerializer):
    """Serializer for teacher profiles."""
    full_name = serializers.ReadOnlyField()
    display_name = serializers.ReadOnlyField()
    average_rating = serializers.FloatField(read_only=True)
    review_count = serializers.IntegerField(read_only=True)
    next_available_time = serializers.SerializerMethodField()
    is_available_now = serializers.SerializerMethodField()
    
    class Meta:
        model = Teacher
        fields = [
            'id', 'first_name', 'last_name', 'full_name', 'display_name',
            'gender', 'country', 'city', 'timezone', 'is_native',
            'native_language', 'other_languages', 'certifications',
            'education', 'experience_years', 'bio', 'teaching_style',
            'specializations', 'levels_taught', 'profile_photo',
            'video_intro', 'trial_price', 'hourly_rate', 'package_5_price',
            'package_10_price', 'total_students', 'total_lessons',
            'total_hours_taught', 'average_rating', 'review_count',
            'response_time_hours', 'flexible_schedule', 'is_approved',
            'is_active', 'is_featured', 'verification_status',
            'next_available_time', 'is_available_now'
        ]
        read_only_fields = [
            'total_students', 'total_lessons', 'total_hours_taught',
            'average_rating', 'review_count', 'verification_status'
        ]
    
    def get_next_available_time(self, obj):
        """Get next available time slot for the teacher."""
        # This would require complex logic to calculate based on availability
        # For now, return a placeholder
        return None
    
    def get_is_available_now(self, obj):
        """Check if teacher is available right now."""
        # This would check current time against availability schedule
        # For now, return False
        return False


class TeacherDetailSerializer(TeacherSerializer):
    """Detailed serializer for teacher profiles."""
    availability = serializers.SerializerMethodField()
    upcoming_lessons = serializers.SerializerMethodField()
    recent_reviews = serializers.SerializerMethodField()
    
    class Meta(TeacherSerializer.Meta):
        fields = TeacherSerializer.Meta.fields + [
            'availability', 'upcoming_lessons', 'recent_reviews'
        ]
    
    def get_availability(self, obj):
        """Get teacher's weekly availability."""
        availability = obj.availability.filter(is_available=True).order_by('day_of_week', 'start_time')
        return TeacherAvailabilitySerializer(availability, many=True).data
    
    def get_upcoming_lessons(self, obj):
        """Get upcoming lessons for the teacher (limited)."""
        if 'request' in self.context:
            user = self.context['request'].user
            lessons = obj.lessons.filter(
                student=user,
                status='scheduled',
                scheduled_time__gt=timezone.now()
            ).order_by('scheduled_time')[:3]
            return LessonSerializer(lessons, many=True).data
        return []
    
    def get_recent_reviews(self, obj):
        """Get recent reviews for the teacher."""
        reviews = obj.reviews.filter(
            is_public=True
        ).order_by('-created_at')[:5]
        return TeacherReviewSerializer(reviews, many=True).data


class TeacherAvailabilitySerializer(serializers.ModelSerializer):
    """Serializer for teacher availability."""
    day_name = serializers.CharField(source='get_day_of_week_display', read_only=True)
    
    class Meta:
        model = TeacherAvailability
        fields = [
            'id', 'day_of_week', 'day_name', 'start_time', 'end_time',
            'is_available', 'recurring_exceptions'
        ]


class TeacherUnavailableDateSerializer(serializers.ModelSerializer):
    """Serializer for teacher unavailable dates."""
    class Meta:
        model = TeacherUnavailableDate
        fields = [
            'id', 'date', 'reason', 'is_full_day', 'start_time', 'end_time'
        ]


class LessonSerializer(serializers.ModelSerializer):
    """Serializer for lessons."""
    teacher_name = serializers.CharField(source='teacher.full_name', read_only=True)
    student_email = serializers.CharField(source='student.email', read_only=True)
    is_upcoming = serializers.ReadOnlyField()
    can_be_cancelled = serializers.ReadOnlyField()
    
    class Meta:
        model = Lesson
        fields = [
            'id', 'student', 'teacher', 'teacher_name', 'student_email',
            'scheduled_time', 'duration_minutes', 'status', 'lesson_type',
            'focus_areas', 'student_notes', 'teacher_notes',
            'lesson_materials', 'meeting_link', 'meeting_id', 'recording_url',
            'price_coins', 'is_paid', 'student_joined_at', 'teacher_joined_at',
            'lesson_ended_at', 'actual_duration_minutes', 'student_rating',
            'student_review', 'teacher_feedback', 'reschedule_count',
            'created_at', 'updated_at', 'is_upcoming', 'can_be_cancelled'
        ]
        read_only_fields = [
            'meeting_link', 'meeting_id', 'recording_url', 'price_coins',
            'student_joined_at', 'teacher_joined_at', 'lesson_ended_at',
            'actual_duration_minutes', 'reschedule_count'
        ]


class LessonCreateSerializer(serializers.ModelSerializer):
    """Serializer for creating new lessons."""
    class Meta:
        model = Lesson
        fields = [
            'teacher', 'scheduled_time', 'duration_minutes', 'lesson_type',
            'focus_areas', 'student_notes'
        ]
    
    def validate_scheduled_time(self, value):
        """Validate that the scheduled time is in the future."""
        if value <= timezone.now():
            raise serializers.ValidationError("Lesson time must be in the future")
        return value
    
    def validate_teacher(self, value):
        """Validate that the teacher is available and approved."""
        if not value.is_approved or not value.is_active:
            raise serializers.ValidationError("Teacher is not available for booking")
        return value


class LessonPackageSerializer(serializers.ModelSerializer):
    """Serializer for lesson packages."""
    teacher_name = serializers.CharField(source='teacher.full_name', read_only=True)
    
    class Meta:
        model = LessonPackage
        fields = [
            'id', 'teacher', 'teacher_name', 'package_type', 'total_lessons',
            'lessons_remaining', 'price_coins', 'purchase_date', 'expiry_date',
            'is_active', 'lessons_used', 'last_lesson_date'
        ]
        read_only_fields = [
            'lessons_remaining', 'purchase_date', 'expiry_date',
            'is_active', 'lessons_used', 'last_lesson_date'
        ]


class TeacherReviewSerializer(serializers.ModelSerializer):
    """Serializer for teacher reviews."""
    student_name = serializers.CharField(source='student.email', read_only=True)
    lesson_date = serializers.CharField(source='lesson.scheduled_time', read_only=True)
    
    class Meta:
        model = TeacherReview
        fields = [
            'id', 'teacher', 'student', 'student_name', 'lesson', 'lesson_date',
            'rating', 'comment', 'would_recommend', 'teaching_quality',
            'communication', 'punctuality', 'is_public', 'is_verified',
            'created_at', 'updated_at'
        ]
        read_only_fields = [
            'is_verified', 'created_at', 'updated_at'
        ]


class TeacherEarningSerializer(serializers.ModelSerializer):
    """Serializer for teacher earnings."""
    lesson_date = serializers.CharField(source='lesson.scheduled_time', read_only=True)
    student_email = serializers.CharField(source='lesson.student.email', read_only=True)
    
    class Meta:
        model = TeacherEarning
        fields = [
            'id', 'teacher', 'lesson', 'lesson_date', 'student_email',
            'gross_amount', 'platform_fee', 'net_amount',
            'is_paid_to_teacher', 'payment_date', 'payment_reference',
            'created_at'
        ]
        read_only_fields = [
            'gross_amount', 'platform_fee', 'net_amount',
            'is_paid_to_teacher', 'payment_date', 'payment_reference'
        ]


class AITeacherSerializer(serializers.ModelSerializer):
    """Serializer for AI teachers."""
    average_rating = serializers.FloatField(read_only=True)
    total_sessions = serializers.IntegerField(read_only=True)
    
    class Meta:
        model = AITeacher
        fields = [
            'id', 'name', 'ai_type', 'description', 'avatar_url',
            'specializations', 'levels_supported', 'languages',
            'session_duration_minutes', 'price_coins', 'model_version',
            'personality_traits', 'total_sessions', 'average_rating',
            'total_minutes_taught', 'is_active', 'is_featured',
            'created_at', 'updated_at'
        ]
        read_only_fields = [
            'total_sessions', 'average_rating', 'total_minutes_taught'
        ]


class AITeacherSessionSerializer(serializers.ModelSerializer):
    """Serializer for AI teacher sessions."""
    ai_teacher_name = serializers.CharField(source='ai_teacher.name', read_only=True)
    student_email = serializers.CharField(source='student.email', read_only=True)
    
    class Meta:
        model = AITeacherSession
        fields = [
            'id', 'ai_teacher', 'ai_teacher_name', 'student', 'student_email',
            'session_id', 'started_at', 'ended_at', 'duration_minutes',
            'session_topic', 'focus_areas', 'price_coins', 'is_paid',
            'student_rating', 'student_feedback', 'tokens_used',
            'cost_to_platform'
        ]
        read_only_fields = [
            'session_id', 'started_at', 'ended_at', 'duration_minutes',
            'tokens_used', 'cost_to_platform'
        ]


class BookingAvailabilitySerializer(serializers.Serializer):
    """Serializer for checking booking availability."""
    teacher_id = serializers.IntegerField()
    date = serializers.DateField()
    duration_minutes = serializers.IntegerField(default=60)
    
    def validate_teacher_id(self, value):
        try:
            Teacher.objects.get(id=value, is_approved=True, is_active=True)
        except Teacher.DoesNotExist:
            raise serializers.ValidationError("Teacher not found or not available")
        return value


class LessonRescheduleSerializer(serializers.Serializer):
    """Serializer for rescheduling lessons."""
    new_scheduled_time = serializers.DateTimeField()
    reason = serializers.CharField(max_length=500, required=False)
    
    def validate_new_scheduled_time(self, value):
        """Validate new scheduled time."""
        if value <= timezone.now():
            raise serializers.ValidationError("New time must be in the future")
        return value


class TeacherStatsSerializer(serializers.Serializer):
    """Serializer for teacher statistics."""
    total_earnings = serializers.DecimalField(max_digits=10, decimal_places=2)
    total_lessons = serializers.IntegerField()
    total_hours = serializers.FloatField()
    average_rating = serializers.FloatField()
    total_students = serializers.IntegerField()
    upcoming_lessons = serializers.IntegerField()
    pending_reviews = serializers.IntegerField()
    monthly_earnings = serializers.DecimalField(max_digits=10, decimal_places=2)
    completion_rate = serializers.FloatField()


class StudentTeacherStatsSerializer(serializers.Serializer):
    """Serializer for student's teacher-related statistics."""
    total_lessons = serializers.IntegerField()
    total_hours = serializers.IntegerField()
    total_spent = serializers.IntegerField()
    favorite_teachers = serializers.IntegerField()
    upcoming_lessons = serializers.IntegerField()
    completed_lessons = serializers.IntegerField()
    average_rating_given = serializers.FloatField()
    packages_active = serializers.IntegerField()
