"""
Django management command to create sample CEFR audio data for testing.
"""
import os
import json
from django.core.management.base import BaseCommand
from django.core.files.base import ContentFile
from django.conf import settings
from apps.listening.models import Podcast, ListeningComprehension, ComprehensionQuestion, DictationExercise
from urllib.parse import urljoin
import uuid

class Command(BaseCommand):
    help = 'Create sample CEFR audio data for testing'

    def add_arguments(self, parser):
        parser.add_argument(
            '--level',
            type=str,
            choices=['A1', 'A2', 'B1', 'B2', 'C1', 'C2', 'all'],
            default='all',
            help='CEFR level to create data for'
        )
        parser.add_argument(
            '--count',
            type=int,
            default=5,
            help='Number of items to create per level'
        )

    def handle(self, *args, **options):
        level = options['level']
        count = options['count']

        self.stdout.write(self.style.SUCCESS('Creating sample CEFR audio data...'))

        levels = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'] if level == 'all' else [level]
        
        total_created = 0

        for cefr_level in levels:
            self.stdout.write(f'\n=== Creating {cefr_level} content ===')
            
            # Create BBC Learning English style content
            bbc_count = self.create_bbc_sample_data(cefr_level, count)
            total_created += bbc_count
            
            # Create VOA Learning English style content
            voa_count = self.create_voa_sample_data(cefr_level, count)
            total_created += voa_count
            
            # Create British Council style content
            bc_count = self.create_bc_sample_data(cefr_level, count)
            total_created += bc_count
            
            # Create comprehension tests
            comp_count = self.create_comprehension_tests(cefr_level, count // 2)
            total_created += comp_count
            
            # Create dictation exercises
            dict_count = self.create_dictation_exercises(cefr_level, count // 2)
            total_created += dict_count

        self.stdout.write(self.style.SUCCESS(f'\nTotal items created: {total_created}'))

    def create_bbc_sample_data(self, level, count):
        """Create BBC Learning English style sample data."""
        bbc_content = {
            'A1': [
                {
                    'title': '6 Minute English: Daily Routines',
                    'description': 'Learn vocabulary for talking about your daily routine in this simple conversation.',
                    'transcript': '[00:00] Hello and welcome to 6 Minute English. I\'m Neil...\n[00:05] And I\'m Catherine. Today we\'re talking about daily routines...',
                    'duration': 360
                },
                {
                    'title': 'English at University: Meeting People',
                    'description': 'Essential phrases for meeting new people at university.',
                    'transcript': '[00:00] Welcome to English at University. Today we\'re looking at how to meet new people...\n[00:05] Hi, I\'m Sarah. Nice to meet you...',
                    'duration': 300
                }
            ],
            'A2': [
                {
                    'title': 'News Review: Technology News',
                    'description': 'Understand and discuss the latest technology news stories.',
                    'transcript': '[00:00] Hello and welcome to News Review. I\'m Neil...\n[00:05] And I\'m Catherine. Today we\'re looking at stories about new technology...',
                    'duration': 420
                }
            ],
            'B1': [
                {
                    'title': 'Lingohack: Social Media Trends',
                    'description': 'Learn English vocabulary from social media trends and online discussions.',
                    'transcript': '[00:00] Welcome to Lingohack, where we explore language in the news...\n[00:05] Today we\'re looking at vocabulary from social media trends...',
                    'duration': 480
                }
            ],
            'B2': [
                {
                    'title': 'Talk About Enough: Environmental Issues',
                    'description': 'In-depth discussion about environmental problems and solutions.',
                    'transcript': '[00:00] Welcome to Talk About Enough. Today we\'re discussing environmental issues...\n[00:05] Climate change is one of the biggest challenges facing our generation...',
                    'duration': 600
                }
            ],
            'C1': [
                {
                    'title': 'Authentic Real English: Academic Discussions',
                    'description': 'Real academic discussions from university lectures and seminars.',
                    'transcript': '[00:00] In today\'s lecture, we\'ll be examining the implications of artificial intelligence...\n[00:05] The ethical considerations surrounding AI development are multifaceted...',
                    'duration': 900
                }
            ],
            'C2': [
                {
                    'title': 'Shakespeare Speaks: Literary Analysis',
                    'description': 'Advanced literary analysis and Shakespearean language exploration.',
                    'transcript': '[00:00] Today we\'re delving into the complexities of Shakespearean tragedy...\n[00:05] The thematic elements in Hamlet reflect profound existential questions...',
                    'duration': 1200
                }
            ]
        }

        created = 0
        content_list = bbc_content.get(level, [])
        
        for i, item in enumerate(content_list[:count]):
            podcast = Podcast.objects.create(
                title=item['title'],
                description=item['description'],
                host='BBC Learning English',
                level=level,
                topic='education',
                duration_seconds=item['duration'],
                accent='british',
                has_transcript=True,
                is_featured=True,
                transcript=item['transcript'],
                audio_file=self.create_dummy_audio_file(f'bbc_{level}_{i}.mp3')
            )
            created += 1
            self.stdout.write(f'  ✓ Created: {item["title"]}')

        return created

    def create_voa_sample_data(self, level, count):
        """Create VOA Learning English style sample data."""
        voa_content = {
            'A1': [
                {
                    'title': 'Let\'s Learn English: Meeting Friends',
                    'description': 'Basic English conversation for meeting new friends.',
                    'transcript': '[00:00] Hi! My name is Anna. What\'s your name?\n[00:05] Hello Anna! I\'m John. Nice to meet you...',
                    'duration': 240
                }
            ],
            'A2': [
                {
                    'title': 'Beginning English: Shopping',
                    'description': 'Learn English phrases for shopping and buying things.',
                    'transcript': '[00:00] Welcome to Beginning English. Today we\'re learning about shopping...\n[00:05] How much does this cost? Can I pay with credit card?',
                    'duration': 300
                }
            ],
            'B1': [
                {
                    'title': 'Intermediate English: Health News',
                    'description': 'Health news and medical vocabulary for intermediate learners.',
                    'transcript': '[00:00] This is VOA Learning English. Today\'s health news focuses on nutrition...\n[00:05] Doctors recommend eating more fruits and vegetables for better health...',
                    'duration': 420
                }
            ],
            'B2': [
                {
                    'title': 'American Stories: Immigration',
                    'description': 'Stories about immigration and the American experience.',
                    'transcript': '[00:00] Welcome to American Stories. Today we share stories of immigration...\n[00:05] Maria came to America with dreams of a better future...',
                    'duration': 600
                }
            ],
            'C1': [
                {
                    'title': 'Science in the News: Space Exploration',
                    'description': 'Advanced discussions about space exploration and scientific discoveries.',
                    'transcript': '[00:00] This is Science in the News from VOA Learning English...\n[00:05] NASA\'s latest mission to Mars has revealed fascinating discoveries about the planet\'s geology...',
                    'duration': 720
                }
            ],
            'C2': [
                {
                    'title': 'The Making of a Nation: American History',
                    'description': 'In-depth analysis of American historical events and their impact.',
                    'transcript': '[00:00] Welcome to The Making of a Nation. Today we examine the Constitutional Convention...\n[00:05] The founding fathers faced unprecedented challenges in creating a new system of government...',
                    'duration': 900
                }
            ]
        }

        created = 0
        content_list = voa_content.get(level, [])
        
        for i, item in enumerate(content_list[:count]):
            podcast = Podcast.objects.create(
                title=item['title'],
                description=item['description'],
                host='VOA Learning English',
                level=level,
                topic='news',
                duration_seconds=item['duration'],
                accent='american',
                has_transcript=True,
                is_featured=True,
                transcript=item['transcript'],
                audio_file=self.create_dummy_audio_file(f'voa_{level}_{i}.mp3')
            )
            created += 1
            self.stdout.write(f'  ✓ Created: {item["title"]}')

        return created

    def create_bc_sample_data(self, level, count):
        """Create British Council style sample data."""
        bc_content = {
            'A1': [
                {
                    'title': 'A1 Listening: My Family',
                    'description': 'Simple listening exercise about family members and relationships.',
                    'transcript': '[00:00] Hello! This is my family. This is my mother, Sarah...\n[00:05] My father is Tom. I have one brother and one sister...',
                    'duration': 180
                }
            ],
            'A2': [
                {
                    'title': 'A2 Listening: Weekend Plans',
                    'description': 'Listening comprehension about making weekend plans.',
                    'transcript': '[00:00] What are you doing this weekend?\n[00:05] I\'m going to the cinema with friends. Would you like to join us?',
                    'duration': 240
                }
            ],
            'B1': [
                {
                    'title': 'B1 Listening: Job Interview',
                    'description': 'Practice listening for job interviews and workplace conversations.',
                    'transcript': '[00:00] Thank you for coming to the interview today. Can you tell me about yourself?\n[00:05] I have three years of experience in marketing...',
                    'duration': 360
                }
            ],
            'B2': [
                {
                    'title': 'B2 Listening: Climate Change',
                    'description': 'Academic listening about environmental issues and climate change.',
                    'transcript': '[00:00] Climate change is one of the most pressing issues of our time...\n[00:05] Scientists agree that human activities are the primary cause of global warming...',
                    'duration': 480
                }
            ],
            'C1': [
                {
                    'title': 'C1 Listening: Artificial Intelligence',
                    'description': 'Advanced academic lecture on AI and its societal implications.',
                    'transcript': '[00:00] Today\'s lecture examines the philosophical implications of artificial intelligence...\n[00:05] As AI systems become more sophisticated, we must consider questions of consciousness and ethics...',
                    'duration': 600
                }
            ]
        }

        created = 0
        content_list = bc_content.get(level, [])
        
        for i, item in enumerate(content_list[:count]):
            podcast = Podcast.objects.create(
                title=item['title'],
                description=item['description'],
                host='British Council',
                level=level,
                topic='education',
                duration_seconds=item['duration'],
                accent='british',
                has_transcript=True,
                is_featured=True,
                transcript=item['transcript'],
                audio_file=self.create_dummy_audio_file(f'bc_{level}_{i}.mp3')
            )
            created += 1
            self.stdout.write(f'  ✓ Created: {item["title"]}')

        return created

    def create_comprehension_tests(self, level, count):
        """Create listening comprehension tests."""
        test_templates = {
            'A1': [
                {
                    'title': 'A1 Comprehension: Daily Activities',
                    'description': 'Test your understanding of simple daily activity descriptions.',
                    'questions': [
                        {
                            'question': 'What time does the person wake up?',
                            'options': ['6:00 AM', '7:00 AM', '8:00 AM', '9:00 AM'],
                            'correct': '7:00 AM'
                        },
                        {
                            'question': 'What does the person eat for breakfast?',
                            'options': ['Cereal', 'Toast', 'Eggs', 'Fruit'],
                            'correct': 'Cereal'
                        }
                    ]
                }
            ],
            'B1': [
                {
                    'title': 'B1 Comprehension: News Report',
                    'description': 'Test your understanding of a news report about local events.',
                    'questions': [
                        {
                            'question': 'What is the main topic of the news report?',
                            'options': ['Weather', 'Sports', 'Traffic', 'Politics'],
                            'correct': 'Traffic'
                        },
                        {
                            'question': 'When did the event happen?',
                            'options': ['Morning', 'Afternoon', 'Evening', 'Night'],
                            'correct': 'Morning'
                        }
                    ]
                }
            ],
            'C1': [
                {
                    'title': 'C1 Comprehension: Academic Lecture',
                    'description': 'Test your understanding of an academic lecture on psychology.',
                    'questions': [
                        {
                            'question': 'What is the main theory discussed in the lecture?',
                            'options': ['Behaviorism', 'Cognitive Dissonance', 'Psychoanalysis', 'Humanism'],
                            'correct': 'Cognitive Dissonance'
                        },
                        {
                            'question': 'Which researcher is mentioned most prominently?',
                            'options': ['Freud', 'Skinner', 'Festinger', 'Maslow'],
                            'correct': 'Festinger'
                        }
                    ]
                }
            ]
        }

        created = 0
        templates = test_templates.get(level, test_templates.get('B1', []))
        
        for i, template in enumerate(templates[:count]):
            test = ListeningComprehension.objects.create(
                title=template['title'],
                description=template['description'],
                level=level,
                test_type='conversation',
                duration_seconds=300,
                audio_file=self.create_dummy_audio_file(f'comp_{level}_{i}.mp3'),
                transcript=f"[Comprehension Test Transcript] {template['description']}"
            )
            
            # Create questions
            for j, q_data in enumerate(template['questions']):
                ComprehensionQuestion.objects.create(
                    test=test,
                    question_text=q_data['question'],
                    question_type='multiple_choice',
                    options=q_data['options'],
                    correct_answer=q_data['correct'],
                    question_number=j + 1,
                    points=1
                )
            
            created += 1
            self.stdout.write(f'  ✓ Created comprehension test: {template["title"]}')

        return created

    def create_dictation_exercises(self, level, count):
        """Create dictation exercises."""
        dictation_texts = {
            'A1': [
                'My name is John. I am a student. I live in London. I have a cat.',
                'Today is Monday. The weather is sunny. I go to school by bus.',
                'I like apples and bananas. My favorite color is blue.'
            ],
            'A2': [
                'Yesterday I went to the supermarket. I bought vegetables and fruits for dinner.',
                'My sister works in a hospital. She is a nurse and helps sick people.',
                'We are planning a trip to the beach next weekend with our friends.'
            ],
            'B1': [
                'The university library opens at 8 AM and closes at 10 PM on weekdays.',
                'Environmental protection has become increasingly important in recent years.',
                'Technology has significantly changed how we communicate and work.'
            ],
            'B2': [
                'The economic situation requires careful consideration of various factors.',
                'Scientific research suggests that regular exercise improves mental health.',
                'Cultural differences can lead to misunderstandings in international business.'
            ],
            'C1': [
                'The implementation of artificial intelligence in healthcare presents both opportunities and ethical challenges.',
                'Climate change mitigation strategies require international cooperation and sustainable development practices.',
                'Theoretical frameworks in linguistics provide valuable insights into language acquisition processes.'
            ],
            'C2': [
                'The philosophical implications of quantum mechanics challenge our fundamental understanding of reality.',
                'Socioeconomic factors significantly influence educational outcomes and social mobility patterns.',
                'Neuroscientific research continues to reveal the complex mechanisms underlying cognitive functions.'
            ]
        }

        created = 0
        texts = dictation_texts.get(level, dictation_texts.get('B1', []))
        
        for i, text in enumerate(texts[:count]):
            exercise = DictationExercise.objects.create(
                title=f'Dictation Exercise {i+1} - {level}',
                description=f'Practice dictation with {level} level text about everyday topics.',
                correct_text=text,
                level=level,
                difficulty='easy' if level in ['A1', 'A2'] else 'medium' if level in ['B1', 'B2'] else 'hard',
                word_count=len(text.split()),
                audio_file=self.create_dummy_audio_file(f'dict_{level}_{i}.mp3')
            )
            created += 1
            self.stdout.write(f'  ✓ Created dictation exercise: {exercise.title}')

        return created

    def create_dummy_audio_file(self, filename):
        """Create a dummy audio file for testing."""
        # Create a small dummy file (in real implementation, this would be actual audio)
        dummy_content = b'DUMMY_AUDIO_FILE_' + str(uuid.uuid4()).encode()
        return ContentFile(dummy_content, name=filename)
