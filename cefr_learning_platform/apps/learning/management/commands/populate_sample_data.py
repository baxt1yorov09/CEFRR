from django.core.management.base import BaseCommand
from django.db import transaction
from django.utils.text import slugify
import json
import os
import sys

# Add the data directory to Python path
sys.path.append(os.path.join(os.path.dirname(__file__), '../../../data'))

try:
    from vocabulary_sample_data import VOCABULARY_DATA, VOCABULARY_SETS
    from reading_sample_data import READING_ARTICLES, READING_CHALLENGES
    from lessons_sample_data import LESSONS, LESSON_CATEGORIES
    from media_sample_data import MOVIES_DATA, BOOKS_DATA, MEDIA_LEARNING_PATHS
    from tests_sample_data import TESTS_DATA, TEST_CATEGORIES, FULL_ASSESSMENTS, PLACEMENT_TEST
    from speaking_listening_sample_data import SPEAKING_EXERCISES, LISTENING_EXERCISES
except ImportError as e:
    print(f"Warning: Could not import sample data: {e}")
    VOCABULARY_DATA = {}
    VOCABULARY_SETS = []
    READING_ARTICLES = {}
    READING_CHALLENGES = []
    LESSONS = {}
    LESSON_CATEGORIES = []
    MOVIES_DATA = {}
    BOOKS_DATA = {}
    TESTS_DATA = {}
    TEST_CATEGORIES = []
    SPEAKING_EXERCISES = {}
    LISTENING_EXERCISES = []

# Import models
from apps.vocabulary.models import VocabularyWord, VocabularySet, WordOfTheDay
from apps.reading.models import Article, ComprehensionQuestion, VocabularyHighlight, ReadingChallenge
from apps.learning.models import Lesson, LessonCategory, UserStats
from apps.movies.models import Movie, Book
from apps.tests.models import Test, TestQuestion, TestCategory
from apps.speaking.models import SpeakingExercise
from apps.listening.models import ListeningExercise
from apps.accounts.models import User


