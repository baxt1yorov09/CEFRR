#!/usr/bin/env python3
"""
Sample tests and assessments data for CEFR English Learning Platform
Contains structured tests for all CEFR levels with various question types
"""

TEST_CATEGORIES = [
    {
        "name": "Grammar Test",
        "description": "Test your grammar knowledge",
        "icon": "grammar",
        "color": "#3B82F6"
    },
    {
        "name": "Vocabulary Test",
        "description": "Test your vocabulary skills",
        "icon": "book",
        "color": "#10B981"
    },
    {
        "name": "Reading Comprehension",
        "description": "Test your reading understanding",
        "icon": "reading",
        "color": "#F59E0B"
    },
    {
        "name": "Listening Test",
        "description": "Test your listening skills",
        "icon": "headphones",
        "color": "#8B5CF6"
    },
    {
        "name": "Writing Assessment",
        "description": "Test your writing abilities",
        "icon": "pen",
        "color": "#EF4444"
    },
    {
        "name": "Speaking Test",
        "description": "Test your speaking skills",
        "icon": "microphone",
        "color": "#06B6D4"
    },
    {
        "name": "Full CEFR Assessment",
        "description": "Complete assessment for CEFR level",
        "icon": "test",
        "color": "#84CC16"
    }
]

TESTS_DATA = {
    "A1": [
        {
            "title": "A1 Grammar Basics Test",
            "description": "Test your understanding of basic English grammar",
            "level": "A1",
            "category": "Grammar Test",
            "duration_minutes": 20,
            "total_points": 100,
            "passing_score": 70,
            "instructions": """Read each question carefully and choose the best answer. This test covers:
- The verb 'to be'
- Present simple tense
- Basic question formation
- Personal pronouns
- Prepositions of place""",
            "questions": [
                {
                    "question_text": "I _____ a student.",
                    "question_type": "multiple_choice",
                    "options": ["am", "is", "are", "be"],
                    "correct_answer": "am",
                    "explanation": "With 'I', we use 'am' in present simple.",
                    "points": 10,
                    "difficulty": 1
                },
                {
                    "question_text": "She _____ from Spain.",
                    "question_type": "multiple_choice",
                    "options": ["am", "is", "are", "be"],
                    "correct_answer": "is",
                    "explanation": "With 'she', we use 'is' in present simple.",
                    "points": 10,
                    "difficulty": 1
                },
                {
                    "question_text": "They _____ in the classroom.",
                    "question_type": "multiple_choice",
                    "options": ["am", "is", "are", "be"],
                    "correct_answer": "are",
                    "explanation": "With 'they', we use 'are' in present simple.",
                    "points": 10,
                    "difficulty": 1
                },
                {
                    "question_text": "_____ you from England?",
                    "question_type": "multiple_choice",
                    "options": ["Am", "Is", "Are", "Be"],
                    "correct_answer": "Are",
                    "explanation": "For questions with 'you', we use 'Are' at the beginning.",
                    "points": 10,
                    "difficulty": 2
                },
                {
                    "question_text": "The book is _____ the table.",
                    "question_type": "multiple_choice",
                    "options": ["in", "on", "at", "under"],
                    "correct_answer": "on",
                    "explanation": "We use 'on' for surfaces.",
                    "points": 10,
                    "difficulty": 2
                },
                {
                    "question_text": "I have two _____.",
                    "question_type": "multiple_choice",
                    "options": ["sister", "sisters", "sisteres", "sisterrs"],
                    "correct_answer": "sisters",
                    "explanation": "For plural, we usually add 's'.",
                    "points": 10,
                    "difficulty": 1
                },
                {
                    "question_text": "My name _____ John.",
                    "question_type": "fill_blank",
                    "correct_answer": "is",
                    "explanation": "With name, we use 'is'.",
                    "points": 10,
                    "difficulty": 1
                },
                {
                    "question_text": "We are students. (negative)",
                    "question_type": "fill_blank",
                    "correct_answer": "are not",
                    "explanation": "Negative form: are + not.",
                    "points": 10,
                    "difficulty": 2
                },
                {
                    "question_text": "He plays football. (question)",
                    "question_type": "fill_blank",
                    "correct_answer": "Does he play",
                    "explanation": "Question form: Does + subject + base verb.",
                    "points": 10,
                    "difficulty": 3
                },
                {
                    "question_text": "I like coffee. (she)",
                    "question_type": "fill_blank",
                    "correct_answer": "She likes",
                    "explanation": "With 'she', add 's' to the verb.",
                    "points": 10,
                    "difficulty": 2
                }
            ],
            "is_premium": False,
            "coin_price": 0,
            "attempts_allowed": 3,
            "time_limit_minutes": 20
        },
        {
            "title": "A1 Vocabulary Test",
            "description": "Test your basic English vocabulary",
            "level": "A1",
            "category": "Vocabulary Test",
            "duration_minutes": 15,
            "total_points": 80,
            "passing_score": 65,
            "instructions": """Choose the correct word for each definition. This test covers:
- Basic objects
- Family members
- Common verbs
- Numbers and colors
- Food and drinks""",
            "questions": [
                {
                    "question_text": "A male parent is your _____.",
                    "question_type": "multiple_choice",
                    "options": ["mother", "father", "brother", "sister"],
                    "correct_answer": "father",
                    "explanation": "Father = male parent.",
                    "points": 8,
                    "difficulty": 1
                },
                {
                    "question_text": "You read this to get information.",
                    "question_type": "multiple_choice",
                    "options": ["book", "table", "chair", "pen"],
                    "correct_answer": "book",
                    "explanation": "A book contains text to read.",
                    "points": 8,
                    "difficulty": 1
                },
                {
                    "question_text": "The color of grass is _____.",
                    "question_type": "multiple_choice",
                    "options": ["red", "blue", "green", "yellow"],
                    "correct_answer": "green",
                    "explanation": "Grass is typically green.",
                    "points": 8,
                    "difficulty": 1
                },
                {
                    "question_text": "Seven + three = _____.",
                    "question_type": "multiple_choice",
                    "options": ["eight", "nine", "ten", "eleven"],
                    "correct_answer": "ten",
                    "explanation": "7 + 3 = 10.",
                    "points": 8,
                    "difficulty": 1
                },
                {
                    "question_text": "You drink this when you're thirsty.",
                    "question_type": "multiple_choice",
                    "options": ["bread", "water", "meat", "rice"],
                    "correct_answer": "water",
                    "explanation": "Water is for drinking.",
                    "points": 8,
                    "difficulty": 1
                },
                {
                    "question_text": "Match the word with its picture: [Image of a house]",
                    "question_type": "image_selection",
                    "options": ["house", "car", "tree", "dog"],
                    "correct_answer": "house",
                    "explanation": "The picture shows a house.",
                    "points": 8,
                    "difficulty": 1
                },
                {
                    "question_text": "Opposite of 'big' is _____.",
                    "question_type": "fill_blank",
                    "correct_answer": "small",
                    "explanation": "Small is the opposite of big.",
                    "points": 8,
                    "difficulty": 2
                },
                {
                    "question_text": "I _____ to music every day.",
                    "question_type": "fill_blank",
                    "correct_answer": "listen",
                    "explanation": "You listen to music.",
                    "points": 8,
                    "difficulty": 1
                },
                {
                    "question_text": "Monday, Tuesday, _____",
                    "question_type": "fill_blank",
                    "correct_answer": "Wednesday",
                    "explanation": "Days of the week in order.",
                    "points": 8,
                    "difficulty": 2
                },
                {
                    "question_text": "A baby says 'mama' and _____.",
                    "question_type": "fill_blank",
                    "correct_answer": "dada",
                    "explanation": "Babies typically say 'mama' and 'dada'.",
                    "points": 8,
                    "difficulty": 2
                }
            ],
            "is_premium": False,
            "coin_price": 0,
            "attempts_allowed": 3,
            "time_limit_minutes": 15
        }
    ],
    
    "A2": [
        {
            "title": "A2 Present Tenses Test",
            "description": "Test your knowledge of present simple and present continuous",
            "level": "A2",
            "category": "Grammar Test",
            "duration_minutes": 25,
            "total_points": 100,
            "passing_score": 70,
            "instructions": """This test covers:
- Present simple vs present continuous
- Adverbs of frequency
- Signal words
- Question formation""",
            "questions": [
                {
                    "question_text": "I usually _____ (work) from 9 to 5.",
                    "question_type": "fill_blank",
                    "correct_answer": "work",
                    "explanation": "Usually = present simple habit.",
                    "points": 10,
                    "difficulty": 2
                },
                {
                    "question_text": "Look! It _____ (rain) now.",
                    "question_type": "fill_blank",
                    "correct_answer": "is raining",
                    "explanation": "Look! = present continuous happening now.",
                    "points": 10,
                    "difficulty": 2
                },
                {
                    "question_text": "She _____ (study) French this year.",
                    "question_type": "fill_blank",
                    "correct_answer": "is studying",
                    "explanation": "This year = temporary situation = present continuous.",
                    "points": 10,
                    "difficulty": 3
                },
                {
                    "question_text": "They _____ (go) to the gym on Mondays.",
                    "question_type": "fill_blank",
                    "correct_answer": "go",
                    "explanation": "On Mondays = routine = present simple.",
                    "points": 10,
                    "difficulty": 2
                },
                {
                    "question_text": "We _____ (have) dinner right now.",
                    "question_type": "fill_blank",
                    "correct_answer": "are having",
                    "explanation": "Right now = present continuous.",
                    "points": 10,
                    "difficulty": 2
                },
                {
                    "question_text": "He _____ (not like) coffee.",
                    "question_type": "multiple_choice",
                    "options": ["don't like", "doesn't like", "isn't liking", "not like"],
                    "correct_answer": "doesn't like",
                    "explanation": "Present simple negative with 'he' = doesn't + base verb.",
                    "points": 10,
                    "difficulty": 2
                },
                {
                    "question_text": "_____ you watching TV now?",
                    "question_type": "multiple_choice",
                    "options": ["Do", "Does", "Are", "Is"],
                    "correct_answer": "Are",
                    "explanation": "Present continuous question with 'you' = Are + subject + -ing.",
                    "points": 10,
                    "difficulty": 2
                },
                {
                    "question_text": "I always _____ (get up) early.",
                    "question_type": "fill_blank",
                    "correct_answer": "get up",
                    "explanation": "Always = present simple.",
                    "points": 10,
                    "difficulty": 1
                },
                {
                    "question_text": "They are playing football. They usually play football on Sundays.",
                    "question_type": "true_false",
                    "correct_answer": "True",
                    "explanation": "The sentence describes a regular activity.",
                    "points": 10,
                    "difficulty": 2
                },
                {
                    "question_text": "She is reading a book. She reads books every day.",
                    "question_type": "true_false",
                    "correct_answer": "True",
                    "explanation": "Both sentences can be correct - one is happening now, one is a habit.",
                    "points": 10,
                    "difficulty": 3
                }
            ],
            "is_premium": True,
            "coin_price": 25,
            "attempts_allowed": 3,
            "time_limit_minutes": 25
        }
    ],
    
    "B1": [
        {
            "title": "B1 Conditionals Test",
            "description": "Test your understanding of first and second conditionals",
            "level": "B1",
            "category": "Grammar Test",
            "duration_minutes": 30,
            "total_points": 100,
            "passing_score": 75,
            "instructions": """This test covers:
- First conditional (real possibilities)
- Second conditional (hypothetical situations)
- Mixed conditionals
- Using 'unless' and 'if'""",
            "questions": [
                {
                    "question_text": "If I _____ (have) more time, I would learn Spanish.",
                    "question_type": "fill_blank",
                    "correct_answer": "had",
                    "explanation": "Second conditional: If + past simple, would + base verb.",
                    "points": 12,
                    "difficulty": 3
                },
                {
                    "question_text": "If you _____ (not hurry), you'll miss the train.",
                    "question_type": "fill_blank",
                    "correct_answer": "don't hurry",
                    "explanation": "First conditional: If + present simple, will + base verb.",
                    "points": 12,
                    "difficulty": 2
                },
                {
                    "question_text": "If I were rich, I _____ (buy) a house by the sea.",
                    "question_type": "fill_blank",
                    "correct_answer": "would buy",
                    "explanation": "Second conditional result clause.",
                    "points": 12,
                    "difficulty": 3
                },
                {
                    "question_text": "If she studies hard, she _____ (pass) the test.",
                    "question_type": "fill_blank",
                    "correct_answer": "will pass",
                    "explanation": "First conditional result clause.",
                    "points": 12,
                    "difficulty": 2
                },
                {
                    "question_text": "Unless it _____ (rain), we'll have a picnic.",
                    "question_type": "fill_blank",
                    "correct_answer": "rains",
                    "explanation": "Unless = if not, so use present simple.",
                    "points": 12,
                    "difficulty": 3
                },
                {
                    "question_text": "If I _____ you, I would apologize.",
                    "question_type": "multiple_choice",
                    "options": ["am", "was", "were", "be"],
                    "correct_answer": "were",
                    "explanation": "Second conditional with 'I' traditionally uses 'were'.",
                    "points": 12,
                    "difficulty": 3
                },
                {
                    "question_text": "If the weather is nice tomorrow, we _____ go to the beach.",
                    "question_type": "multiple_choice",
                    "options": ["will", "would", "are going to", "might"],
                    "correct_answer": "will",
                    "explanation": "First conditional with 'will'.",
                    "points": 12,
                    "difficulty": 2
                },
                {
                    "question_text": "If I had studied harder, I would have passed the exam.",
                    "question_type": "true_false",
                    "correct_answer": "False",
                    "explanation": "This is a third conditional sentence, not covered in B1.",
                    "points": 8,
                    "difficulty": 4
                },
                {
                    "question_text": "If I were the president, I will help poor people.",
                    "question_type": "error_correction",
                    "correct_answer": "If I were the president, I would help poor people.",
                    "explanation": "Second conditional needs 'would', not 'will'.",
                    "points": 8,
                    "difficulty": 3
                },
                {
                    "question_text": "Complete: If you study hard, you _____ good grades.",
                    "question_type": "fill_blank",
                    "correct_answer": "will get",
                    "explanation": "First conditional result.",
                    "points": 10,
                    "difficulty": 2
                }
            ],
            "is_premium": True,
            "coin_price": 50,
            "attempts_allowed": 3,
            "time_limit_minutes": 30
        }
    ],
    
    "B2": [
        {
            "title": "B2 Advanced Grammar Test",
            "description": "Test your knowledge of complex grammar structures",
            "level": "B2",
            "category": "Grammar Test",
            "duration_minutes": 40,
            "total_points": 120,
            "passing_score": 80,
            "instructions": """This test covers:
- All conditionals (0, 1, 2, 3)
- Passive voice
- Reported speech
- Modal verbs in past
- Perfect tenses""",
            "questions": [
                {
                    "question_text": "If I _____ (study) harder, I would have passed the exam.",
                    "question_type": "fill_blank",
                    "correct_answer": "had studied",
                    "explanation": "Third conditional: If + past perfect, would have + past participle.",
                    "points": 15,
                    "difficulty": 4
                },
                {
                    "question_text": "The report _____ (write) by our team last week.",
                    "question_type": "fill_blank",
                    "correct_answer": "was written",
                    "explanation": "Passive voice past simple: was/were + past participle.",
                    "points": 12,
                    "difficulty": 3
                },
                {
                    "question_text": "She said, 'I am tired.' → She said that she _____ tired.",
                    "question_type": "fill_blank",
                    "correct_answer": "was",
                    "explanation": "Reported speech: am → was, I → she.",
                    "points": 12,
                    "difficulty": 3
                },
                {
                    "question_text": "You should _____ (finish) your homework yesterday.",
                    "question_type": "fill_blank",
                    "correct_answer": "have finished",
                    "explanation": "Modal perfect for past criticism: should have + past participle.",
                    "points": 12,
                    "difficulty": 4
                },
                {
                    "question_text": "By the time we arrived, they _____ (already leave).",
                    "question_type": "fill_blank",
                    "correct_answer": "had already left",
                    "explanation": "Past perfect for earlier action: had + past participle.",
                    "points": 12,
                    "difficulty": 3
                },
                {
                    "question_text": "I wish I _____ (know) about the meeting earlier.",
                    "question_type": "fill_blank",
                    "correct_answer": "had known",
                    "explanation": "Wish + past perfect for regrets about past.",
                    "points": 12,
                    "difficulty": 4
                },
                {
                    "question_text": "The bridge _____ (build) next year.",
                    "question_type": "multiple_choice",
                    "options": ["will be built", "will build", "is built", "builds"],
                    "correct_answer": "will be built",
                    "explanation": "Future passive: will be + past participle.",
                    "points": 12,
                    "difficulty": 3
                },
                {
                    "question_text": "He might have _____ (forget) about the appointment.",
                    "question_type": "fill_blank",
                    "correct_answer": "forgotten",
                    "explanation": "Modal perfect: might have + past participle.",
                    "points": 12,
                    "difficulty": 3
                },
                {
                    "question_text": "If I had known, I would come.",
                    "question_type": "error_correction",
                    "correct_answer": "If I had known, I would have come.",
                    "explanation": "Third conditional needs 'would have + past participle'.",
                    "points": 11,
                    "difficulty": 4
                },
                {
                    "question_text": "The project is being _____ by the engineering team.",
                    "question_type": "fill_blank",
                    "correct_answer": "developed",
                    "explanation": "Present passive continuous: is being + past participle.",
                    "points": 10,
                    "difficulty": 3
                }
            ],
            "is_premium": True,
            "coin_price": 75,
            "attempts_allowed": 3,
            "time_limit_minutes": 40
        }
    ],
    
    "C1": [
        {
            "title": "C1 Proficiency Grammar Test",
            "description": "Advanced grammar for proficient users",
            "level": "C1",
            "category": "Grammar Test",
            "duration_minutes": 45,
            "total_points": 150,
            "passing_score": 85,
            "instructions": """This test covers:
- Inversion
- Subjunctive mood
- Complex conditionals
- Advanced passive structures
- Emphatic structures""",
            "questions": [
                {
                    "question_text": "Not only _____ (he/completed) the project, but he also exceeded expectations.",
                    "question_type": "fill_blank",
                    "correct_answer": "did he complete",
                    "explanation": "Inversion with 'Not only': auxiliary + subject + base verb.",
                    "points": 18,
                    "difficulty": 5
                },
                {
                    "question_text": "I demand that he _____ (be) present at the meeting.",
                    "question_type": "fill_blank",
                    "correct_answer": "be",
                    "explanation": "Subjunctive mood: that + subject + base verb.",
                    "points": 15,
                    "difficulty": 4
                },
                {
                    "question_text": "Had I known earlier, I _____ (take) different action.",
                    "question_type": "fill_blank",
                    "correct_answer": "would have taken",
                    "explanation": "Inverted third conditional: Had + subject + past participle.",
                    "points": 18,
                    "difficulty": 5
                },
                {
                    "question_text": "The proposal is believed _____ (consider) by the committee tomorrow.",
                    "question_type": "fill_blank",
                    "correct_answer": "to be considered",
                    "explanation": "Passive with infinitive: is believed + to be + past participle.",
                    "points": 15,
                    "difficulty": 4
                },
                {
                    "question_text": "It is high time you _____ (start) taking responsibility.",
                    "question_type": "fill_blank",
                    "correct_answer": "started",
                    "explanation": "Fixed expression: It's time + subject + past simple.",
                    "points": 15,
                    "difficulty": 4
                },
                {
                    "question_text": "Little _____ (she/know) about the consequences.",
                    "question_type": "fill_blank",
                    "correct_answer": "did she know",
                    "explanation": "Inversion with negative adverbs: auxiliary + subject + verb.",
                    "points": 15,
                    "difficulty": 5
                },
                {
                    "question_text": "The CEO was seen _____ (enter) the building at 9 AM.",
                    "question_type": "fill_blank",
                    "correct_answer": "to enter",
                    "explanation": "Passive with infinitive: was seen + to + base verb.",
                    "points": 12,
                    "difficulty": 4
                },
                {
                    "question_text": "_____ had I arrived when the meeting started.",
                    "question_type": "multiple_choice",
                    "options": ["No sooner", "Hardly", "Scarcely", "Barely"],
                    "correct_answer": "No sooner",
                    "explanation": "No sooner...than for immediate sequence.",
                    "points": 12,
                    "difficulty": 4
                },
                {
                    "question_text": "I wish it _____ (stop) raining.",
                    "question_type": "fill_blank",
                    "correct_answer": "would stop",
                    "explanation": "Wish + would + base verb for desired change.",
                    "points": 12,
                    "difficulty": 4
                },
                {
                    "question_text": "The evidence suggests that the company _____ (have) been aware of the issues.",
                    "question_type": "fill_blank",
                    "correct_answer": "may",
                    "explanation": "Modal perfect for speculation: may + have + past participle.",
                    "points": 13,
                    "difficulty": 4
                }
            ],
            "is_premium": True,
            "coin_price": 100,
            "attempts_allowed": 2,
            "time_limit_minutes": 45
        }
    ]
}

