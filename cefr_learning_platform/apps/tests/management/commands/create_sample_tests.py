from django.core.management.base import BaseCommand
from django.contrib.auth import get_user_model
from apps.tests.models import Assessment, Question
import json

User = get_user_model()

class Command(BaseCommand):
    help = 'Create sample tests for the CEFR platform'

    def handle(self, *args, **options):
        self.stdout.write('Creating sample tests...')
        
        # Get or create admin user
        admin_user, created = User.objects.get_or_create(
            email='admin@example.com',
            defaults={
                'username': 'admin_test',
                'first_name': 'Admin',
                'last_name': 'User',
                'is_staff': True,
                'is_superuser': True,
                'current_level': 'B1'
            }
        )
        if created:
            admin_user.set_password('admin123')
            admin_user.save()
            self.stdout.write('Created admin user: admin@example.com / admin123')
        else:
            self.stdout.write('Using existing admin user')

        # Create Placement Test
        placement_test = self.create_placement_test(admin_user)
        
        # Create CEFR Level Tests
        a1_test = self.create_cefr_level_test('A1', 'Beginner', admin_user)
        a2_test = self.create_cefr_level_test('A2', 'Elementary', admin_user)
        b1_test = self.create_cefr_level_test('B1', 'Intermediate', admin_user)
        b2_test = self.create_cefr_level_test('B2', 'Upper-Intermediate', admin_user)
        c1_test = self.create_cefr_level_test('C1', 'Advanced', admin_user)
        
        # Create Grammar Tests
        present_simple_test = self.create_grammar_test('Present Simple', 'A1', admin_user)
        past_simple_test = self.create_grammar_test('Past Simple', 'A2', admin_user)
        present_perfect_test = self.create_grammar_test('Present Perfect', 'B1', admin_user)
        
        # Create Vocabulary Tests
        travel_vocab_test = self.create_vocabulary_test('Travel Vocabulary', 'B1', admin_user)
        business_vocab_test = self.create_vocabulary_test('Business Vocabulary', 'B2', admin_user)
        
        # Create Quick Quiz
        daily_quiz = self.create_quick_quiz(admin_user)
        
        self.stdout.write(self.style.SUCCESS('Sample tests created successfully!'))
        self.stdout.write(f'Created {Assessment.objects.count()} assessments')
        self.stdout.write(f'Created {Question.objects.count()} questions')

    def create_placement_test(self, creator):
        """Create comprehensive placement test with adaptive questions"""
        assessment, created = Assessment.objects.get_or_create(
            title='CEFR Placement Test',
            defaults={
                'assessment_type': 'placement',
                'skill': 'comprehensive',
                'description': 'Find your English level with our comprehensive adaptive test covering grammar, vocabulary, reading, and listening skills.',
                'duration_minutes': 30,
                'total_questions': 40,
                'passing_score': 0,
                'max_attempts': 3,
                'total_points': 100,
                'adaptive_mode': True,
                'randomize_questions': True,
                'is_active': True,
                'is_published': True,
                'created_by': creator
            }
        )
        
        if created:
            # Create adaptive questions for different levels
            questions_data = [
                # A1 Level Questions
                {
                    'question_text': 'I ____ from Uzbekistan.',
                    'question_type': 'multiple_choice',
                    'options': ['am', 'is', 'are', 'be'],
                    'correct_answer': '0',
                    'explanation': 'Use "am" with I.',
                    'points': 1,
                    'difficulty': 1,
                    'order': 1
                },
                {
                    'question_text': 'This is ____ book.',
                    'question_type': 'multiple_choice',
                    'options': ['I', 'me', 'my', 'mine'],
                    'correct_answer': '2',
                    'explanation': 'Use "my" as a possessive adjective.',
                    'points': 1,
                    'difficulty': 1,
                    'order': 2
                },
                
                # A2 Level Questions
                {
                    'question_text': 'She ____ to London last year.',
                    'question_type': 'multiple_choice',
                    'options': ['go', 'went', 'gone', 'going'],
                    'correct_answer': '1',
                    'explanation': 'Use past simple "went" for completed actions.',
                    'points': 2,
                    'difficulty': 3,
                    'order': 3
                },
                {
                    'question_text': 'I am ____ than my brother.',
                    'question_type': 'multiple_choice',
                    'options': ['tall', 'taller', 'tallest', 'more tall'],
                    'correct_answer': '1',
                    'explanation': 'Use "taller" for comparative form.',
                    'points': 2,
                    'difficulty': 3,
                    'order': 4
                },
                
                # B1 Level Questions
                {
                    'question_text': 'I have been ____ English for five years.',
                    'question_type': 'multiple_choice',
                    'options': ['study', 'studied', 'studying', 'studies'],
                    'correct_answer': '2',
                    'explanation': 'Use present perfect continuous "have been studying" for ongoing action.',
                    'points': 3,
                    'difficulty': 5,
                    'order': 5
                },
                {
                    'question_text': 'If I ____ rich, I would travel the world.',
                    'question_type': 'multiple_choice',
                    'options': ['am', 'was', 'were', 'will be'],
                    'correct_answer': '2',
                    'explanation': 'Use "were" in second conditional sentences.',
                    'points': 3,
                    'difficulty': 5,
                    'order': 6
                },
                
                # B2 Level Questions
                {
                    'question_text': 'The report, ____ was published yesterday, revealed shocking results.',
                    'question_type': 'multiple_choice',
                    'options': ['which', 'that', 'who', 'whom'],
                    'correct_answer': '0',
                    'explanation': 'Use "which" for non-defining relative clauses about things.',
                    'points': 4,
                    'difficulty': 7,
                    'order': 7
                },
                
                # C1 Level Questions
                {
                    'question_text': 'Not only ____ the exam, but he also got the highest score.',
                    'question_type': 'multiple_choice',
                    'options': ['he passed', 'did he pass', 'he did pass', 'passed he'],
                    'correct_answer': '1',
                    'explanation': 'Use inversion "did he pass" after "Not only".',
                    'points': 5,
                    'difficulty': 9,
                    'order': 8
                }
            ]
            
            for q_data in questions_data:
                Question.objects.create(assessment=assessment, **q_data)
        
        return assessment

    def create_cefr_level_test(self, level, level_name, creator):
        """Create CEFR level-specific test"""
        assessment, created = Assessment.objects.get_or_create(
            title=f'{level} Level Test',
            defaults={
                'assessment_type': 'diagnostic',
                'skill': 'comprehensive',
                'target_level': level,
                'description': f'Comprehensive test for {level_name} level covering grammar, vocabulary, reading, and listening skills.',
                'duration_minutes': 20 + (ord(level[0]) - ord('A')) * 5,
                'total_questions': 20 + (ord(level[0]) - ord('A')) * 5,
                'passing_score': 70,
                'max_attempts': 3,
                'total_points': 100,
                'adaptive_mode': False,
                'randomize_questions': True,
                'is_active': True,
                'is_published': True,
                'created_by': creator
            }
        )
        
        if created:
            # Create level-appropriate questions
            self.create_level_questions(assessment, level)
        
        return assessment

    def create_grammar_test(self, topic, level, creator):
        """Create grammar-specific test"""
        assessment, created = Assessment.objects.get_or_create(
            title=f'{topic} Grammar Test',
            defaults={
                'assessment_type': 'skill_test',
                'skill': 'grammar',
                'target_level': level,
                'description': f'Test your knowledge of {topic} with comprehensive questions.',
                'duration_minutes': 15,
                'total_questions': 15,
                'passing_score': 70,
                'max_attempts': 5,
                'total_points': 100,
                'adaptive_mode': False,
                'randomize_questions': True,
                'is_active': True,
                'is_published': True,
                'created_by': creator
            }
        )
        
        if created:
            self.create_grammar_questions(assessment, topic, level)
        
        return assessment

    def create_vocabulary_test(self, topic, level, creator):
        """Create vocabulary-specific test"""
        assessment, created = Assessment.objects.get_or_create(
            title=f'{topic} Test',
            defaults={
                'assessment_type': 'skill_test',
                'skill': 'vocabulary',
                'target_level': level,
                'description': f'Test your {topic.lower()} with comprehensive questions.',
                'duration_minutes': 20,
                'total_questions': 20,
                'passing_score': 70,
                'max_attempts': 5,
                'total_points': 100,
                'adaptive_mode': False,
                'randomize_questions': True,
                'is_active': True,
                'is_published': True,
                'created_by': creator
            }
        )
        
        if created:
            self.create_vocabulary_questions(assessment, topic, level)
        
        return assessment

    def create_quick_quiz(self, creator):
        """Create daily quick quiz"""
        assessment, created = Assessment.objects.get_or_create(
            title='Daily English Quiz',
            defaults={
                'assessment_type': 'progress',
                'skill': 'comprehensive',
                'description': 'Quick daily quiz to test your English skills and maintain your learning streak.',
                'duration_minutes': 5,
                'total_questions': 10,
                'passing_score': 60,
                'max_attempts': 1,
                'total_points': 50,
                'adaptive_mode': False,
                'randomize_questions': True,
                'is_active': True,
                'is_published': True,
                'created_by': creator
            }
        )
        
        if created:
            self.create_quick_quiz_questions(assessment)
        
        return assessment

    def create_level_questions(self, assessment, level):
        """Create questions for specific CEFR level"""
        questions = {
            'A1': [
                {
                    'question_text': 'What ____ your name?',
                    'question_type': 'multiple_choice',
                    'options': ['am', 'is', 'are', 'be'],
                    'correct_answer': '1',
                    'explanation': 'Use "is" with "your name".',
                    'points': 2,
                    'difficulty': 1,
                    'order': 1
                }
            ],
            'A2': [
                {
                    'question_text': 'Where ____ you yesterday?',
                    'question_type': 'multiple_choice',
                    'options': ['are', 'was', 'were', 'is'],
                    'correct_answer': '2',
                    'explanation': 'Use "were" with "you" in past simple.',
                    'points': 3,
                    'difficulty': 3,
                    'order': 1
                }
            ],
            'B1': [
                {
                    'question_text': 'She suggested ____ to the cinema.',
                    'question_type': 'multiple_choice',
                    'options': ['go', 'to go', 'going', 'went'],
                    'correct_answer': '2',
                    'explanation': 'Use gerund "going" after "suggest".',
                    'points': 4,
                    'difficulty': 5,
                    'order': 1
                }
            ],
            'B2': [
                {
                    'question_text': 'Despite the rain, we decided ____ for a walk.',
                    'question_type': 'multiple_choice',
                    'options': ['go', 'to go', 'going', 'to going'],
                    'correct_answer': '0',
                    'explanation': 'Use bare infinitive "go" after "decided".',
                    'points': 5,
                    'difficulty': 7,
                    'order': 1
                }
            ],
            'C1': [
                {
                    'question_text': 'Had I known, I ____ have come earlier.',
                    'question_type': 'multiple_choice',
                    'options': ['will', 'would', 'could', 'should'],
                    'correct_answer': '1',
                    'explanation': 'Use "would" in third conditional.',
                    'points': 6,
                    'difficulty': 9,
                    'order': 1
                }
            ]
        }
        
        level_questions = questions.get(level, questions['A1'])
        for i, q_data in enumerate(level_questions, 1):
            q_data['order'] = i
            Question.objects.create(assessment=assessment, **q_data)

    def create_grammar_questions(self, assessment, topic, level):
        """Create grammar questions for specific topic"""
        questions = {
            'Present Simple': [
                {
                    'question_text': 'She ____ to work every day.',
                    'question_type': 'multiple_choice',
                    'options': ['go', 'goes', 'going', 'gone'],
                    'correct_answer': '1',
                    'explanation': 'Use "goes" for third person singular in present simple.',
                    'points': 2,
                    'difficulty': 1,
                    'order': 1
                }
            ],
            'Past Simple': [
                {
                    'question_text': 'I ____ a movie last night.',
                    'question_type': 'multiple_choice',
                    'options': ['watch', 'watched', 'watching', 'watches'],
                    'correct_answer': '1',
                    'explanation': 'Use "watched" for past simple.',
                    'points': 3,
                    'difficulty': 3,
                    'order': 1
                }
            ],
            'Present Perfect': [
                {
                    'question_text': 'I ____ never ____ to Japan.',
                    'question_type': 'multiple_choice',
                    'options': ['have - been', 'has - been', 'have - be', 'has - be'],
                    'correct_answer': '0',
                    'explanation': 'Use "have been" with "I" in present perfect.',
                    'points': 4,
                    'difficulty': 5,
                    'order': 1
                }
            ]
        }
        
        topic_questions = questions.get(topic, questions['Present Simple'])
        for i, q_data in enumerate(topic_questions, 1):
            q_data['order'] = i
            Question.objects.create(assessment=assessment, **q_data)

    def create_vocabulary_questions(self, assessment, topic, level):
        """Create vocabulary questions for specific topic"""
        questions = {
            'Travel Vocabulary': [
                {
                    'question_text': 'I need to ____ my flight.',
                    'question_type': 'multiple_choice',
                    'options': ['reserve', 'book', 'order', 'buy'],
                    'correct_answer': '1',
                    'explanation': '"Book" is commonly used for flights.',
                    'points': 3,
                    'difficulty': 5,
                    'order': 1
                }
            ],
            'Business Vocabulary': [
                {
                    'question_text': 'We need to ____ a meeting for next week.',
                    'question_type': 'multiple_choice',
                    'options': ['make', 'do', 'schedule', 'arrange'],
                    'correct_answer': '2',
                    'explanation': '"Schedule" is the correct verb for meetings.',
                    'points': 4,
                    'difficulty': 7,
                    'order': 1
                }
            ]
        }
        
        topic_questions = questions.get(topic, questions['Travel Vocabulary'])
        for i, q_data in enumerate(topic_questions, 1):
            q_data['order'] = i
            Question.objects.create(assessment=assessment, **q_data)

    def create_quick_quiz_questions(self, assessment):
        """Create quick quiz questions"""
        questions_data = [
            {
                'question_text': 'The opposite of "hot" is ____.',
                'question_type': 'multiple_choice',
                'options': ['cold', 'warm', 'cool', 'freezing'],
                'correct_answer': '0',
                'explanation': '"Cold" is the direct opposite of "hot".',
                'points': 1,
                'difficulty': 3,
                'order': 1
            },
            {
                'question_text': 'She ____ coffee every morning.',
                'question_type': 'multiple_choice',
                'options': ['drinks', 'is drinking', 'drank', 'drink'],
                'correct_answer': '0',
                'explanation': 'Use "drinks" for present simple habit.',
                'points': 1,
                'difficulty': 2,
                'order': 2
            }
        ]
        
        for q_data in questions_data:
            Question.objects.create(assessment=assessment, **q_data)
