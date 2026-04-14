#!/usr/bin/env python3
"""
Sample speaking and listening exercises data for CEFR English Learning Platform
Contains structured exercises for all CEFR levels with audio transcripts and practice activities
"""

SPEAKING_EXERCISES = {
    "A1": [
        {
            "title": "Basic Introductions",
            "description": "Practice introducing yourself and others",
            "level": "A1",
            "exercise_type": "dialogue_practice",
            "duration_minutes": 10,
            "scenario": "Meeting someone for the first time",
            "learning_focus": ["greetings", "personal information", "basic questions"],
            "difficulty_score": 1,
            "dialogue": [
                {
                    "speaker": "Person A",
                    "text": "Hello, my name is John. What's your name?",
                    "translation_uz": "Salom, mening ismim John. Isming nima?",
                    "audio_url": "https://example.com/audio/a1_intro_1.mp3",
                    "pronunciation_notes": "Hello - /həˈloʊ/, name - /neɪm/"
                },
                {
                    "speaker": "Person B", 
                    "text": "Hi John, I'm Maria. Nice to meet you.",
                    "translation_uz": "Salom John, men Maria. Tanishganimdan xursandman.",
                    "audio_url": "https://example.com/audio/a1_intro_2.mp3",
                    "pronunciation_notes": "Nice - /naɪs/, meet - /miːt/"
                },
                {
                    "speaker": "Person A",
                    "text": "Where are you from, Maria?",
                    "translation_uz": "Maria, qaysi shahrdansan?",
                    "audio_url": "https://example.com/audio/a1_intro_3.mp3",
                    "pronunciation_notes": "Where - /wer/, from - /frʌm/"
                },
                {
                    "speaker": "Person B",
                    "text": "I'm from Spain. And you?",
                    "translation_uz": "Men Ispaniyadanman. Sizchi?",
                    "audio_url": "https://example.com/audio/a1_intro_4.mp3",
                    "pronunciation_notes": "Spain - /speɪn/"
                }
            ],
            "practice_prompts": [
                "Introduce yourself with your name and country",
                "Ask someone where they are from",
                "Say nice to meet you"
            ],
            "common_mistakes": [
                {
                    "mistake": "I am John",
                    "correction": "I'm John",
                    "explanation": "Use contractions 'I'm' in speaking"
                },
                {
                    "mistake": "What is your name?",
                    "correction": "What's your name?",
                    "explanation": "Use contractions 'what's' in speaking"
                }
            ],
            "vocabulary_practice": [
                {"word": "hello", "pronunciation": "/həˈloʊ/", "meaning": "salom"},
                {"word": "name", "pronunciation": "/neɪm/", "meaning": "ism"},
                {"word": "from", "pronunciation": "/frʌm/", "meaning": "qaysi joydan"},
                {"word": "nice", "pronunciation": "/naɪs/", "meaning": "yaxshi"}
            ],
            "is_premium": False,
            "coin_reward": 15,
            "xp_reward": 25
        },
        {
            "title": "Ordering Food",
            "description": "Practice ordering food and drinks in a café",
            "level": "A1",
            "exercise_type": "role_play",
            "duration_minutes": 12,
            "scenario": "In a café ordering lunch",
            "learning_focus": ["food vocabulary", "polite requests", "numbers"],
            "difficulty_score": 2,
            "dialogue": [
                {
                    "speaker": "Waiter",
                    "text": "Good afternoon! Can I help you?",
                    "translation_uz": "Yaxshi kun! Yordam bera olamanmi?",
                    "audio_url": "https://example.com/audio/a1_food_1.mp3"
                },
                {
                    "speaker": "Customer",
                    "text": "Yes, I'd like a coffee, please.",
                    "translation_uz": "Ha, men bir qahva olmoqchiman.",
                    "audio_url": "https://example.com/audio/a1_food_2.mp3"
                },
                {
                    "speaker": "Waiter",
                    "text": "Anything else?",
                    "translation_uz": "Boshqa narsa bormi?",
                    "audio_url": "https://example.com/audio/a1_food_3.mp3"
                },
                {
                    "speaker": "Customer",
                    "text": "Yes, a sandwich, please.",
                    "translation_uz": "Ha, bir sendvich, iltimos.",
                    "audio_url": "https://example.com/audio/a1_food_4.mp3"
                }
            ],
            "practice_prompts": [
                "Order a drink",
                "Order something to eat",
                "Ask for the bill"
            ],
            "role_play_instructions": "Practice with a partner. One person is the waiter, one is the customer.",
            "is_premium": False,
            "coin_reward": 20,
            "xp_reward": 30
        }
    ],
    
    "A2": [
        {
            "title": "Daily Routine",
            "description": "Talk about your daily activities and schedule",
            "level": "A2",
            "exercise_type": "presentation",
            "duration_minutes": 15,
            "scenario": "Describing your typical day",
            "learning_focus": ["daily routines", "time expressions", "present simple"],
            "difficulty_score": 3,
            "sample_script": """Good morning everyone. I want to tell you about my daily routine.

I usually wake up at 7 AM. I get up and brush my teeth. Then I have breakfast at 7:30. I usually eat bread and drink tea for breakfast.

I go to work at 8:30. I work from 9 AM to 5 PM. I have lunch at 12:30 with my colleagues.

After work, I go home. I cook dinner at 6 PM. In the evening, I watch TV or read a book. I usually go to bed at 11 PM.

That's my typical day. Thank you for listening.""",
            "vocabulary_focus": [
                "wake up", "get up", "brush teeth", "have breakfast", 
                "go to work", "have lunch", "cook dinner", "go to bed"
            ],
            "time_expressions": [
                "at 7 AM", "in the morning", "at 12:30", "in the evening", 
                "at 11 PM", "usually", "typically"
            ],
            "practice_tasks": [
                "Prepare a 2-minute presentation about your day",
                "Use at least 5 time expressions",
                "Include 8 different daily activities"
            ],
            "pronunciation_tips": [
                "Usually - /ˈjuːʒuəli/",
                "Breakfast - /ˈbrekfəst/",
                "Colleagues - /ˈkɑːliːɡiːz/"
            ],
            "is_premium": True,
            "coin_reward": 30,
            "xp_reward": 45
        }
    ],
    
    "B1": [
        {
            "title": "Giving Opinions",
            "description": "Practice expressing and justifying your opinions",
            "level": "B1",
            "exercise_type": "discussion",
            "duration_minutes": 20,
            "scenario": "Discussing the pros and cons of social media",
            "learning_focus": ["opinion phrases", "agreeing/disagreeing", "giving reasons"],
            "difficulty_score": 5,
            "discussion_prompts": [
                "What are the benefits of social media?",
                "What are the disadvantages?",
                "Should social media be regulated?",
                "How does social media affect young people?"
            ],
            "useful_phrases": [
                "In my opinion...",
                "I believe that...",
                "From my perspective...",
                "I agree with you because...",
                "I see your point, but...",
                "On the one hand... on the other hand...",
                "The main advantage is...",
                "One disadvantage is that..."
            ],
            "sample_responses": [
                {
                    "topic": "Benefits of social media",
                    "response": "In my opinion, social media has several benefits. First, it helps people stay connected with friends and family. Second, it's a great way to share information and news quickly. Finally, it can be used for educational purposes and learning new things."
                },
                {
                    "topic": "Disadvantages",
                    "response": "However, I think there are significant disadvantages. For example, it can be addictive and waste a lot of time. Moreover, it can spread fake news and misinformation. Additionally, it might affect mental health negatively."
                }
            ],
            "discussion_structure": [
                "State your opinion clearly",
                "Provide 2-3 reasons with examples",
                "Consider counterarguments",
                "Conclude with your main point"
            ],
            "is_premium": True,
            "coin_reward": 40,
            "xp_reward": 60
        }
    ],
    
    "B2": [
        {
            "title": "Problem-Solving Discussion",
            "description": "Practice discussing solutions to complex problems",
            "level": "B2",
            "exercise_type": "collaborative_problem_solving",
            "duration_minutes": 25,
            "scenario": "Brainstorming solutions for environmental issues",
            "learning_focus": ["speculative language", "conditional forms", "negotiation skills"],
            "difficulty_score": 7,
            "problem_statement": """Your city is facing serious environmental problems:
- Air pollution from traffic
- Too much plastic waste
- Not enough green spaces
- Water pollution

Work in groups to propose practical solutions.""",
            "discussion_framework": [
                "Analyze the problem causes",
                "Brainstorm possible solutions",
                "Evaluate pros and cons",
                "Propose the best solutions",
                "Plan implementation steps"
            ],
            "advanced_phrases": [
                "One approach we could consider is...",
                "If we were to implement this, we would need to...",
                "The long-term implications would be...",
                "We should take into account...",
                "A potential solution might involve...",
                "This would require significant resources, but..."
            ],
            "sample_solutions": [
                {
                    "problem": "Air pollution",
                    "solution": "We could introduce electric buses and create more bike lanes. If people had better public transport, they would use their cars less."
                },
                {
                    "problem": "Plastic waste",
                    "solution": "We should ban single-use plastics and promote recycling programs. Moreover, we could educate citizens about reducing waste."
                }
            ],
            "evaluation_criteria": [
                "Clarity of ideas",
                "Use of appropriate vocabulary",
                "Logical reasoning",
                "Collaboration skills",
                "Fluency and pronunciation"
            ],
            "is_premium": True,
            "coin_reward": 50,
            "xp_reward": 75
        }
    ],
    
    "C1": [
        {
            "title": "Academic Debate",
            "description": "Participate in a formal academic debate on complex topics",
            "level": "C1",
            "exercise_type": "formal_debate",
            "duration_minutes": 30,
            "scenario": "Debating the impact of artificial intelligence on society",
            "learning_focus": ["academic language", "argumentation", "critical thinking", "formal register"],
            "difficulty_score": 8,
            "debate_topic": "Artificial Intelligence will ultimately benefit humanity more than harm it",
            "debate_structure": [
                {
                    "phase": "Opening Statements",
                    "duration": "3 minutes per side",
                    "purpose": "Present main arguments"
                },
                {
                    "phase": "Cross-examination",
                    "duration": "5 minutes per side",
                    "purpose": "Question opposing arguments"
                },
                {
                    "phase": "Rebuttals",
                    "duration": "2 minutes per side",
                    "purpose": "Counter opposing points"
                },
                {
                    "phase": "Closing Arguments",
                    "duration": "2 minutes per side",
                    "purpose": "Summarize and persuade"
                }
            ],
            "academic_vocabulary": [
                "Furthermore", "Moreover", "Consequently", "Nevertheless",
                "Hence", "Thus", "Whereas", "Notwithstanding",
                "Subsequently", "Conversely", "Accordingly", "Albeit"
            ],
            "argumentation_framework": [
                "Thesis statement",
                "Supporting evidence",
                "Logical reasoning",
                "Counterarguments",
                "Conclusion"
            ],
            "sample_arguments": [
                {
                    "position": "Pro-AI",
                    "argument": "Artificial intelligence has the potential to revolutionize healthcare, education, and scientific research. For instance, AI can diagnose diseases more accurately than humans and personalize learning experiences for students."
                },
                {
                    "position": "Anti-AI",
                    "argument": "Conversely, the rapid development of AI raises significant ethical concerns. The potential for job displacement, privacy invasion, and autonomous weapons systems necessitates careful regulation and oversight."
                }
            ],
            "assessment_criteria": [
                "Argument quality and evidence",
                "Logical coherence",
                "Language sophistication",
                "Response to counterarguments",
                "Persuasive effectiveness"
            ],
            "is_premium": True,
            "coin_reward": 75,
            "xp_reward": 100
        }
    ]
}

