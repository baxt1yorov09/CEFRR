"""
Views for teachers platform app.
"""
from rest_framework import generics, status, permissions
from rest_framework.decorators import api_view, permission_classes, authentication_classes
from rest_framework.response import Response
from django.utils import timezone
from django.db.models import Q, Count, Avg, Sum, F
from django.shortcuts import get_object_or_404
from drf_spectacular.utils import extend_schema

from .models import (
    Teacher, TeacherAvailability, TeacherUnavailableDate, Lesson,
    LessonPackage, TeacherReview, TeacherEarning, AITeacher, AITeacherSession
)
from .serializers import (
    TeacherSerializer, TeacherDetailSerializer, TeacherAvailabilitySerializer,
    TeacherUnavailableDateSerializer, LessonSerializer, LessonCreateSerializer,
    LessonPackageSerializer, TeacherReviewSerializer, TeacherEarningSerializer,
    AITeacherSerializer, AITeacherSessionSerializer, BookingAvailabilitySerializer,
    LessonRescheduleSerializer, TeacherStatsSerializer, StudentTeacherStatsSerializer
)


class TeacherListView(generics.ListAPIView):
    """List available teachers."""
    serializer_class = TeacherSerializer
    permission_classes = [permissions.AllowAny]
    authentication_classes = []
    
    def get_queryset(self):
        queryset = Teacher.objects.filter(is_approved=True, is_active=True)
        
        # Filter by native status
        is_native = self.request.query_params.get('native')
        if is_native == 'true':
            queryset = queryset.filter(is_native=True)
        
        # Filter by country
        country = self.request.query_params.get('country')
        if country:
            queryset = queryset.filter(country__icontains=country)
        
        # Filter by specializations
        specializations = self.request.query_params.get('specializations')
        if specializations:
            spec_list = specializations.split(',')
            queryset = queryset.filter(specializations__overlap=spec_list)
        
        # Filter by price range
        min_price = self.request.query_params.get('min_price')
        max_price = self.request.query_params.get('max_price')
        if min_price:
            queryset = queryset.filter(hourly_rate__gte=min_price)
        if max_price:
            queryset = queryset.filter(hourly_rate__lte=max_price)
        
        # Filter by rating
        min_rating = self.request.query_params.get('min_rating')
        if min_rating:
            queryset = queryset.filter(average_rating__gte=min_rating)
        
        # Search
        search = self.request.query_params.get('search')
        if search:
            queryset = queryset.filter(
                Q(first_name__icontains=search) |
                Q(last_name__icontains=search) |
                Q(bio__icontains=search) |
                Q(specializations__icontains=search)
            )
        
        # Sort
        sort_by = self.request.query_params.get('sort', 'average_rating')
        if sort_by in ['average_rating', 'hourly_rate', 'experience_years', 'total_lessons']:
            queryset = queryset.order_by(f'-{sort_by}')
        elif sort_by == 'price_low':
            queryset = queryset.order_by('hourly_rate')
        elif sort_by == 'price_high':
            queryset = queryset.order_by('-hourly_rate')
        
        return queryset


class TeacherDetailView(generics.RetrieveAPIView):
    """Get detailed teacher profile."""
    serializer_class = TeacherDetailSerializer
    permission_classes = [permissions.AllowAny]
    authentication_classes = []
    
    def get_queryset(self):
        return Teacher.objects.filter(is_approved=True, is_active=True)


class TeacherAvailabilityView(generics.ListAPIView):
    """Get teacher's availability."""
    serializer_class = TeacherAvailabilitySerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def get_queryset(self):
        teacher_id = self.kwargs['teacher_id']
        return TeacherAvailability.objects.filter(
            teacher_id=teacher_id,
            is_available=True
        ).order_by('day_of_week', 'start_time')


