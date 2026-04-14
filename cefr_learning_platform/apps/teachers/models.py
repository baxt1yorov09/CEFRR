"""
Models for teachers platform with booking system.
"""
from django.db import models
from django.contrib.auth import get_user_model
from django.utils import timezone
from django.core.validators import MinValueValidator, MaxValueValidator
import uuid

User = get_user_model()


class Teacher(models.Model):
    """Teacher profile and information."""
    GENDER_CHOICES = [
        ('male', 'Male'),
        ('female', 'Female'),
        ('other', 'Other'),
        ('prefer_not_to_say', 'Prefer not to say'),
    ]
    
    user = models.OneToOneField(User, on_delete=models.CASCADE, related_name='teacher_profile')
    
    # Basic Information
    first_name = models.CharField(max_length=100)
    last_name = models.CharField(max_length=100)
    gender = models.CharField(max_length=20, choices=GENDER_CHOICES, blank=True)
    birth_date = models.DateField(null=True, blank=True)
    
    # Location
    country = models.CharField(max_length=100)
    city = models.CharField(max_length=100, blank=True)
    timezone = models.CharField(max_length=50, default='UTC')
    
    # Language Information
    is_native = models.BooleanField(default=False)
    native_language = models.CharField(max_length=50, default='English')
    other_languages = models.JSONField(default=list, blank=True)
    
    # Qualifications
    certifications = models.JSONField(default=list, blank=True)  # ["CELTA", "TESOL", "TEFL"]
    education = models.TextField(blank=True)
    experience_years = models.IntegerField(default=0)
    
    # Teaching Profile
    bio = models.TextField()
    teaching_style = models.TextField(blank=True)
    specializations = models.JSONField(default=list, blank=True)  # ["IELTS", "Business", "Grammar"]
    levels_taught = models.JSONField(default=list, blank=True)  # ["A1", "A2", "B1", "B2", "C1", "C2"]
    
    # Media
    profile_photo = models.ImageField(upload_to='teacher_photos/', null=True, blank=True)
    video_intro = models.FileField(upload_to='teacher_intros/', null=True, blank=True)
    
    # Pricing
    trial_price = models.DecimalField(max_digits=6, decimal_places=2, default=8.00)
    hourly_rate = models.DecimalField(max_digits=6, decimal_places=2, default=15.00)
    package_5_price = models.DecimalField(max_digits=6, decimal_places=2, null=True, blank=True)
    package_10_price = models.DecimalField(max_digits=6, decimal_places=2, null=True, blank=True)
    
    # Statistics
    total_students = models.IntegerField(default=0)
    total_lessons = models.IntegerField(default=0)
    total_hours_taught = models.FloatField(default=0.0)
    average_rating = models.FloatField(default=0.0)
    review_count = models.IntegerField(default=0)
    
    # Availability
    response_time_hours = models.IntegerField(default=24)
    flexible_schedule = models.BooleanField(default=True)
    
    # Status
    is_approved = models.BooleanField(default=False)
    is_active = models.BooleanField(default=True)
    is_featured = models.BooleanField(default=False)
    verification_status = models.CharField(
        max_length=20,
        choices=[
            ('pending', 'Pending'),
            ('verified', 'Verified'),
            ('rejected', 'Rejected'),
        ],
        default='pending'
    )
    
    # Timestamps
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    last_active_at = models.DateTimeField(null=True, blank=True)
    
    class Meta:
        db_table = 'teachers'
        verbose_name = 'Teacher'
        verbose_name_plural = 'Teachers'
        indexes = [
            models.Index(fields=['is_approved', 'is_active']),
            models.Index(fields=['is_native']),
            models.Index(fields=['country']),
            models.Index(fields=['average_rating']),
            models.Index(fields=['specializations']),
        ]
    
    def __str__(self):
        return f"{self.first_name} {self.last_name}"
    
    @property
    def full_name(self):
        return f"{self.first_name} {self.last_name}"
    
    @property
    def display_name(self):
        return f"{self.first_name} {self.last_name[0]}." if self.last_name else self.first_name
    
    def update_rating(self):
        """Update average rating based on reviews."""
        reviews = self.reviews.all()
        if reviews.exists():
            total_rating = sum(review.rating for review in reviews)
            self.average_rating = total_rating / reviews.count()
            self.review_count = reviews.count()
            self.save(update_fields=['average_rating', 'review_count'])