LISTENING_EXERCISES = {
    "A1": [
        {
            "title": "Numbers and Personal Information",
            "description": "Listen to and understand numbers and basic personal details",
            "level": "A1",
            "exercise_type": "comprehension",
            "duration_minutes": 8,
            "audio_file": "https://example.com/audio/a1_numbers.mp3",
            "transcript": """Hello, my name is Sarah Miller. I'm 25 years old. My phone number is 555-1234. I live at 42 Oak Street. My zip code is 90210. I have one brother and two sisters. My brother is 20 and my sisters are 18 and 22.""",
            "comprehension_questions": [
                {
                    "question": "What is her name?",
                    "answer": "Sarah Miller",
                    "type": "short_answer"
                },
                {
                    "question": "How old is she?",
                    "answer": "25",
                    "type": "short_answer"
                },
                {
                    "question": "What is her phone number?",
                    "answer": "555-1234",
                    "type": "short_answer"
                },
                {
                    "question": "How many sisters does she have?",
                    "answer": "2",
                    "type": "multiple_choice",
                    "options": ["1", "2", "3", "4"]
                }
            ],
            "listening_focus": ["numbers", "names", "addresses", "family"],
            "difficulty_score": 1,
            "playback_speed": "normal",
            "is_premium": False,
            "coin_reward": 15,
            "xp_reward": 25
        },
        {
            "title": "Simple Instructions",
            "description": "Follow basic instructions and directions",
            "level": "A1",
            "exercise_type": "following_instructions",
            "duration_minutes": 10,
            "audio_file": "https://example.com/audio/a1_instructions.mp3",
            "transcript": """Good morning class. Today we will learn English. First, open your books to page 10. Second, read the first paragraph. Third, write your name on the paper. Fourth, answer questions 1 and 2. Finally, give your paper to me.""",
            "comprehension_questions": [
                {
                    "question": "What page should you open to?",
                    "answer": "page 10",
                    "type": "short_answer"
                },
                {
                    "question": "What should you read?",
                    "answer": "the first paragraph",
                    "type": "short_answer"
                },
                {
                    "question": "Which questions should you answer?",
                    "answer": "questions 1 and 2",
                    "type": "short_answer"
                }
            ],
            "sequence_activity": "Put the instructions in the correct order",
            "listening_focus": ["sequencing words", "classroom instructions", "imperatives"],
            "difficulty_score": 2,
            "is_premium": False,
            "coin_reward": 20,
            "xp_reward": 30
        }
    ],
    
    "A2": [
        {
            "title": "Weather Forecast",
            "description": "Understand a simple weather forecast",
            "level": "A2",
            "exercise_type": "information_extraction",
            "duration_minutes": 12,
            "audio_file": "https://example.com/audio/a2_weather.mp3",
            "transcript": """Good morning and welcome to your weather update. Today will be a sunny day with temperatures around 22 degrees Celsius. There will be some clouds in the afternoon, but no rain is expected. Tomorrow will be cloudy with a chance of rain in the evening. The temperature will be cooler at about 18 degrees. The weekend looks better - Saturday will be sunny and warm, perfect for outdoor activities.""",
            "comprehension_questions": [
                {
                    "question": "What will the weather be like today?",
                    "answer": "sunny",
                    "type": "short_answer"
                },
                {
                    "question": "What temperature will it be today?",
                    "answer": "22 degrees Celsius",
                    "type": "short_answer"
                },
                {
                    "question": "Will it rain tomorrow?",
                    "answer": "Yes, there is a chance of rain in the evening",
                    "type": "true_false"
                },
                {
                    "question": "What will the weather be like on Saturday?",
                    "answer": "sunny and warm",
                    "type": "short_answer"
                }
            ],
            "vocabulary_focus": ["sunny", "cloudy", "rain", "temperature", "degrees"],
            "listening_focus": ["future predictions", "weather vocabulary", "temperatures"],
            "difficulty_score": 3,
            "is_premium": True,
            "coin_reward": 25,
            "xp_reward": 40
        }
    ],
    
    "B1": [
        {
            "title": "News Report",
            "description": "Understand a short news report about current events",
            "level": "B1",
            "exercise_type": "news_comprehension",
            "duration_minutes": 15,
            "audio_file": "https://example.com/audio/b1_news.mp3",
            "transcript": """Welcome to the 6 o'clock news. In local news, the city council has approved plans for a new park in the downtown area. The project will cost approximately $2 million and will include playgrounds, walking paths, and sports facilities. Construction is expected to begin next month and should be completed by the end of the year.

In business news, the technology company TechCorp announced record profits for the third quarter. The company's success is attributed to strong sales of their new smartphone model. Stock prices rose by 5% following the announcement.

Finally, in sports, the local football team won their match yesterday with a score of 3-1. This victory puts them in second place in the league standings.""",
            "comprehension_questions": [
                {
                    "question": "What is the main local news story?",
                    "answer": "Plans for a new park",
                    "type": "short_answer"
                },
                {
                    "question": "How much will the park project cost?",
                    "answer": "$2 million",
                    "type": "short_answer"
                },
                {
                    "question": "Why was TechCorp successful?",
                    "answer": "Strong sales of their new smartphone",
                    "type": "short_answer"
                },
                {
                    "question": "What was the football score?",
                    "answer": "3-1",
                    "type": "short_answer"
                }
            ],
            "note_taking_practice": "Take notes on key information while listening",
            "listening_focus": ["news structure", "numbers and statistics", "main ideas"],
            "difficulty_score": 5,
            "is_premium": True,
            "coin_reward": 35,
            "xp_reward": 55
        }
    ],
    
    "B2": [
        {
            "title": "Academic Lecture",
            "description": "Understand a short academic lecture on a scientific topic",
            "level": "B2",
            "exercise_type": "academic_listening",
            "duration_minutes": 20,
            "audio_file": "https://example.com/audio/b2_lecture.mp3",
            "transcript": """Good morning, everyone. Today's lecture is about the impact of climate change on biodiversity. Climate change represents one of the most significant threats to global biodiversity in the 21st century. As temperatures rise, many species are forced to adapt or face extinction.

Research indicates that approximately 1 million species are currently at risk due to climate change. The primary mechanisms include habitat loss, altered migration patterns, and changes in food availability. For example, polar bears are losing their sea ice habitat, while coral reefs are experiencing widespread bleaching due to ocean warming.

However, some species demonstrate remarkable adaptability. Certain bird species are modifying their migration timing, while some plants are shifting their geographic ranges to cooler areas. These adaptations, while impressive, may not be sufficient to keep pace with the rapid rate of climate change.

Conservation efforts must focus on both mitigation and adaptation. This includes reducing greenhouse gas emissions, creating wildlife corridors, and protecting critical habitats. The success of these initiatives will depend on international cooperation and immediate action.""",
            "comprehension_questions": [
                {
                    "question": "What is the main topic of the lecture?",
                    "answer": "Climate change impact on biodiversity",
                    "type": "short_answer"
                },
                {
                    "question": "How many species are at risk?",
                    "answer": "1 million",
                    "type": "short_answer"
                },
                {
                    "question": "What are the primary threats mentioned?",
                    "answer": "Habitat loss, altered migration patterns, changes in food availability",
                    "type": "short_answer"
                },
                {
                    "question": "What conservation efforts are recommended?",
                    "answer": "Reducing emissions, creating wildlife corridors, protecting habitats",
                    "type": "short_answer"
                }
            ],
            "outline_practice": "Create an outline of the lecture structure",
            "vocabulary_focus": ["biodiversity", "habitat", "migration", "conservation", "mitigation"],
            "listening_focus": ["academic structure", "technical vocabulary", "cause-effect relationships"],
            "difficulty_score": 7,
            "is_premium": True,
            "coin_reward": 45,
            "xp_reward": 70
        }
    ],
    
    "C1": [
        {
            "title": "Expert Interview",
            "description": "Understand an in-depth interview with an expert on psychology",
            "level": "C1",
            "exercise_type": "specialized_comprehension",
            "duration_minutes": 25,
            "audio_file": "https://example.com/audio/c1_interview.mp3",
            "transcript": """Interviewer: Today we're speaking with Dr. Eleanor Roberts, a renowned psychologist specializing in cognitive behavioral therapy. Dr. Roberts, thank you for joining us.

Dr. Roberts: It's my pleasure. I'm always happy to discuss the fascinating field of cognitive psychology.

Interviewer: Your recent research focuses on the relationship between social media usage and mental health. Could you elaborate on your findings?

Dr. Roberts: Certainly. Our longitudinal study followed 2,000 participants over five years, examining their social media patterns and psychological well-being. We discovered a significant correlation between excessive social media use and increased rates of anxiety and depression, particularly among adolescents.

Interviewer: What mechanisms do you believe underlie this relationship?

Dr. Roberts: Several factors contribute to this phenomenon. Firstly, social comparison theory suggests that individuals constantly compare themselves to curated online personas, leading to feelings of inadequacy. Secondly, the dopamine-driven reward system creates addictive patterns. Finally, the reduction in face-to-face social interaction diminishes opportunities for genuine emotional connection and support.

Interviewer: What recommendations would you make for healthier social media usage?

Dr. Roberts: I advocate for what we term 'digital mindfulness.' This includes setting specific time limits, curating your feed to include positive content, and regularly engaging in digital detox periods. Moreover, it's crucial to maintain a balanced lifestyle with ample physical activity and in-person social interactions.""",
            "comprehension_questions": [
                {
                    "question": "What is Dr. Roberts' area of expertise?",
                    "answer": "Cognitive behavioral therapy and cognitive psychology",
                    "type": "short_answer"
                },
                {
                    "question": "How many participants were in the study?",
                    "answer": "2,000",
                    "type": "short_answer"
                },
                {
                    "question": "What three mechanisms explain the negative effects?",
                    "answer": "Social comparison, dopamine-driven addiction, reduced face-to-face interaction",
                    "type": "short_answer"
                },
                {
                    "question": "What does 'digital mindfulness' involve?",
                    "answer": "Time limits, positive content curation, digital detox periods",
                    "type": "short_answer"
                }
            ],
            "critical_analysis": "Analyze the expert's arguments and evidence",
            "vocabulary_focus": ["longitudinal", "correlation", "curated", "dopamine", "mindfulness"],
            "listening_focus": ["specialized terminology", "complex arguments", "research methodology"],
            "difficulty_score": 8,
            "is_premium": True,
            "coin_reward": 60,
            "xp_reward": 90
        }
    ]
}

