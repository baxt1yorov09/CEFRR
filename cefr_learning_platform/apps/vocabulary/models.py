"""
Models for vocabulary app with spaced repetition system.
"""
from django.db import models
from django.contrib.auth import get_user_model
from django.utils import timezone
import uuid

User = get_user_model()


class VocabularyWord(models.Model):
    """Master vocabulary words database."""
    CEFR_LEVELS = [
        ('A1', 'A1 - Beginner'),
        ('A2', 'A2 - Elementary'),
        ('B1', 'B1 - Intermediate'),
        ('B2', 'B2 - Upper Intermediate'),
        ('C1', 'C1 - Advanced'),
        ('C2', 'C2 - Proficiency'),
    ]
    
    word = models.CharField(max_length=100, db_index=True)
    pronunciation = models.CharField(max_length=200, blank=True)
    definition = models.TextField()
    example_sentence = models.TextField()
    level = models.CharField(max_length=2, choices=CEFR_LEVELS, db_index=True)
    part_of_speech = models.CharField(max_length=20)
    synonyms = models.JSONField(default=list, blank=True)
    audio_url = models.URLField(blank=True)
    image_url = models.URLField(blank=True)
    topic_tags = models.JSONField(default=list, blank=True)
    
    class Meta:
        db_table = 'vocabulary_words'
        indexes = [models.Index(fields=['word']), models.Index(fields=['level'])]
    
    def __str__(self):
        return f"{self.word} ({self.level})"


class UserVocabulary(models.Model):
    """User's personal vocabulary with spaced repetition."""
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='vocabulary')
    word = models.ForeignKey(VocabularyWord, on_delete=models.CASCADE, related_name='user_words')
    
    # Spaced Repetition (SuperMemo SM-2)
    easiness_factor = models.FloatField(default=2.5)
    interval_days = models.IntegerField(default=1)
    repetitions = models.IntegerField(default=0)
    next_review = models.DateTimeField(default=timezone.now)
    
    # Progress
    mastery_level = models.IntegerField(default=0)
    times_seen = models.IntegerField(default=0)
    times_correct = models.IntegerField(default=0)
    
    source = models.CharField(max_length=50, default='manual')
    personal_notes = models.TextField(blank=True)
    is_favorite = models.BooleanField(default=False)
    
    added_at = models.DateTimeField(auto_now_add=True)
    last_reviewed_at = models.DateTimeField(null=True, blank=True)
    
    class Meta:
        db_table = 'user_vocabulary'
        unique_together = ['user', 'word']
        indexes = [models.Index(fields=['user', 'next_review'])]
    
    def calculate_next_review(self, quality):
        """SuperMemo SM-2 algorithm."""
        if quality < 3:
            self.repetitions = 0
            self.interval_days = 1
        else:
            if self.repetitions == 0:
                self.interval_days = 1
            elif self.repetitions == 1:
                self.interval_days = 6
            else:
                self.interval_days = int(self.interval_days * self.easiness_factor)
            self.repetitions += 1
        
        self.easiness_factor = max(1.3, self.easiness_factor + 
            (0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02)))
        self.next_review = timezone.now() + timezone.timedelta(days=self.interval_days)
        
        # Update mastery
        if self.times_seen > 0:
            self.mastery_level = int((self.times_correct / self.times_seen) * 100)
        
        self.save()


class VocabularySet(models.Model):
    """Curated vocabulary sets."""
    name = models.CharField(max_length=200)
    description = models.TextField()
    set_type = models.CharField(max_length=20, default='topic')
    target_level = models.CharField(max_length=2, choices=VocabularyWord.CEFR_LEVELS, blank=True)
    words = models.ManyToManyField(VocabularyWord, related_name='vocabulary_sets')
    is_premium = models.BooleanField(default=False)
    coin_price = models.IntegerField(default=0)
    is_published = models.BooleanField(default=False)
    
    created_at = models.DateTimeField(auto_now_add=True)
    
    class Meta:
        db_table = 'vocabulary_sets'
    
    def __str__(self):
        return self.name


class WordOfTheDay(models.Model):
    """Daily featured word."""
    date = models.DateField(unique=True)
    word = models.ForeignKey(VocabularyWord, on_delete=models.CASCADE)
    explanation = models.TextField()
    fun_fact = models.TextField(blank=True)
    
    class Meta:
        db_table = 'word_of_the_day'
    
    def __str__(self):
        return f"{self.date} - {self.word.word}"