class TeacherAvailability(models.Model):
    """Teacher's weekly availability schedule."""
    DAYS_OF_WEEK = [
        (0, 'Monday'),
        (1, 'Tuesday'),
        (2, 'Wednesday'),
        (3, 'Thursday'),
        (4, 'Friday'),
        (5, 'Saturday'),
        (6, 'Sunday'),
    ]
    
    teacher = models.ForeignKey(Teacher, on_delete=models.CASCADE, related_name='availability')
    day_of_week = models.IntegerField(choices=DAYS_OF_WEEK)
    start_time = models.TimeField()
    end_time = models.TimeField()
    is_available = models.BooleanField(default=True)
    
    # Recurring exceptions
    recurring_exceptions = models.JSONField(default=list, blank=True)  # [{"date": "2024-01-15", "reason": "Holiday"}]
    
    class Meta:
        db_table = 'teacher_availability'
        verbose_name = 'Teacher Availability'
        verbose_name_plural = 'Teacher Availability'
        unique_together = ['teacher', 'day_of_week', 'start_time', 'end_time']
        indexes = [
            models.Index(fields=['teacher', 'day_of_week']),
        ]
        ordering = ['day_of_week', 'start_time']
    
    def __str__(self):
        return f"{self.teacher.full_name} - {self.get_day_of_week_display()} {self.start_time}-{self.end_time}"


class TeacherUnavailableDate(models.Model):
    """Specific dates when teacher is unavailable."""
    teacher = models.ForeignKey(Teacher, on_delete=models.CASCADE, related_name='unavailable_dates')
    date = models.DateField()
    reason = models.CharField(max_length=200, blank=True)
    is_full_day = models.BooleanField(default=True)
    start_time = models.TimeField(null=True, blank=True)
    end_time = models.TimeField(null=True, blank=True)
    
    class Meta:
        db_table = 'teacher_unavailable_dates'
        verbose_name = 'Teacher Unavailable Date'
        verbose_name_plural = 'Teacher Unavailable Dates'
        unique_together = ['teacher', 'date']
        indexes = [
            models.Index(fields=['teacher', 'date']),
        ]
    
    def __str__(self):
        return f"{self.teacher.full_name} - {self.date}"


class Lesson(models.Model):
    """Lesson booking and management."""
    LESSON_STATUS = [
        ('scheduled', 'Scheduled'),
        ('in_progress', 'In Progress'),
        ('completed', 'Completed'),
        ('cancelled', 'Cancelled'),
        ('no_show', 'No Show'),
        ('rescheduled', 'Rescheduled'),
    ]
    
    LESSON_TYPES = [
        ('trial', 'Trial Lesson'),
        ('regular', 'Regular Lesson'),
        ('package', 'Package Lesson'),
        ('group', 'Group Lesson'),
        ('assessment', 'Assessment'),
    ]
    
    # Basic Information
    student = models.ForeignKey(User, on_delete=models.CASCADE, related_name='lessons')
    teacher = models.ForeignKey(Teacher, on_delete=models.CASCADE, related_name='lessons')
    
    # Scheduling
    scheduled_time = models.DateTimeField()
    duration_minutes = models.IntegerField(default=60)
    status = models.CharField(max_length=20, choices=LESSON_STATUS, default='scheduled')
    lesson_type = models.CharField(max_length=20, choices=LESSON_TYPES, default='regular')
    
    # Content and Focus
    focus_areas = models.JSONField(default=list, blank=True)  # ["Grammar", "Speaking", "IELTS"]
    student_notes = models.TextField(blank=True)
    teacher_notes = models.TextField(blank=True)
    lesson_materials = models.JSONField(default=list, blank=True)  # URLs to materials
    
    # Video Call
    meeting_link = models.URLField(blank=True)
    meeting_id = models.CharField(max_length=100, blank=True)
    recording_url = models.URLField(blank=True)
    
    # Payment
    price_coins = models.IntegerField()
    is_paid = models.BooleanField(default=False)
    payment_id = models.CharField(max_length=100, blank=True)
    
    # Attendance
    student_joined_at = models.DateTimeField(null=True, blank=True)
    teacher_joined_at = models.DateTimeField(null=True, blank=True)
    lesson_ended_at = models.DateTimeField(null=True, blank=True)
    actual_duration_minutes = models.IntegerField(null=True, blank=True)
    
    # Feedback and Rating
    student_rating = models.IntegerField(
        null=True, blank=True,
        validators=[MinValueValidator(1), MaxValueValidator(5)]
    )
    student_review = models.TextField(blank=True)
    teacher_feedback = models.TextField(blank=True)
    
    # Rescheduling
    rescheduled_from = models.ForeignKey('self', on_delete=models.SET_NULL, null=True, blank=True)
    reschedule_count = models.IntegerField(default=0)
    
    # Timestamps
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        db_table = 'teacher_lessons'
        verbose_name = 'Lesson'
        verbose_name_plural = 'Lessons'
        indexes = [
            models.Index(fields=['student', 'scheduled_time']),
            models.Index(fields=['teacher', 'scheduled_time']),
            models.Index(fields=['status']),
            models.Index(fields=['lesson_type']),
        ]
        ordering = ['-scheduled_time']
    
    def __str__(self):
        return f"{self.student.email} - {self.teacher.full_name} - {self.scheduled_time}"
    
    @property
    def is_upcoming(self):
        return self.status == 'scheduled' and self.scheduled_time > timezone.now()
    
    @property
    def can_be_cancelled(self):
        """Check if lesson can be cancelled (24 hours before)."""
        if self.status not in ['scheduled']:
            return False
        time_diff = self.scheduled_time - timezone.now()
        return time_diff.total_seconds() > 24 * 3600  # 24 hours


