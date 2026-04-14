from django.core.management.base import BaseCommand
from django.db.models import Count
from apps.writing.models import WritingPrompt

class Command(BaseCommand):
    help = 'Create sample writing prompts for all levels and types'

    def handle(self, *args, **options):
        prompts = [
            # Opinion Essays (B1-C2)
            {
                'title': 'Social Media Impact',
                'description': 'Do you agree or disagree: Social media does more harm than good?',
                'instructions': 'Write an opinion essay with clear arguments and examples. Include introduction, 2-3 body paragraphs, and conclusion.',
                'level': 'B2',
                'prompt_type': 'opinion',
                'min_words': 250,
                'max_words': 300,
                'time_limit_minutes': 40,
                'example_text': 'In today\'s digital age, social media has become an integral part of our daily lives...',
                'is_featured': True
            },
            {
                'title': 'Online Learning vs Traditional',
                'description': 'Compare online learning with traditional classroom education.',
                'instructions': 'Discuss advantages and disadvantages of both methods and give your opinion.',
                'level': 'B2',
                'prompt_type': 'compare_contrast',
                'min_words': 250,
                'max_words': 300,
                'time_limit_minutes': 40
            },
            {
                'title': 'Environmental Protection',
                'description': 'What is the most important environmental issue today? Explain why.',
                'instructions': 'Choose one environmental issue and explain its importance and possible solutions.',
                'level': 'C1',
                'prompt_type': 'opinion',
                'min_words': 300,
                'max_words': 350,
                'time_limit_minutes': 45,
                'is_featured': True
            },
            
            # Story Writing (A2-B1)
            {
                'title': 'A Mysterious Door',
                'description': 'Write a story that begins with: "The door was open..."',
                'instructions': 'Create an engaging story with a clear beginning, middle, and end. Use descriptive language.',
                'level': 'B1',
                'prompt_type': 'narrative',
                'min_words': 150,
                'max_words': 200,
                'time_limit_minutes': 30,
                'example_text': 'The door was open, swinging gently in the evening breeze...'
            },
            {
                'title': 'An Unexpected Adventure',
                'description': 'Describe a time when something unexpected happened to you.',
                'instructions': 'Write a personal narrative about an unexpected event that changed your day.',
                'level': 'A2',
                'prompt_type': 'narrative',
                'min_words': 100,
                'max_words': 150,
                'time_limit_minutes': 25
            },
            
            # Descriptive Writing (A1-B1)
            {
                'title': 'My Favorite Place',
                'description': 'Describe your favorite place in detail.',
                'instructions': 'Use sensory details (what you see, hear, smell, feel) to describe your favorite place.',
                'level': 'A2',
                'prompt_type': 'descriptive',
                'min_words': 100,
                'max_words': 150,
                'time_limit_minutes': 20,
                'example_text': 'My favorite place is the small park near my house...'
            },
            {
                'title': 'A Perfect Day',
                'description': 'Describe what your perfect day would be like.',
                'instructions': 'Describe your ideal day from morning to night. Use time expressions and descriptive adjectives.',
                'level': 'B1',
                'prompt_type': 'descriptive',
                'min_words': 150,
                'max_words': 200,
                'time_limit_minutes': 25
            },
            
            # Letter/Email Writing (A2-B2)
            {
                'title': 'Invitation to Your City',
                'description': 'Write an email to your friend inviting them to visit your city.',
                'instructions': 'Include: greeting, invitation, reasons to visit, and closing. Use informal language.',
                'level': 'A2',
                'prompt_type': 'informal_letter',
                'min_words': 100,
                'max_words': 150,
                'time_limit_minutes': 20,
                'example_text': 'Hi Sarah,\n\nI hope you\'re doing well! I\'d love to invite you to visit my city...'
            },
            {
                'title': 'Job Application',
                'description': 'Write a formal email applying for a job.',
                'instructions': 'Include: proper salutation, introduction, qualifications, and closing. Use formal language.',
                'level': 'B2',
                'prompt_type': 'business_email',
                'min_words': 150,
                'max_words': 200,
                'time_limit_minutes': 30,
                'is_featured': True
            },
            {
                'title': 'Complaint Letter',
                'description': 'Write a letter of complaint about a product or service.',
                'instructions': 'Include: problem description, when it happened, what you want done, and formal closing.',
                'level': 'B1',
                'prompt_type': 'formal_letter',
                'min_words': 120,
                'max_words': 180,
                'time_limit_minutes': 25
            },
            
            # IELTS Practice (B2-C2)
            {
                'title': 'IELTS Task 2: Technology',
                'description': 'Some people believe that technology has made our lives more complex. To what extent do you agree or disagree?',
                'instructions': 'Write an academic essay with clear arguments, examples, and academic vocabulary. Minimum 250 words.',
                'level': 'C1',
                'prompt_type': 'ielts_task2',
                'min_words': 250,
                'max_words': 300,
                'time_limit_minutes': 40,
                'is_featured': True
            },
            {
                'title': 'IELTS Task 2: Education',
                'description': 'Some people think that parents should teach children how to be good members of society. Others believe that school is the place to learn this. Discuss both views.',
                'instructions': 'Discuss both views and give your opinion. Use academic language and structure.',
                'level': 'C1',
                'prompt_type': 'ielts_task2',
                'min_words': 250,
                'max_words': 300,
                'time_limit_minutes': 40
            },
            
            # Creative Writing (B1-C2)
            {
                'title': 'Time Travel Story',
                'description': 'Write a story about time travel.',
                'instructions': 'Be creative! Include interesting characters and an exciting plot. Use dialogue and description.',
                'level': 'B2',
                'prompt_type': 'creative',
                'min_words': 200,
                'max_words': 300,
                'time_limit_minutes': 35
            },
            {
                'title': 'A World Without Technology',
                'description': 'Imagine a world without modern technology. Describe what life would be like.',
                'instructions': 'Use your imagination to describe daily life, communication, and entertainment without technology.',
                'level': 'C1',
                'prompt_type': 'creative',
                'min_words': 250,
                'max_words': 350,
                'time_limit_minutes': 40
            },
            
            # Problem/Solution (B1-C1)
            {
                'title': 'Traffic Problems',
                'description': 'Describe traffic problems in your city and suggest solutions.',
                'instructions': 'Identify 2-3 traffic problems and propose practical solutions for each.',
                'level': 'B1',
                'prompt_type': 'problem_solution',
                'min_words': 150,
                'max_words': 200,
                'time_limit_minutes': 30
            },
            {
                'title': 'Stress Management',
                'description': 'What are the main causes of stress for students? How can they manage stress effectively?',
                'instructions': 'Identify causes of student stress and suggest effective coping strategies.',
                'level': 'C1',
                'prompt_type': 'problem_solution',
                'min_words': 200,
                'max_words': 250,
                'time_limit_minutes': 35
            }
        ]

        created_count = 0
        for prompt_data in prompts:
            prompt, created = WritingPrompt.objects.get_or_create(
                title=prompt_data['title'],
                defaults=prompt_data
            )
            if created:
                created_count += 1
                self.stdout.write(
                    self.style.SUCCESS(f'Created prompt: {prompt.title}')
                )
            else:
                self.stdout.write(
                    self.style.WARNING(f'Prompt already exists: {prompt.title}')
                )

        self.stdout.write(
            self.style.SUCCESS(f'\nSuccessfully created {created_count} writing prompts!')
        )
        
        # Show summary
        total = WritingPrompt.objects.count()
        by_level = WritingPrompt.objects.values('level').order_by('level').annotate(count=Count('id'))
        by_type = WritingPrompt.objects.values('prompt_type').order_by('prompt_type').annotate(count=Count('id'))
        
        self.stdout.write(f'\nTotal prompts: {total}')
        self.stdout.write('\nBy level:')
        for item in by_level:
            self.stdout.write(f'  {item["level"]}: {item["count"]}')
        
        self.stdout.write('\nBy type:')
        for item in by_type:
            self.stdout.write(f'  {item["prompt_type"]}: {item["count"]}')
