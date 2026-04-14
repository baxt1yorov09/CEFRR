"""
Management command to create sample grammar data for all CEFR levels.
"""
from django.core.management.base import BaseCommand
from django.utils.text import slugify
from apps.grammar.models import GrammarTopic, GrammarExercise


class Command(BaseCommand):
    help = 'Create sample grammar topics and exercises for all CEFR levels'

    def handle(self, *args, **options):
        self.stdout.write('Creating grammar topics and exercises...')
        
        # A1 Level Topics
        a1_topics = [
            {
                'title': 'To Be (am, is, are)',
                'category': 'verbs',
                'difficulty': 1,
                'description': 'Learn the verb "to be" for present tense statements and questions.',
                'explanation': '''
<h3>What is "to be"?</h3>
<p>The verb "to be" is one of the most important verbs in English. We use it to:</p>
<ul>
<li>Talk about characteristics (I <strong>am</strong> tall)</li>
<li>Talk about feelings (She <strong>is</strong> happy)</li>
<li>Talk about age (He <strong>is</strong> 25 years old)</li>
<li>Talk about professions (They <strong>are</strong> doctors)</li>
<li>Talk about location (We <strong>are</strong> at home)</li>
</ul>

<h3>Positive Form</h3>
<table class="table">
<tr><th>Subject</th><th>Verb</th><th>Example</th></tr>
<tr><td>I</td><td>am</td><td>I am a student.</td></tr>
<tr><td>You</td><td>are</td><td>You are friendly.</td></tr>
<tr><td>He/She/It</td><td>is</td><td>She is from Spain.</td></tr>
<tr><td>We</td><td>are</td><td>We are tired.</td></tr>
<tr><td>They</td><td>are</td><td>They are busy.</td></tr>
</table>

<h3>Negative Form</h3>
<p>Add "not" after the verb:</p>
<ul>
<li>I am <strong>not</strong> late.</li>
<li>You are <strong>not</strong> wrong.</li>
<li>He is <strong>not</strong> here.</li>
</ul>

<h3>Questions</h3>
<p>Swap the subject and verb:</p>
<ul>
<li><strong>Am</strong> I right?</li>
<li><strong>Are</strong> you busy?</li>
<li><strong>Is</strong> he happy?</li>
</ul>
                ''',
                'form_text': '''
<h3>Structure</h3>
<p><strong>Positive:</strong> Subject + am/is/are + complement</p>
<p><strong>Negative:</strong> Subject + am/is/are + not + complement</p>
<p><strong>Question:</strong> Am/Is/Are + Subject + complement?</p>
                ''',
                'usage_rules': [
                    'Use "am" only with "I"',
                    'Use "is" with he, she, it, and singular nouns',
                    'Use "are" with you, we, they, and plural nouns',
                    'Use contractions in informal speech: I"m, you"re, he"s, she"s, it"s, we"re, they"re'
                ],
                'time_markers': ['always', 'usually', 'now', 'today', 'right now'],
                'common_mistakes': [
                    'Using "is" with I (incorrect: "I is happy")',
                    'Using "are" with he/she/it (incorrect: "She are tall")',
                    'Forgetting "not" in negative sentences',
                    'Not swapping subject and verb in questions'
                ],
                'examples': [
                    'I am from Turkey.',
                    'She is a teacher.',
                    'They are at work.',
                    'We are students.',
                    'He is 30 years old.'
                ],
                'duration_minutes': 15,
                'icon': '📝'
            },
            {
                'title': 'Personal Pronouns',
                'category': 'pronouns',
                'difficulty': 1,
                'description': 'Learn subject pronouns: I, you, he, she, it, we, they.',
                'explanation': '''
<h3>What are Personal Pronouns?</h3>
<p>Personal pronouns replace nouns to avoid repetition:</p>
<ul>
<li><strong>I</strong> - replaces the speaker's name</li>
<li><strong>You</strong> - replaces the listener's name</li>
<li><strong>He</strong> - replaces a male person's name</li>
<li><strong>She</strong> - replaces a female person's name</li>
<li><strong>It</strong> - replaces an object or animal's name</li>
<li><strong>We</strong> - replaces a group including the speaker</li>
<li><strong>They</strong> - replaces a group of people</li>
</ul>

<h3>Examples</h3>
<p><strong>Instead of:</strong> "Maria is a doctor. Maria works in a hospital."</p>
<p><strong>Use:</strong> "Maria is a doctor. <strong>She</strong> works in a hospital."</p>

<p><strong>Instead of:</strong> "The book is interesting. The book is on the table."</p>
<p><strong>Use:</strong> "The book is interesting. <strong>It</strong> is on the table."</p>
                ''',
                'form_text': '''
<h3>Pronoun Chart</h3>
<table class="table">
<tr><th>Singular</th><th>Plural</th></tr>
<tr><td>I (first person)</td><td>We (first person)</td></tr>
<tr><td>You (second person)</td><td>You (second person)</td></tr>
<tr><td>He (third person - male)</td><td>They (third person)</td></tr>
<tr><td>She (third person - female)</td><td>They (third person)</td></tr>
<tr><td>It (third person - object)</td><td>They (third person)</td></tr>
</table>
                ''',
                'usage_rules': [
                    'Use "I" when talking about yourself',
                    'Use "you" when talking to someone',
                    'Use "he" for males, "she" for females',
                    'Use "it" for objects and animals',
                    'Use "we" for groups including yourself',
                    'Use "they" for groups of people'
                ],
                'time_markers': [],
                'common_mistakes': [
                    'Using "he" for females or "she" for males',
                    'Using "it" for people',
                    'Confusing "I" and "me"',
                    'Using wrong pronoun agreement'
                ],
                'examples': [
                    'I like coffee.',
                    'You are my friend.',
                    'He plays football.',
                    'She reads books.',
                    'It is cold today.',
                    'We study together.',
                    'They work hard.'
                ],
                'duration_minutes': 10,
                'icon': '👤'
            },
            {
                'title': 'Present Simple',
                'category': 'tenses',
                'difficulty': 2,
                'description': 'Learn present simple tense for habits, routines, and facts.',
                'explanation': '''
<h3>When to Use Present Simple</h3>
<p>We use Present Simple for:</p>
<ul>
<li><strong>Habits and Routines:</strong> I wake up at 7 AM every day.</li>
<li><strong>General Truths:</strong> The sun rises in the east.</li>
<li><strong>Permanent Situations:</strong> She lives in London.</li>
<li><strong>Scheduled Events:</strong> The train leaves at 9:00 PM.</li>
<li><strong>Feelings and Opinions:</strong> I love chocolate.</li>
</ul>

<h3>Form</h3>
<p><strong>Positive:</strong></p>
<ul>
<li>I/You/We/They + <strong>verb</strong></li>
<li>He/She/It + <strong>verb + s/es</strong></li>
</ul>

<p><strong>Negative:</strong></p>
<ul>
<li>I/You/We/They + <strong>don't</strong> + verb</li>
<li>He/She/It + <strong>doesn't</strong> + verb</li>
</ul>

<p><strong>Questions:</strong></p>
<ul>
<li><strong>Do</strong> + I/you/we/they + verb?</li>
<li><strong>Does</strong> + he/she/it + verb?</li>
</ul>
                ''',
                'form_text': '''
<h3>Spelling Rules for -s/-es</h3>
<ul>
<li>Add <strong>-s</strong>: work → works, play → plays</li>
<li>Add <strong>-es</strong> after -s, -sh, -ch, -x, -z: watch → watches, fix → fixes</li>
<li>Change <strong>-y</strong> to <strong>-ies</strong>: study → studies, cry → cries</li>
<li>Add <strong>-es</strong> after -o: go → goes, do → does</li>
<li>Irregular: have → has, be → is, do → does</li>
</ul>
                ''',
                'usage_rules': [
                    'Use -s/-es for he/she/it',
                    'Use don"t for I/you/we/they negatives',
                    'Use doesn"t for he/she/it negatives',
                    'Use do for I/you/we/they questions',
                    'Use does for he/she/it questions'
                ],
                'time_markers': [
                    'always', 'usually', 'often', 'sometimes', 'rarely', 'never',
                    'every day', 'every week', 'on Mondays', 'in the morning'
                ],
                'common_mistakes': [
                    'Forgetting -s/-es for he/she/it',
                    'Using "don"t" with he/she/it',
                    'Adding -s in questions',
                    'Double negatives'
                ],
                'examples': [
                    'I work in an office.',
                    'She speaks three languages.',
                    'They play tennis on weekends.',
                    'He doesn"t like spicy food.',
                    'Do you understand?',
                    'Does she have a car?'
                ],
                'duration_minutes': 20,
                'icon': '⏰'
            },
            {
                'title': 'Articles (a, an, the)',
                'category': 'articles',
                'difficulty': 2,
                'description': 'Learn when to use a, an, and the.',
                'explanation': '''
<h3>Types of Articles</h3>
<p><strong>Indefinite Articles:</strong> a, an (for general things)</p>
<p><strong>Definite Article:</strong> the (for specific things)</p>

<h3>Indefinite Articles: a vs an</h3>
<p>Use <strong>a</strong> before consonant sounds:</p>
<ul>
<li>a book, a car, a house</li>
<li>a university (y-sound)</li>
<li>a one-dollar bill (w-sound)</li>
</ul>

<p>Use <strong>an</strong> before vowel sounds:</p>
<ul>
<li>an apple, an egg, an umbrella</li>
<li>an hour (h is silent)</li>
<li>an MBA (M-sound)</li>
</ul>

<h3>Definite Article: the</h3>
<p>Use <strong>the</strong> for:</p>
<ul>
<li>Specific items: <strong>The</strong> book on the table</li>
<li>Unique items: <strong>the</strong> sun, <strong>the</strong> moon</li>
<li>Previously mentioned items</li>
<li>Superlatives: <strong>the</strong> biggest, <strong>the</strong> best</li>
</ul>
                ''',
                'form_text': '''
<h3>Rules Summary</h3>
<table class="table">
<tr><th>When to Use</th><th>Article</th><th>Example</th></tr>
<tr><td>General, singular, countable</td><td>a/an</td><td>I saw a dog.</td></tr>
<tr><td>Specific, mentioned before</td><td>the</td><td>The dog was big.</td></tr>
<tr><td>General, plural</td><td>no article</td><td>Dogs are friendly.</td></tr>
<tr><td>General, uncountable</td><td>no article</td><td>I like water.</td></tr>
</table>
                ''',
                'usage_rules': [
                    'Use "a" before consonant sounds',
                    'Use "an" before vowel sounds',
                    'Use "the" for specific items',
                    'Use "the" with superlatives',
                    'No article for general plurals and uncountables'
                ],
                'time_markers': [],
                'common_mistakes': [
                    'Using "a" with vowel sounds',
                    'Using "an" with consonant sounds',
                    'Using "the" with general plurals',
                    'Forgetting "the" with specific items'
                ],
                'examples': [
                    'I have a cat.',
                    'She is an engineer.',
                    'The cat is sleeping.',
                    'I read books every day.',
                    'Water is essential for life.',
                    'The Earth revolves around the Sun.'
                ],
                'duration_minutes': 15,
                'icon': '📖'
            },
            {
                'title': 'Plural Nouns',
                'category': 'nouns',
                'difficulty': 1,
                'description': 'Learn how to make nouns plural.',
                'explanation': '''
<h3>Regular Plurals</h3>
<p>Most nouns add <strong>-s</strong>:</p>
<ul>
<li>book → books</li>
<li>car → cars</li>
<li>pen → pens</li>
</ul>

<h3>Spelling Rules</h3>
<p>Add <strong>-es</strong> after:</p>
<ul>
<li>-s, -sh, -ch, -x, -z: box → boxes, watch → watches</li>
<li>-consonant + y: baby → babies, city → cities</li>
<li>-vowel + y: boy → boys, day → days</li>
<li>-f or -fe: leaf → leaves, knife → knives</li>
</ul>

<h3>Irregular Plurals</h3>
<p>Some nouns have irregular plural forms:</p>
<ul>
<li>man → men, woman → women</li>
<li>child → children</li>
<li>person → people</li>
<li>foot → feet, tooth → teeth</li>
<li>mouse → mice</li>
<li>sheep → sheep, deer → deer</li>
</ul>
                ''',
                'form_text': '''
<h3>Plural Formation Rules</h3>
<ol>
<li><strong>Regular:</strong> Add -s (cat → cats)</li>
<li><strong>-s, -sh, -ch, -x, -z:</strong> Add -es (box → boxes)</li>
<li><strong>-consonant + y:</strong> Change y to -ies (baby → babies)</li>
<li><strong>-f/-fe:</strong> Change to -ves (leaf → leaves)</li>
<li><strong>Irregular:</strong> Memorize (man → men)</li>
<li><strong>Same:</strong> No change (sheep → sheep)</li>
</ol>
                ''',
                'usage_rules': [
                    'Most nouns: add -s',
                    'Words ending in s/sh/ch/x/z: add -es',
                    'Words ending in consonant + y: change y to ies',
                    'Some words are irregular',
                    'Some words don"t change'
                ],
                'time_markers': [],
                'common_mistakes': [
                    'Adding -s to irregular nouns',
                    'Wrong spelling changes',
                    'Forgetting irregular forms',
                    'Confusing regular and irregular rules'
                ],
                'examples': [
                    'I have two cats.',
                    'Children like toys.',
                    'The boxes are heavy.',
                    'Women often multitask.',
                    'Sheep eat grass.',
                    'Leaves fall in autumn.'
                ],
                'duration_minutes': 15,
                'icon': '🔢'
            }
        ]

        # Create A1 topics and exercises
        for topic_data in a1_topics:
            topic = GrammarTopic.objects.create(
                title=topic_data['title'],
                slug=slugify(topic_data['title']),
                level='A1',
                category=topic_data['category'],
                difficulty=topic_data['difficulty'],
                description=topic_data['description'],
                explanation=topic_data['explanation'],
                form_text=topic_data['form_text'],
                usage_rules=topic_data['usage_rules'],
                time_markers=topic_data['time_markers'],
                common_mistakes=topic_data['common_mistakes'],
                examples=topic_data['examples'],
                duration_minutes=topic_data['duration_minutes'],
                icon=topic_data['icon'],
                order=len(GrammarTopic.objects.filter(level='A1')) + 1
            )
            
            # Create exercises for each topic
            self.create_exercises_for_topic(topic, topic_data['title'])
        
        # A2 Level Topics
        a2_topics = [
            {
                'title': 'Present Continuous',
                'category': 'tenses',
                'difficulty': 3,
                'description': 'Learn present continuous for actions happening now.',
                'explanation': '''
<h3>When to Use Present Continuous</h3>
<p>We use Present Continuous for:</p>
<ul>
<li><strong>Actions happening now:</strong> I am studying English.</li>
<li><strong>Temporary situations:</strong> She is living with friends.</li>
<li><strong>Future arrangements:</strong> We are meeting tomorrow.</li>
<li><strong>Trends and changes:</strong> The climate is getting warmer.</li>
<li><strong>Annoying habits:</strong> He is always complaining.</li>
</ul>

<h3>Form</h3>
<p><strong>Positive:</strong> Subject + am/is/are + verb-ing</p>
<p><strong>Negative:</strong> Subject + am/is/are + not + verb-ing</p>
<p><strong>Question:</strong> Am/Is/Are + Subject + verb-ing?</p>

<h3>Spelling -ing Rules</h3>
<ul>
<li>Most verbs: add -ing (work → working)</li>
<li>-e: remove -e, add -ing (make → making)</li>
<li>-ie: change to -ying (lie → lying)</li>
<li>Short vowel + consonant: double consonant (sit → sitting)</li>
</ul>
                ''',
                'form_text': '''
<h3>Present Continuous Structure</h3>
<table class="table">
<tr><th>Form</th><th>Structure</th><th>Example</th></tr>
<tr><td>Positive</td><td>Subject + am/is/are + verb-ing</td><td>I am working.</td></tr>
<tr><td>Negative</td><td>Subject + am/is/are + not + verb-ing</td><td>She isn"t sleeping.</td></tr>
<tr><td>Question</td><td>Am/Is/Are + Subject + verb-ing?</td><td>Are they coming?</td></tr>
</table>
                ''',
                'usage_rules': [
                    'Use for actions happening now',
                    'Use for temporary situations',
                    'Use for future plans',
                    'Use with time expressions: now, at the moment'
                ],
                'time_markers': ['now', 'at the moment', 'right now', 'currently', 'today'],
                'common_mistakes': [
                    'Using present simple for actions happening now',
                    'Wrong -ing spelling',
                    'Forgetting am/is/are',
                    'Using with stative verbs'
                ],
                'examples': [
                    'I am reading a book now.',
                    'She is working from home today.',
                    'They are playing football.',
                    'What are you doing?',
                    'He isn"t watching TV.',
                    'We are learning English.'
                ],
                'duration_minutes': 20,
                'icon': '🔄'
            },
            {
                'title': 'Past Simple',
                'category': 'tenses',
                'difficulty': 3,
                'description': 'Learn past simple tense for completed actions in the past.',
                'explanation': '''
<h3>When to Use Past Simple</h3>
<p>We use Past Simple for:</p>
<ul>
<li><strong>Completed actions:</strong> I visited Paris last year.</li>
<li><strong>Past habits:</strong> We played outside every day.</li>
<li><strong>Sequential actions:</strong> I woke up, brushed my teeth, and left.</li>
<li><strong>Specific past times:</strong> She called me yesterday.</li>
</ul>

<h3>Regular Verbs</h3>
<p>Add <strong>-ed</strong> to the base verb:</p>
<ul>
<li>work → worked</li>
<li>play → played</li>
<li>study → studied</li>
</ul>

<h3>Irregular Verbs</h3>
<p>Memorize these common irregular verbs:</p>
<ul>
<li>go → went, come → came</li>
<li>see → saw, eat → ate</li>
<li>take → took, make → made</li>
<li>have → had, be → was/were</li>
</ul>
                ''',
                'form_text': '''
<h3>Past Simple Structure</h3>
<table class="table">
<tr><th>Form</th><th>Structure</th><th>Example</th></tr>
<tr><td>Positive</td><td>Subject + past verb</td><td>I worked.</td></tr>
<tr><td>Negative</td><td>Subject + didn"t + base verb</td><td>She didn"t come.</td></tr>
<tr><td>Question</td><td>Did + Subject + base verb?</td><td>Did they arrive?</td></tr>
</table>

<h3>Regular Verb -ed Rules</h3>
<ul>
<li>Most verbs: add -ed</li>
<li>-e: add -d (like → liked)</li>
<li>-consonant + y: change to -ied (study → studied)</li>
<li>Short vowel + consonant: double consonant (stop → stopped)</li>
</ul>
                ''',
                'usage_rules': [
                    'Use for completed past actions',
                    'Use with specific past time words',
                    'Use didn"t for all negatives',
                    'Use did for all questions',
                    'Use base verb after didn"t/did'
                ],
                'time_markers': [
                    'yesterday', 'last week', 'last month', 'last year',
                    'ago', 'in 1999', 'this morning'
                ],
                'common_mistakes': [
                    'Using past tense after didn"t',
                    'Forgetting -ed for regular verbs',
                    'Wrong irregular forms',
                    'Using present tense for past events'
                ],
                'examples': [
                    'I watched a movie yesterday.',
                    'She went to the store.',
                    'They didn"t finish their homework.',
                    'Did you see the game?',
                    'He studied hard for the test.',
                    'We visited our grandparents last week.'
                ],
                'duration_minutes': 25,
                'icon': '📅'
            }
        ]

        # Create A2 topics and exercises
        for topic_data in a2_topics:
            topic = GrammarTopic.objects.create(
                title=topic_data['title'],
                slug=slugify(topic_data['title']),
                level='A2',
                category=topic_data['category'],
                difficulty=topic_data['difficulty'],
                description=topic_data['description'],
                explanation=topic_data['explanation'],
                form_text=topic_data['form_text'],
                usage_rules=topic_data['usage_rules'],
                time_markers=topic_data['time_markers'],
                common_mistakes=topic_data['common_mistakes'],
                examples=topic_data['examples'],
                duration_minutes=topic_data['duration_minutes'],
                icon=topic_data['icon'],
                order=len(GrammarTopic.objects.filter(level='A2')) + 1
            )
            
            self.create_exercises_for_topic(topic, topic_data['title'])

        # B1 Level Topics
        b1_topics = [
            {
                'title': 'Present Perfect',
                'category': 'tenses',
                'difficulty': 5,
                'description': 'Learn present perfect for past actions with present relevance.',
                'explanation': '''
<h3>When to Use Present Perfect</h3>
<p>We use Present Perfect for:</p>
<ul>
<li><strong>Life experiences:</strong> I have been to Japan.</li>
<li><strong>Recent past actions:</strong> She has just arrived.</li>
<li><strong>Actions with present results:</strong> I have lost my keys.</li>
<li><strong>Unfinished time periods:</strong> We have worked hard this week.</li>
</ul>

<h3>Form</h3>
<p><strong>Positive:</strong> Subject + have/has + past participle</p>
<p><strong>Negative:</strong> Subject + haven"t/hasn"t + past participle</p>
<p><strong>Question:</strong> Have/Has + Subject + past participle?</p>

<h3>Present Perfect vs Past Simple</h3>
<p><strong>Present Perfect:</strong> I have lived here for 5 years (still live here)</p>
<p><strong>Past Simple:</strong> I lived there for 5 years (don"t live there now)</p>
                ''',
                'form_text': '''
<h3>Present Perfect Structure</h3>
<table class="table">
<tr><th>Subject</th><th>Auxiliary</th><th>Past Participle</th></tr>
<tr><td>I/You/We/They</td><td>have</td><td>seen, eaten, gone</td></tr>
<tr><td>He/She/It</td><td>has</td><td>seen, eaten, gone</td></tr>
</table>

<h3>Common Past Participles</h3>
<ul>
<li>Regular: watched, studied, worked</li>
<li>Irregular: seen, eaten, gone, taken, made</li>
</ul>
                ''',
                'usage_rules': [
                    'Use have with I/you/we/they',
                    'Use has with he/she/it',
                    'Use for life experiences',
                    'Use with unfinished time words'
                ],
                'time_markers': [
                    'ever', 'never', 'just', 'already', 'yet',
                    'for', 'since', 'this week', 'today'
                ],
                'common_mistakes': [
                    'Using past simple instead of past participle',
                    'Confusing have/has',
                    'Using with specific past times',
                    'Wrong past participle forms'
                ],
                'examples': [
                    'I have seen this movie before.',
                    'She has finished her work.',
                    'They haven"t arrived yet.',
                    'Have you ever been abroad?',
                    'We have lived here since 2010.',
                    'He has just left.'
                ],
                'duration_minutes': 30,
                'icon': '✅'
            }
        ]

        # Create B1 topics and exercises
        for topic_data in b1_topics:
            topic = GrammarTopic.objects.create(
                title=topic_data['title'],
                slug=slugify(topic_data['title']),
                level='B1',
                category=topic_data['category'],
                difficulty=topic_data['difficulty'],
                description=topic_data['description'],
                explanation=topic_data['explanation'],
                form_text=topic_data['form_text'],
                usage_rules=topic_data['usage_rules'],
                time_markers=topic_data['time_markers'],
                common_mistakes=topic_data['common_mistakes'],
                examples=topic_data['examples'],
                duration_minutes=topic_data['duration_minutes'],
                icon=topic_data['icon'],
                order=len(GrammarTopic.objects.filter(level='B1')) + 1
            )
            
            self.create_exercises_for_topic(topic, topic_data['title'])

        self.stdout.write(
            self.style.SUCCESS(f'Successfully created grammar topics and exercises!')
        )

    def create_exercises_for_topic(self, topic, topic_title):
        """Create sample exercises for a topic."""
        exercises = []
        
        if 'To Be' in topic_title:
            exercises = [
                {
                    'type': 'fill_blank',
                    'question': 'I _____ a student.',
                    'options': None,
                    'answer': 'am',
                    'explanation': 'Use "am" with "I".',
                    'hint': 'Think about the subject pronoun.'
                },
                {
                    'type': 'multiple_choice',
                    'question': 'She _____ from Spain.',
                    'options': ['am', 'is', 'are', 'be'],
                    'answer': 'is',
                    'explanation': 'Use "is" with "she".',
                    'hint': 'She is a third person singular pronoun.'
                },
                {
                    'type': 'correct_mistake',
                    'question': 'They is happy.',
                    'options': None,
                    'answer': 'They are happy.',
                    'explanation': 'Use "are" with "they", not "is".',
                    'hint': 'Check the subject pronoun.'
                }
            ]
        elif 'Present Simple' in topic_title:
            exercises = [
                {
                    'type': 'fill_blank',
                    'question': 'She _____ English very well.',
                    'options': None,
                    'answer': 'speaks',
                    'explanation': 'Add -s for third person singular.',
                    'hint': 'Remember the -s rule for he/she/it.'
                },
                {
                    'type': 'multiple_choice',
                    'question': 'They _____ football every weekend.',
                    'options': ['play', 'plays', 'playing', 'played'],
                    'answer': 'play',
                    'explanation': 'Use base form for they/you/we/I.',
                    'hint': 'Don"t add -s for "they".'
                },
                {
                    'type': 'correct_mistake',
                    'question': 'He don\'t like coffee.',
                    'options': None,
                    'answer': 'He doesn\'t like coffee.',
                    'explanation': 'Use "doesn\'t" for third person singular negative.',
                    'hint': 'Check the negative form for he/she/it.'
                }
            ]
        elif 'Articles' in topic_title:
            exercises = [
                {
                    'type': 'fill_blank',
                    'question': 'I saw _____ cat in the garden.',
                    'options': None,
                    'answer': 'a',
                    'explanation': 'Use "a" before consonant sounds.',
                    'hint': 'Listen to the sound after the article.'
                },
                {
                    'type': 'multiple_choice',
                    'question': 'She is _____ engineer.',
                    'options': ['a', 'an', 'the', 'no article'],
                    'answer': 'an',
                    'explanation': 'Use "an" before vowel sounds.',
                    'hint': 'Engineer starts with a vowel sound.'
                }
            ]
        else:
            # Generic exercises for other topics
            exercises = [
                {
                    'type': 'fill_blank',
                    'question': 'This is a practice sentence for _____.',
                    'options': None,
                    'answer': topic_title.lower(),
                    'explanation': f'This relates to {topic_title}.',
                    'hint': f'Think about {topic_title}.'
                },
                {
                    'type': 'multiple_choice',
                    'question': f'What is {topic_title} about?',
                    'options': ['Grammar', 'Vocabulary', 'Pronunciation', 'Reading'],
                    'answer': 'Grammar',
                    'explanation': f'{topic_title} is a grammar topic.',
                    'hint': 'Consider the category of this topic.'
                }
            ]
        
        # Create exercises in database
        for i, exercise_data in enumerate(exercises):
            GrammarExercise.objects.create(
                topic=topic,
                exercise_type=exercise_data['type'],
                question_text=exercise_data['question'],
                options=exercise_data['options'],
                correct_answer=exercise_data['answer'],
                explanation=exercise_data['explanation'],
                hint=exercise_data['hint'],
                order=i + 1,
                points=10
            )
        
        # Update exercise count
        topic.exercise_count = len(exercises)
        topic.save()