class LessonPackage(models.Model):
    """Lesson packages for students."""
    PACKAGE_TYPES = [
        ('regular', 'Regular Package'),
        ('premium', 'Premium Package'),
        ('intensive', 'Intensive Package'),
    ]
    
    student = models.ForeignKey(User, on_delete=models.CASCADE, related_name='lesson_packages')
    teacher = models.ForeignKey(Teacher, on_delete=models.CASCADE, related_name='lesson_packages')
    
    # Package Details
    package_type = models.CharField(max_length=20, choices=PACKAGE_TYPES)
    total_lessons = models.IntegerField()
    lessons_remaining = models.IntegerField()
    price_coins = models.IntegerField()
    
    # Validity
    purchase_date = models.DateTimeField(auto_now_add=True)
    expiry_date = models.DateTimeField()
    is_active = models.BooleanField(default=True)
    
    # Usage tracking
    lessons_used = models.IntegerField(default=0)
    last_lesson_date = models.DateTimeField(null=True, blank=True)
    
    class Meta:
        db_table = 'lesson_packages'
        verbose_name = 'Lesson Package'
        verbose_name_plural = 'Lesson Packages'
        indexes = [
            models.Index(fields=['student', 'is_active']),
            models.Index(fields=['teacher']),
        ]
    
    def __str__(self):
        return f"{self.student.email} - {self.teacher.full_name} ({self.lessons_remaining}/{self.total_lessons})"
    
    def use_lesson(self):
        """Use one lesson from the package."""
        if self.lessons_remaining > 0:
            self.lessons_remaining -= 1
            self.lessons_used += 1
            self.last_lesson_date = timezone.now()
            
            if self.lessons_remaining == 0:
                self.is_active = False
            
            self.save()
            return True
        return False


class TeacherReview(models.Model):
    """Student reviews for teachers."""
    teacher = models.ForeignKey(Teacher, on_delete=models.CASCADE, related_name='reviews')
    student = models.ForeignKey(User, on_delete=models.CASCADE, related_name='teacher_reviews')
    lesson = models.ForeignKey(Lesson, on_delete=models.CASCADE, related_name='review')
    
    # Rating
    rating = models.IntegerField(
        validators=[MinValueValidator(1), MaxValueValidator(5)]
    )
    
    # Review Content
    comment = models.TextField()
    would_recommend = models.BooleanField(default=True)
    
    # Specific Ratings
    teaching_quality = models.IntegerField(
        null=True, blank=True,
        validators=[MinValueValidator(1), MaxValueValidator(5)]
    )
    communication = models.IntegerField(
        null=True, blank=True,
        validators=[MinValueValidator(1), MaxValueValidator(5)]
    )
    punctuality = models.IntegerField(
        null=True, blank=True,
        validators=[MinValueValidator(1), MaxValueValidator(5)]
    )
    
    # Status
    is_public = models.BooleanField(default=True)
    is_verified = models.BooleanField(default=False)  # Verified by admin
    
    # Timestamps
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        db_table = 'teacher_reviews'
        verbose_name = 'Teacher Review'
        verbose_name_plural = 'Teacher Reviews'
        unique_together = ['teacher', 'student', 'lesson']
        indexes = [
            models.Index(fields=['teacher', 'is_public']),
            models.Index(fields=['rating']),
            models.Index(fields=['created_at']),
        ]
        ordering = ['-created_at']
    
    def __str__(self):
        return f"{self.student.email} - {self.teacher.full_name} - {self.rating} stars"