# Full CEFR Assessment Tests
FULL_ASSESSMENTS = [
    {
        "title": "Complete A1 CEFR Assessment",
        "description": "Comprehensive test to determine if you've reached A1 level",
        "level": "A1",
        "duration_minutes": 60,
        "total_points": 200,
        "passing_score": 140,
        "sections": [
            {
                "section_name": "Grammar",
                "section_points": 60,
                "question_count": 15
            },
            {
                "section_name": "Vocabulary",
                "section_points": 50,
                "question_count": 20
            },
            {
                "section_name": "Reading",
                "section_points": 40,
                "question_count": 10
            },
            {
                "section_name": "Listening",
                "section_points": 30,
                "question_count": 8
            },
            {
                "section_name": "Writing",
                "section_points": 20,
                "question_count": 2
            }
        ],
        "is_premium": True,
        "coin_price": 100,
        "certificate_awarded": True,
        "next_level_recommendation": "A2"
    },
    {
        "title": "Complete B1 CEFR Assessment",
        "description": "Comprehensive test to determine if you've reached B1 level",
        "level": "B1",
        "duration_minutes": 90,
        "total_points": 250,
        "passing_score": 175,
        "sections": [
            {
                "section_name": "Grammar",
                "section_points": 70,
                "question_count": 20
            },
            {
                "section_name": "Vocabulary",
                "section_points": 60,
                "question_count": 25
            },
            {
                "section_name": "Reading",
                "section_points": 60,
                "question_count": 15
            },
            {
                "section_name": "Listening",
                "section_points": 40,
                "question_count": 12
            },
            {
                "section_name": "Writing",
                "section_points": 20,
                "question_count": 2
            }
        ],
        "is_premium": True,
        "coin_price": 150,
        "certificate_awarded": True,
        "next_level_recommendation": "B2"
    }
]

# Placement Test
PLACEMENT_TEST = {
    "title": "CEFR Placement Test",
    "description": "Find your current English level with this adaptive test",
    "duration_minutes": 45,
    "adaptive": True,
    "starting_difficulty": "A2",
    "question_count": 30,
    "scoring_algorithm": """
    - Start with A2 questions
    - 3 correct in a row → move to next level
    - 2 incorrect in a row → move to previous level
    - Final level determined by average performance
    """,
    "is_premium": False,
    "coin_price": 0,
    "attempts_allowed": 1,
    "retake_period_days": 30
}