class Command(BaseCommand):
    help = 'Populate the database with sample CEFR learning data'

    def add_arguments(self, parser):
        parser.add_argument(
            '--clear',
            action='store_true',
            help='Clear existing data before populating',
        )
        parser.add_argument(
            '--type',
            type=str,
            choices=['vocabulary', 'reading', 'lessons', 'media', 'tests', 'speaking', 'listening', 'all'],
            default='all',
            help='Specify which type of data to populate',
        )

    def handle(self, *args, **options):
        self.stdout.write(self.style.SUCCESS('Starting sample data population...'))
        
        if options['clear']:
            self.clear_data()
        
        data_type = options['type']
        
        try:
            with transaction.atomic():
                if data_type in ['vocabulary', 'all']:
                    self.populate_vocabulary()
                
                if data_type in ['reading', 'all']:
                    self.populate_reading()
                
                if data_type in ['lessons', 'all']:
                    self.populate_lessons()
                
                if data_type in ['media', 'all']:
                    self.populate_media()
                
                if data_type in ['tests', 'all']:
                    self.populate_tests()
                
                if data_type in ['speaking', 'all']:
                    self.populate_speaking()
                
                if data_type in ['listening', 'all']:
                    self.populate_listening()
                
                self.stdout.write(self.style.SUCCESS('Sample data population completed successfully!'))
        
        except Exception as e:
            self.stdout.write(self.style.ERROR(f'Error populating data: {str(e)}'))
            raise

    def clear_data(self):
        """Clear existing sample data"""
        self.stdout.write('Clearing existing data...')
        
        models_to_clear = [
            VocabularyWord, VocabularySet, WordOfTheDay,
            Article, ComprehensionQuestion, VocabularyHighlight, ReadingChallenge,
            Lesson, LessonCategory,
            Movie, Book,
            Test, TestQuestion, TestCategory,
            SpeakingExercise, ListeningExercise
        ]
        
        for model in models_to_clear:
            model.objects.all().delete()
            self.stdout.write(f'Cleared {model.__name__} data')

    def populate_vocabulary(self):
        """Populate vocabulary words and sets"""
        self.stdout.write('Populating vocabulary data...')
        
        # Create vocabulary words
        for level, words in VOCABULARY_DATA.items():
            for word_data in words:
                vocab_word, created = VocabularyWord.objects.get_or_create(
                    word=word_data['word'],
                    defaults={
                        'pronunciation': word_data.get('pronunciation', ''),
                        'definition': word_data['definition'],
                        'example_sentence': word_data['example_sentence'],
                        'level': level,
                        'part_of_speech': word_data['part_of_speech'],
                        'synonyms': word_data.get('synonyms', []),
                        'audio_url': word_data.get('audio_url', ''),
                        'image_url': word_data.get('image_url', ''),
                        'topic_tags': word_data.get('topic_tags', [])
                    }
                )
                if created:
                    self.stdout.write(f'Created vocabulary word: {word_data["word"]} ({level})')
        
        # Create vocabulary sets
        for set_data in VOCABULARY_SETS:
            vocab_set, created = VocabularySet.objects.get_or_create(
                name=set_data['name'],
                defaults={
                    'description': set_data['description'],
                    'set_type': set_data['set_type'],
                    'target_level': set_data['target_level'],
                    'is_premium': set_data['is_premium'],
                    'coin_price': set_data['coin_price'],
                    'is_published': True
                }
            )
            
            if created:
                # Add words to the set
                words_to_add = VocabularyWord.objects.filter(
                    word__in=set_data['words']
                )
                vocab_set.words.add(*words_to_add)
                self.stdout.write(f'Created vocabulary set: {set_data["name"]}')

    def populate_reading(self):
        """Populate reading articles and challenges"""
        self.stdout.write('Populating reading data...')
        
        # Create articles
        for level, articles in READING_ARTICLES.items():
            for article_data in articles:
                article, created = Article.objects.get_or_create(
                    title=article_data['title'],
                    defaults={
                        'subtitle': article_data.get('subtitle', ''),
                        'content': article_data['content'],
                        'summary': article_data.get('summary', ''),
                        'level': level,
                        'article_type': article_data['article_type'],
                        'author': article_data.get('author', ''),
                        'topics': article_data.get('topics', []),
                        'tags': article_data.get('tags', []),
                        'cover_image': article_data.get('cover_image', ''),
                        'audio_url': article_data.get('audio_url', ''),
                        'video_url': article_data.get('video_url', ''),
                        'vocabulary_highlights': article_data.get('vocabulary_highlights', []),
                        'comprehension_questions': article_data.get('comprehension_questions', []),
                        'is_published': True,
                        'is_featured': False,
                        'is_premium': False
                    }
                )
                
                if created:
                    # Calculate reading metrics
                    article.calculate_reading_metrics()
                    
                    # Create comprehension questions
                    for i, q_data in enumerate(article_data.get('comprehension_questions', [])):
                        ComprehensionQuestion.objects.create(
                            article=article,
                            question_text=q_data['question_text'],
                            question_type=q_data['question_type'],
                            options=q_data.get('options', []),
                            correct_answer=q_data['correct_answer'],
                            explanation=q_data.get('explanation', ''),
                            difficulty=q_data.get('difficulty', 3),
                            position=i + 1,
                            points=q_data.get('points', 10)
                        )
                    
                    self.stdout.write(f'Created article: {article_data["title"]} ({level})')
        
        # Create reading challenges
        for challenge_data in READING_CHALLENGES:
            challenge, created = ReadingChallenge.objects.get_or_create(
                title=challenge_data['title'],
                defaults={
                    'description': challenge_data['description'],
                    'challenge_type': challenge_data['challenge_type'],
                    'min_level': challenge_data['min_level'],
                    'max_level': challenge_data['max_level'],
                    'target_words': challenge_data.get('target_words', 0),
                    'target_articles': challenge_data.get('target_articles', 0),
                    'target_time_minutes': challenge_data.get('target_time_minutes', 0),
                    'requirements': challenge_data.get('requirements', {}),
                    'coin_reward': challenge_data['coin_reward'],
                    'xp_reward': challenge_data['xp_reward'],
                    'badge_reward': challenge_data.get('badge_reward', ''),
                    'is_active': True
                }
            )
            
            if created:
                self.stdout.write(f'Created reading challenge: {challenge_data["title"]}')

    def populate_lessons(self):
        """Populate lessons and categories"""
        self.stdout.write('Populating lessons data...')
        
        # Create lesson categories
        for cat_data in LESSON_CATEGORIES:
            category, created = LessonCategory.objects.get_or_create(
                slug=cat_data['slug'],
                defaults={
                    'name': cat_data['name'],
                    'description': cat_data['description'],
                    'icon': cat_data['icon'],
                    'color': cat_data['color'],
                    'sort_order': cat_data['sort_order'],
                    'is_active': True
                }
            )
            
            if created:
                self.stdout.write(f'Created lesson category: {cat_data["name"]}')
        
        # Create lessons
        for level, lessons in LESSONS.items():
            for lesson_data in lessons:
                category = LessonCategory.objects.get(slug=lesson_data['category_slug'])
                
                lesson, created = Lesson.objects.get_or_create(
                    title=lesson_data['title'],
                    defaults={
                        'description': lesson_data['description'],
                        'content': lesson_data['content'],
                        'level': level,
                        'category': category,
                        'duration_minutes': lesson_data['duration_minutes'],
                        'difficulty_score': lesson_data['difficulty_score'],
                        'tags': lesson_data.get('tags', []),
                        'coin_reward': lesson_data['coin_reward'],
                        'xp_reward': lesson_data['xp_reward'],
                        'is_premium': lesson_data.get('is_premium', False),
                        'unlock_price_coins': lesson_data.get('unlock_price_coins', 0),
                        'is_published': lesson_data.get('is_published', True)
                    }
                )
                
                if created:
                    self.stdout.write(f'Created lesson: {lesson_data["title"]} ({level})')

    def populate_media(self):
        """Populate movies and books"""
        self.stdout.write('Populating media data...')
        
        # Create movies
        for level, movies in MOVIES_DATA.items():
            for movie_data in movies:
                movie, created = Movie.objects.get_or_create(
                    title=movie_data['title'],
                    defaults={
                        'original_title': movie_data.get('original_title', ''),
                        'year': movie_data['year'],
                        'duration_minutes': movie_data['duration_minutes'],
                        'level': level,
                        'genre': movie_data['genre'],
                        'description': movie_data['description'],
                        'plot_summary': movie_data['plot_summary'],
                        'director': movie_data.get('director', ''),
                        'main_actors': movie_data.get('main_actors', []),
                        'language': movie_data.get('language', 'English'),
                        'subtitles_available': movie_data.get('subtitles_available', True),
                        'interactive_subtitles': movie_data.get('interactive_subtitles', False),
                        'cover_image': movie_data.get('cover_image', ''),
                        'trailer_url': movie_data.get('trailer_url', ''),
                        'rating': movie_data.get('rating', 0.0),
                        'difficulty_score': movie_data.get('difficulty_score', 5),
                        'vocabulary_highlights': movie_data.get('vocabulary_highlights', []),
                        'learning_focus': movie_data.get('learning_focus', []),
                        'cultural_notes': movie_data.get('cultural_notes', ''),
                        'discussion_questions': movie_data.get('discussion_questions', []),
                        'is_premium': movie_data.get('is_premium', False),
                        'coin_price': movie_data.get('coin_price', 0)
                    }
                )
                
                if created:
                    self.stdout.write(f'Created movie: {movie_data["title"]} ({level})')
        
        # Create books
        for level, books in BOOKS_DATA.items():
            for book_data in books:
                book, created = Book.objects.get_or_create(
                    title=book_data['title'],
                    defaults={
                        'author': book_data['author'],
                        'year': book_data['year'],
                        'level': level,
                        'genre': book_data['genre'],
                        'pages': book_data['pages'],
                        'description': book_data['description'],
                        'plot_summary': book_data['plot_summary'],
                        'main_characters': book_data.get('main_characters', []),
                        'setting': book_data.get('setting', ''),
                        'themes': book_data.get('themes', []),
                        'cover_image': book_data.get('cover_image', ''),
                        'rating': book_data.get('rating', 0.0),
                        'difficulty_score': book_data.get('difficulty_score', 5),
                        'vocabulary_highlights': book_data.get('vocabulary_highlights', []),
                        'learning_focus': book_data.get('learning_focus', []),
                        'cultural_notes': book_data.get('cultural_notes', ''),
                        'discussion_questions': book_data.get('discussion_questions', []),
                        'reading_quests': book_data.get('reading_quests', []),
                        'is_premium': book_data.get('is_premium', False),
                        'coin_price': book_data.get('coin_price', 0)
                    }
                )
                
                if created:
                    self.stdout.write(f'Created book: {book_data["title"]} ({level})')

    def populate_tests(self):
        """Populate tests and assessments"""
        self.stdout.write('Populating tests data...')
        
        # Create test categories
        for cat_data in TEST_CATEGORIES:
            category, created = TestCategory.objects.get_or_create(
                name=cat_data['name'],
                defaults={
                    'description': cat_data['description'],
                    'icon': cat_data['icon'],
                    'color': cat_data['color']
                }
            )
            
            if created:
                self.stdout.write(f'Created test category: {cat_data["name"]}')
        
        # Create tests
        for level, tests in TESTS_DATA.items():
            for test_data in tests:
                category = TestCategory.objects.get(name=test_data['category'])
                
                test, created = Test.objects.get_or_create(
                    title=test_data['title'],
                    defaults={
                        'description': test_data['description'],
                        'level': level,
                        'category': category,
                        'duration_minutes': test_data['duration_minutes'],
                        'total_points': test_data['total_points'],
                        'passing_score': test_data['passing_score'],
                        'instructions': test_data.get('instructions', ''),
                        'is_premium': test_data.get('is_premium', False),
                        'coin_price': test_data.get('coin_price', 0),
                        'attempts_allowed': test_data.get('attempts_allowed', 3),
                        'time_limit_minutes': test_data.get('time_limit_minutes', test_data['duration_minutes'])
                    }
                )
                
                if created:
                    # Create questions
                    for i, q_data in enumerate(test_data['questions']):
                        TestQuestion.objects.create(
                            test=test,
                            question_text=q_data['question_text'],
                            question_type=q_data['question_type'],
                            options=q_data.get('options', []),
                            correct_answer=q_data['correct_answer'],
                            explanation=q_data.get('explanation', ''),
                            points=q_data.get('points', 10),
                            difficulty=q_data.get('difficulty', 3),
                            position=i + 1
                        )
                    
                    self.stdout.write(f'Created test: {test_data["title"]} ({level})')

    def populate_speaking(self):
        """Populate speaking exercises"""
        self.stdout.write('Populating speaking exercises...')
        
        for level, exercises in SPEAKING_EXERCISES.items():
            for exercise_data in exercises:
                exercise, created = SpeakingExercise.objects.get_or_create(
                    title=exercise_data['title'],
                    defaults={
                        'description': exercise_data['description'],
                        'level': level,
                        'exercise_type': exercise_data['exercise_type'],
                        'duration_minutes': exercise_data['duration_minutes'],
                        'scenario': exercise_data.get('scenario', ''),
                        'learning_focus': exercise_data.get('learning_focus', []),
                        'difficulty_score': exercise_data.get('difficulty_score', 5),
                        'dialogue': exercise_data.get('dialogue', []),
                        'practice_prompts': exercise_data.get('practice_prompts', []),
                        'common_mistakes': exercise_data.get('common_mistakes', []),
                        'vocabulary_practice': exercise_data.get('vocabulary_practice', []),
                        'is_premium': exercise_data.get('is_premium', False),
                        'coin_reward': exercise_data.get('coin_reward', 25),
                        'xp_reward': exercise_data.get('xp_reward', 40)
                    }
                )
                
                if created:
                    self.stdout.write(f'Created speaking exercise: {exercise_data["title"]} ({level})')

    def populate_listening(self):
        """Populate listening exercises"""
        self.stdout.write('Populating listening exercises...')
        
        for level, exercises in LISTENING_EXERCISES.items():
            for exercise_data in exercises:
                exercise, created = ListeningExercise.objects.get_or_create(
                    title=exercise_data['title'],
                    defaults={
                        'description': exercise_data['description'],
                        'level': level,
                        'exercise_type': exercise_data['exercise_type'],
                        'duration_minutes': exercise_data['duration_minutes'],
                        'audio_file': exercise_data.get('audio_file', ''),
                        'transcript': exercise_data.get('transcript', ''),
                        'comprehension_questions': exercise_data.get('comprehension_questions', []),
                        'vocabulary_focus': exercise_data.get('vocabulary_focus', []),
                        'listening_focus': exercise_data.get('listening_focus', []),
                        'difficulty_score': exercise_data.get('difficulty_score', 5),
                        'is_premium': exercise_data.get('is_premium', False),
                        'coin_reward': exercise_data.get('coin_reward', 25),
                        'xp_reward': exercise_data.get('xp_reward', 40)
                    }
                )
                
                if created:
                    self.stdout.write(f'Created listening exercise: {exercise_data["title"]} ({level})')