class CheckAvailabilityView(generics.GenericAPIView):
    """Check availability for booking."""
    serializer_class = BookingAvailabilitySerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def post(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        
        teacher_id = serializer.validated_data['teacher_id']
        date = serializer.validated_data['date']
        duration = serializer.validated_data['duration_minutes']
        
        try:
            teacher = Teacher.objects.get(id=teacher_id)
        except Teacher.DoesNotExist:
            return Response(
                {'error': 'Teacher not found'},
                status=status.HTTP_404_NOT_FOUND
            )
        
        # Check if date is in the past
        if date < timezone.now().date():
            return Response(
                {'error': 'Cannot book lessons in the past'},
                status=status.HTTP_400_BAD_REQUEST
            )
        
        # Check if teacher is unavailable on this date
        if TeacherUnavailableDate.objects.filter(teacher=teacher, date=date).exists():
            return Response({
                'available': False,
                'reason': 'Teacher is unavailable on this date'
            })
        
        # Get day of week
        day_of_week = date.weekday()
        
        # Get available time slots for this day
        available_slots = TeacherAvailability.objects.filter(
            teacher=teacher,
            day_of_week=day_of_week,
            is_available=True
        ).order_by('start_time')
        
        # Check for existing lessons on this date
        existing_lessons = Lesson.objects.filter(
            teacher=teacher,
            scheduled_time__date=date,
            status__in=['scheduled', 'in_progress']
        )
        
        # Calculate available time slots
        available_times = []
        for slot in available_slots:
            slot_start = timezone.datetime.combine(date, slot.start_time)
            slot_end = timezone.datetime.combine(date, slot.end_time)
            
            # Check if this slot can accommodate the requested duration
            slot_duration = (slot_end - slot_start).total_seconds() / 60
            if slot_duration < duration:
                continue
            
            # Check for conflicts with existing lessons
            conflicts = []
            for lesson in existing_lessons:
                lesson_start = lesson.scheduled_time
                lesson_end = lesson_start + timezone.timedelta(minutes=lesson.duration_minutes)
                
                # Check for overlap
                if (slot_start < lesson_end and slot_end > lesson_start):
                    conflicts.append((lesson_start, lesson_end))
            
            # Generate available time slots
            current_time = slot_start
            while current_time + timezone.timedelta(minutes=duration) <= slot_end:
                # Check if this time conflicts with any existing lesson
                conflict = False
                for conflict_start, conflict_end in conflicts:
                    if (current_time < conflict_end and 
                        current_time + timezone.timedelta(minutes=duration) > conflict_start):
                        conflict = True
                        break
                
                if not conflict:
                    available_times.append(current_time.time())
                
                # Move to next 30-minute slot
                current_time += timezone.timedelta(minutes=30)
        
        return Response({
            'available': len(available_times) > 0,
            'available_times': available_times,
            'teacher_timezone': teacher.timezone
        })


class LessonListView(generics.ListAPIView):
    """List user's lessons."""
    serializer_class = LessonSerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def get_queryset(self):
        queryset = Lesson.objects.filter(student=self.request.user)
        
        # Filter by status
        status_filter = self.request.query_params.get('status')
        if status_filter:
            queryset = queryset.filter(status=status_filter)
        
        # Filter by teacher
        teacher_id = self.request.query_params.get('teacher')
        if teacher_id:
            queryset = queryset.filter(teacher_id=teacher_id)
        
        return queryset.order_by('-scheduled_time')


class LessonCreateView(generics.CreateAPIView):
    """Create a new lesson booking."""
    serializer_class = LessonCreateSerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def perform_create(self, serializer):
        # Set the student to current user
        serializer.save(student=self.request.user)
        
        # Create teacher earning record
        lesson = serializer.instance
        teacher = lesson.teacher
        
        # Calculate pricing based on lesson type
        if lesson.lesson_type == 'trial':
            price = teacher.trial_price
        else:
            price = teacher.hourly_rate
        
        # Update lesson price
        lesson.price_coins = int(float(price) * 10)  # Convert to coins
        lesson.save()
        
        # Create earning record
        platform_fee_percentage = 0.20  # 20% platform fee
        gross_amount = float(price)
        platform_fee = gross_amount * platform_fee_percentage
        net_amount = gross_amount - platform_fee
        
        TeacherEarning.objects.create(
            teacher=teacher,
            lesson=lesson,
            gross_amount=gross_amount,
            platform_fee=platform_fee,
            net_amount=net_amount
        )


class LessonDetailView(generics.RetrieveUpdateAPIView):
    """Get or update lesson details."""
    serializer_class = LessonSerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def get_queryset(self):
        return Lesson.objects.filter(student=self.request.user)
    
    def update(self, request, *args, **kwargs):
        lesson = self.get_object()
        
        # Only allow updating certain fields
        allowed_fields = ['student_notes', 'focus_areas']
        for field in allowed_fields:
            if field in request.data:
                setattr(lesson, field, request.data[field])
        
        lesson.save()
        serializer = self.get_serializer(lesson)
        return Response(serializer.data)


class LessonCancelView(generics.GenericAPIView):
    """Cancel a lesson."""
    permission_classes = [permissions.IsAuthenticated]
    
    def post(self, request, lesson_id):
        try:
            lesson = Lesson.objects.get(id=lesson_id, student=request.user)
        except Lesson.DoesNotExist:
            return Response(
                {'error': 'Lesson not found'},
                status=status.HTTP_404_NOT_FOUND
            )
        
        if not lesson.can_be_cancelled:
            return Response(
                {'error': 'Lesson cannot be cancelled (less than 24 hours before)'},
                status=status.HTTP_400_BAD_REQUEST
            )
        
        lesson.status = 'cancelled'
        lesson.save()
        
        return Response({
            'message': 'Lesson cancelled successfully',
            'refund_coins': lesson.price_coins
        })


class LessonRescheduleView(generics.GenericAPIView):
    """Reschedule a lesson."""
    serializer_class = LessonRescheduleSerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def post(self, request, lesson_id):
        try:
            lesson = Lesson.objects.get(id=lesson_id, student=request.user)
        except Lesson.DoesNotExist:
            return Response(
                {'error': 'Lesson not found'},
                status=status.HTTP_404_NOT_FOUND
            )
        
        if not lesson.can_be_cancelled:
            return Response(
                {'error': 'Lesson cannot be rescheduled (less than 24 hours before)'},
                status=status.HTTP_400_BAD_REQUEST
            )
        
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        
        new_time = serializer.validated_data['new_scheduled_time']
        reason = serializer.validated_data.get('reason', '')
        
        # Check availability for new time
        # This would involve similar logic as CheckAvailabilityView
        # For now, just update the lesson
        
        # Create rescheduled lesson
        new_lesson = Lesson.objects.create(
            student=lesson.student,
            teacher=lesson.teacher,
            scheduled_time=new_time,
            duration_minutes=lesson.duration_minutes,
            lesson_type=lesson.lesson_type,
            focus_areas=lesson.focus_areas,
            student_notes=f"Rescheduled from {lesson.scheduled_time}. {reason}",
            price_coins=lesson.price_coins,
            rescheduled_from=lesson
        )
        
        # Update original lesson
        lesson.status = 'rescheduled'
        lesson.save()
        
        return Response({
            'message': 'Lesson rescheduled successfully',
            'new_lesson': LessonSerializer(new_lesson).data
        })


class LessonStartView(generics.GenericAPIView):
    """Start a lesson (generate meeting link)."""
    permission_classes = [permissions.IsAuthenticated]
    
    def post(self, request, lesson_id):
        try:
            lesson = Lesson.objects.get(id=lesson_id, student=request.user)
        except Lesson.DoesNotExist:
            return Response(
                {'error': 'Lesson not found'},
                status=status.HTTP_404_NOT_FOUND
            )
        
        if lesson.status != 'scheduled':
            return Response(
                {'error': 'Lesson cannot be started'},
                status=status.HTTP_400_BAD_REQUEST
            )
        
        # Check if it's time to start (5 minutes before scheduled time)
        if timezone.now() < lesson.scheduled_time - timezone.timedelta(minutes=5):
            return Response(
                {'error': 'Too early to start the lesson'},
                status=status.HTTP_400_BAD_REQUEST
            )
        
        # Generate meeting link (this would integrate with video service)
        meeting_link = f"https://meet.jit.si/lesson-{lesson.id}-{lesson.teacher.id}"
        meeting_id = f"lesson-{lesson.id}"
        
        # Update lesson
        lesson.meeting_link = meeting_link
        lesson.meeting_id = meeting_id
        lesson.status = 'in_progress'
        lesson.student_joined_at = timezone.now()
        lesson.save()
        
        return Response({
            'message': 'Lesson started successfully',
            'meeting_link': meeting_link,
            'meeting_id': meeting_id
        })


class LessonCompleteView(generics.GenericAPIView):
    """Complete a lesson and provide feedback."""
    permission_classes = [permissions.IsAuthenticated]
    
    def post(self, request, lesson_id):
        try:
            lesson = Lesson.objects.get(id=lesson_id, student=request.user)
        except Lesson.DoesNotExist:
            return Response(
                {'error': 'Lesson not found'},
                status=status.HTTP_404_NOT_FOUND
            )
        
        if lesson.status != 'in_progress':
            return Response(
                {'error': 'Lesson is not in progress'},
                status=status.HTTP_400_BAD_REQUEST
            )
        
        # Update lesson
        lesson.status = 'completed'
        lesson.lesson_ended_at = timezone.now()
        
        # Calculate actual duration
        if lesson.student_joined_at:
            duration = (lesson.lesson_ended_at - lesson.student_joined_at).total_seconds() / 60
            lesson.actual_duration_minutes = int(duration)
        
        # Save rating and review if provided
        rating = request.data.get('rating')
        review = request.data.get('review')
        if rating:
            lesson.student_rating = rating
            lesson.student_review = review
            
            # Create teacher review
            TeacherReview.objects.create(
                teacher=lesson.teacher,
                student=request.user,
                lesson=lesson,
                rating=rating,
                comment=review or ''
            )
            
            # Update teacher's average rating
            lesson.teacher.update_rating()
        
        lesson.save()
        
        return Response({
            'message': 'Lesson completed successfully',
            'lesson': LessonSerializer(lesson).data
        })


class LessonPackageListView(generics.ListAPIView):
    """List user's lesson packages."""
    serializer_class = LessonPackageSerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def get_queryset(self):
        return LessonPackage.objects.filter(
            student=self.request.user,
            is_active=True
        ).order_by('-purchase_date')


class TeacherReviewCreateView(generics.CreateAPIView):
    """Create a teacher review."""
    serializer_class = TeacherReviewSerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def perform_create(self, serializer):
        serializer.save(student=self.request.user)
        
        # Update teacher's average rating
        teacher = serializer.instance.teacher
        teacher.update_rating()


class AITeacherListView(generics.ListAPIView):
    """List available AI teachers."""
    serializer_class = AITeacherSerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def get_queryset(self):
        queryset = AITeacher.objects.filter(is_active=True)
        
        # Filter by type
        ai_type = self.request.query_params.get('type')
        if ai_type:
            queryset = queryset.filter(ai_type=ai_type)
        
        return queryset.order_by('-is_featured', '-average_rating')


class AITeacherSessionStartView(generics.GenericAPIView):
    """Start a session with an AI teacher."""
    permission_classes = [permissions.IsAuthenticated]
    
    def post(self, request, ai_teacher_id):
        try:
            ai_teacher = AITeacher.objects.get(id=ai_teacher_id, is_active=True)
        except AITeacher.DoesNotExist:
            return Response(
                {'error': 'AI teacher not found'},
                status=status.HTTP_404_NOT_FOUND
            )
        
        # Check if user has enough coins
        if request.user.coins < ai_teacher.price_coins:
            return Response(
                {'error': 'Insufficient coins'},
                status=status.HTTP_400_BAD_REQUEST
            )
        
        # Create AI session
        session = AITeacherSession.objects.create(
            ai_teacher=ai_teacher,
            student=request.user,
            price_coins=ai_teacher.price_coins,
            session_topic=request.data.get('topic', ''),
            focus_areas=request.data.get('focus_areas', [])
        )
        
        # Deduct coins
        request.user.coins -= ai_teacher.price_coins
        request.user.save(update_fields=['coins'])
        
        # Mark session as paid
        session.is_paid = True
        session.save()
        
        return Response({
            'message': 'AI session started successfully',
            'session': AITeacherSessionSerializer(session).data
        })


class TeacherStatsView(generics.GenericAPIView):
    """Get teacher statistics."""
    permission_classes = [permissions.IsAuthenticated]
    
    def get(self, request):
        # Check if user is a teacher
        try:
            teacher = request.user.teacher_profile
        except Teacher.DoesNotExist:
            return Response(
                {'error': 'User is not a teacher'},
                status=status.HTTP_403_FORBIDDEN
            )
        
        # Calculate statistics
        earnings = TeacherEarning.objects.filter(teacher=teacher)
        total_earnings = earnings.aggregate(total=Sum('net_amount'))['total'] or 0
        
        lessons = Lesson.objects.filter(teacher=teacher)
        total_lessons = lessons.count()
        completed_lessons = lessons.filter(status='completed').count()
        
        total_hours = lessons.filter(status='completed').aggregate(
            total=Sum('actual_duration_minutes')
        )['total'] or 0
        total_hours = total_hours / 60  # Convert to hours
        
        # Monthly earnings
        this_month = timezone.now().replace(day=1)
        monthly_earnings = earnings.filter(
            created_at__gte=this_month
        ).aggregate(total=Sum('net_amount'))['total'] or 0
        
        # Completion rate
        completion_rate = (completed_lessons / total_lessons * 100) if total_lessons > 0 else 0
        
        data = {
            'total_earnings': total_earnings,
            'total_lessons': total_lessons,
            'total_hours': total_hours,
            'average_rating': teacher.average_rating,
            'total_students': teacher.total_students,
            'upcoming_lessons': lessons.filter(status='scheduled').count(),
            'pending_reviews': lessons.filter(status='completed', student_review='').count(),
            'monthly_earnings': monthly_earnings,
            'completion_rate': completion_rate
        }
        
        serializer = TeacherStatsSerializer(data)
        return Response(serializer.data)


class StudentTeacherStatsView(generics.GenericAPIView):
    """Get student's teacher-related statistics."""
    permission_classes = [permissions.IsAuthenticated]
    
    def get(self, request):
        user = request.user
        
        # Calculate statistics
        lessons = Lesson.objects.filter(student=user)
        total_lessons = lessons.count()
        completed_lessons = lessons.filter(status='completed').count()
        
        total_hours = lessons.filter(status='completed').aggregate(
            total=Sum('actual_duration_minutes')
        )['total'] or 0
        
        total_spent = lessons.aggregate(total=Sum('price_coins'))['total'] or 0
        
        # Favorite teachers (teachers with 3+ lessons)
        favorite_teachers = lessons.values('teacher').annotate(
            count=Count('id')
        ).filter(count__gte=3).count()
        
        # Average rating given
        reviews = TeacherReview.objects.filter(student=user)
        avg_rating = reviews.aggregate(avg=Avg('rating'))['avg'] or 0
        
        # Active packages
        active_packages = LessonPackage.objects.filter(
            student=user,
            is_active=True
        ).count()
        
        data = {
            'total_lessons': total_lessons,
            'total_hours': int(total_hours),
            'total_spent': total_spent,
            'favorite_teachers': favorite_teachers,
            'upcoming_lessons': lessons.filter(status='scheduled').count(),
            'completed_lessons': completed_lessons,
            'average_rating_given': round(avg_rating, 1),
            'packages_active': active_packages
        }
        
        serializer = StudentTeacherStatsSerializer(data)
        return Response(serializer.data)