class TeacherEarning(models.Model):
    """Teacher earnings tracking."""
    teacher = models.ForeignKey(Teacher, on_delete=models.CASCADE, related_name='earnings')
    lesson = models.OneToOneField(Lesson, on_delete=models.CASCADE, related_name='earning')
    
    # Financial Details
    gross_amount = models.DecimalField(max_digits=10, decimal_places=2)
    platform_fee = models.DecimalField(max_digits=10, decimal_places=2)
    net_amount = models.DecimalField(max_digits=10, decimal_places=2)
    
    # Status
    is_paid_to_teacher = models.BooleanField(default=False)
    payment_date = models.DateTimeField(null=True, blank=True)
    payment_reference = models.CharField(max_length=100, blank=True)
    
    # Timestamps
    created_at = models.DateTimeField(auto_now_add=True)
    
    class Meta:
        db_table = 'teacher_earnings'
        verbose_name = 'Teacher Earning'
        verbose_name_plural = 'Teacher Earnings'
        indexes = [
            models.Index(fields=['teacher', 'is_paid_to_teacher']),
            models.Index(fields=['created_at']),
        ]
        ordering = ['-created_at']
    
    def __str__(self):
        return f"{self.teacher.full_name} - ${self.net_amount}"


class AITeacher(models.Model):
    """AI Teacher profiles for 24/7 availability."""
    AI_TYPES = [
        ('grammar', 'Grammar Master'),
        ('pronunciation', 'Pronunciation Coach'),
        ('writing', 'Writing Tutor'),
        ('business', 'Business English'),
        ('conversation', 'Conversation Partner'),
        ('ielts', 'IELTS Examiner'),
        ('vocabulary', 'Vocabulary Builder'),
    ]
    
    name = models.CharField(max_length=100)
    ai_type = models.CharField(max_length=20, choices=AI_TYPES)
    description = models.TextField()
    avatar_url = models.URLField(blank=True)
    
    # Capabilities
    specializations = models.JSONField(default=list, blank=True)
    levels_supported = models.JSONField(default=list, blank=True)
    languages = models.JSONField(default=list, blank=True)
    
    # Session Details
    session_duration_minutes = models.IntegerField(default=30)
    price_coins = models.IntegerField(default=20)
    
    # AI Configuration
    model_version = models.CharField(max_length=20, default='gpt-4')
    system_prompt = models.TextField()
    personality_traits = models.JSONField(default=list, blank=True)
    
    # Statistics
    total_sessions = models.IntegerField(default=0)
    average_rating = models.FloatField(default=0.0)
    total_minutes_taught = models.IntegerField(default=0)
    
    # Status
    is_active = models.BooleanField(default=True)
    is_featured = models.BooleanField(default=False)
    
    # Timestamps
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        db_table = 'ai_teachers'
        verbose_name = 'AI Teacher'
        verbose_name_plural = 'AI Teachers'
        indexes = [
            models.Index(fields=['ai_type']),
            models.Index(fields=['is_active']),
            models.Index(fields=['is_featured']),
        ]
    
    def __str__(self):
        return f"{self.name} ({self.get_ai_type_display()})"


class AITeacherSession(models.Model):
    """AI Teacher session tracking."""
    ai_teacher = models.ForeignKey(AITeacher, on_delete=models.CASCADE, related_name='sessions')
    student = models.ForeignKey(User, on_delete=models.CASCADE, related_name='ai_sessions')
    
    # Session Details
    session_id = models.UUIDField(default=uuid.uuid4, unique=True)
    started_at = models.DateTimeField(auto_now_add=True)
    ended_at = models.DateTimeField(null=True, blank=True)
    duration_minutes = models.IntegerField(null=True, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
    # Content
    session_topic = models.CharField(max_length=200, blank=True)
    focus_areas = models.JSONField(default=list, blank=True)
    conversation_log = models.JSONField(default=list, blank=True)
    
    # Payment
    price_coins = models.IntegerField()
    is_paid = models.BooleanField(default=False)
    
    # Feedback
    student_rating = models.IntegerField(
        null=True, blank=True,
        validators=[MinValueValidator(1), MaxValueValidator(5)]
    )
    student_feedback = models.TextField(blank=True)
    
    # AI Analytics
    tokens_used = models.IntegerField(default=0)
    cost_to_platform = models.DecimalField(max_digits=8, decimal_places=4, default=0)
    
    class Meta:
        db_table = 'ai_teacher_sessions'
        verbose_name = 'AI Teacher Session'
        verbose_name_plural = 'AI Teacher Sessions'
        indexes = [
            models.Index(fields=['student', 'started_at']),
            models.Index(fields=['ai_teacher']),
            models.Index(fields=['created_at']),
        ]
        ordering = ['-started_at']
    
    def __str__(self):
        return f"{self.student.email} - {self.ai_teacher.name} - {self.started_at}"