# Pronunciation Practice
PRONUNCIATION_EXERCISES = [
    {
        "title": "Difficult Sounds for Uzbek Speakers",
        "description": "Practice sounds that are challenging for Uzbek native speakers",
        "level": "A1-B1",
        "focus_sounds": [
            {
                "sound": "/θ/ (th)",
                "examples": ["think", "three", "thank", "thought"],
                "practice_words": ["thumb", "thirty", "theory", "method"],
                "common_errors": "Replacing with /s/ or /t/",
                "tips": "Place tongue between teeth"
            },
            {
                "sound": "/ð/ (th)",
                "examples": ["this", "that", "they", "though"],
                "practice_words": ["father", "mother", "weather", "together"],
                "common_errors": "Replacing with /d/ or /z/",
                "tips": "Voiced version - make your vocal cords vibrate"
            },
            {
                "sound": "/w/",
                "examples": ["water", "window", "week", "work"],
                "practice_words": ["between", "always", "question", "language"],
                "common_errors": "Replacing with /v/",
                "tips": "Round your lips tightly"
            }
        ],
        "minimal_pairs": [
            ["think/sink", "three/tree", "thin/sin"],
            ["then/den", "they/day", "though/dough"],
            ["west/vest", "wine/vine", "well/velvet"]
        ],
        "tongue_twisters": [
            "Three thousand three hundred and thirty-three things",
            "The weather whether we like it or not",
            "Whether the weather is warm or wet"
        ]
    }
]

# Conversation Topics by Level
CONVERSATION_TOPICS = {
    "A1": [
        "Family and friends",
        "Daily routine", 
        "Hobbies and free time",
        "Food and drinks",
        "Weather",
        "Shopping"
    ],
    "A2": [
        "Travel and holidays",
        "Work and study",
        "Health and fitness",
        "Movies and music",
        "Future plans",
        "Past experiences"
    ],
    "B1": [
        "Environmental issues",
        "Technology and social media",
        "Cultural differences",
        "Education systems",
        "Career goals",
        "Current events"
    ],
    "B2": [
        "Global politics",
        "Economic issues",
        "Scientific discoveries",
        "Philosophical questions",
        "Art and literature",
        "Social justice"
    ],
    "C1": [
        "Academic research",
        "Professional ethics",
        "Complex social issues",
        "Advanced technology",
        "International relations",
        "Specialized fields"
    ]
}
