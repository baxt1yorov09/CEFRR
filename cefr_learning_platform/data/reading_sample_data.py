#!/usr/bin/env python3
"""
Sample reading articles for CEFR English Learning Platform
Contains structured articles with comprehension questions for all CEFR levels
"""

READING_ARTICLES = {
    "A1": [
        {
            "title": "My Family",
            "subtitle": "A simple introduction to family members",
            "content": """My name is Anna. I am 10 years old. I have a small family. My father's name is Tom. He is a teacher. My mother's name is Sarah. She is a doctor. I have one brother. His name is Mike. He is 8 years old. We have a dog. Its name is Max. We live in a small house. We are a happy family.""",
            "summary": "Anna introduces her family members.",
            "article_type": "story",
            "author": "Sample Author",
            "topics": ["family", "personal"],
            "tags": ["beginner", "family", "descriptions"],
            "vocabulary_highlights": [
                {
                    "word": "family",
                    "definition": "A group of related people",
                    "start_position": 20,
                    "end_position": 26,
                    "context": "I have a small family",
                    "difficulty_level": "A1"
                },
                {
                    "word": "teacher",
                    "definition": "A person who teaches",
                    "start_position": 75,
                    "end_position": 82,
                    "context": "He is a teacher",
                    "difficulty_level": "A1"
                }
            ],
            "comprehension_questions": [
                {
                    "question_text": "What is Anna's mother's name?",
                    "question_type": "short_answer",
                    "correct_answer": "Sarah",
                    "explanation": "The text says 'My mother's name is Sarah.'",
                    "difficulty": 1,
                    "points": 10
                },
                {
                    "question_text": "How many brothers does Anna have?",
                    "question_type": "multiple_choice",
                    "options": ["Zero", "One", "Two", "Three"],
                    "correct_answer": "One",
                    "explanation": "The text says 'I have one brother.'",
                    "difficulty": 1,
                    "points": 10
                },
                {
                    "question_text": "Anna's father is a doctor.",
                    "question_type": "true_false",
                    "correct_answer": "False",
                    "explanation": "Anna's father is a teacher, not a doctor.",
                    "difficulty": 1,
                    "points": 10
                }
            ]
        },
        {
            "title": "At the Park",
            "subtitle": "A simple story about playing in the park",
            "content": """Today is Saturday. The weather is sunny. I go to the park with my friends. We play football. We run and jump. The park is big and green. There are many trees. Some birds sing in the trees. We sit on the grass and eat sandwiches. We drink water. We are happy. The park is a fun place.""",
            "summary": "Children playing and having fun at the park.",
            "article_type": "story",
            "author": "Sample Author",
            "topics": ["activities", "places", "nature"],
            "tags": ["beginner", "park", "activities"],
            "vocabulary_highlights": [
                {
                    "word": "sunny",
                    "definition": "Bright with sunlight",
                    "start_position": 35,
                    "end_position": 40,
                    "context": "The weather is sunny",
                    "difficulty_level": "A1"
                },
                {
                    "word": "park",
                    "definition": "A public green area",
                    "start_position": 58,
                    "end_position": 62,
                    "context": "I go to the park",
                    "difficulty_level": "A1"
                }
            ],
            "comprehension_questions": [
                {
                    "question_text": "What day is it in the story?",
                    "question_type": "short_answer",
                    "correct_answer": "Saturday",
                    "explanation": "The first sentence says 'Today is Saturday.'",
                    "difficulty": 1,
                    "points": 10
                },
                {
                    "question_text": "What do the children eat?",
                    "question_type": "multiple_choice",
                    "options": ["Pizza", "Sandwiches", "Cake", "Fruit"],
                    "correct_answer": "Sandwiches",
                    "explanation": "The text says 'We sit on the grass and eat sandwiches.'",
                    "difficulty": 1,
                    "points": 10
                }
            ]
        }
    ],
    
    "A2": [
        {
            "title": "A Trip to the Zoo",
            "subtitle": "Learning about animals at the zoo",
            "content": """Last Sunday, my family and I visited the city zoo. It was a beautiful sunny day. We arrived early in the morning to avoid the crowds. The first animals we saw were the lions. They were sleeping in the shade. The monkeys were very active and funny. They were jumping from tree to tree and eating bananas.

Next, we went to the elephant area. The elephants were huge and gentle. We watched them eat grass and drink water. My little brother was excited to see the giraffes. They have very long necks and eat leaves from tall trees.

We spent about four hours at the zoo. We took many photos and learned a lot about different animals. Before leaving, we had ice cream. It was a wonderful day and we hope to visit again soon.""",
            "summary": "A family visits the zoo and sees various animals.",
            "article_type": "story",
            "author": "Sample Author",
            "topics": ["animals", "family", "places"],
            "tags": ["zoo", "animals", "family outing"],
            "vocabulary_highlights": [
                {
                    "word": "crowds",
                    "definition": "Large groups of people",
                    "start_position": 120,
                    "end_position": 126,
                    "context": "avoid the crowds",
                    "difficulty_level": "A2"
                },
                {
                    "word": "active",
                    "definition": "Moving around a lot",
                    "start_position": 180,
                    "end_position": 186,
                    "context": "very active and funny",
                    "difficulty_level": "A2"
                },
                {
                    "word": "huge",
                    "definition": "Very big",
                    "start_position": 280,
                    "end_position": 284,
                    "context": "The elephants were huge",
                    "difficulty_level": "A2"
                }
            ],
            "comprehension_questions": [
                {
                    "question_text": "When did the family visit the zoo?",
                    "question_type": "short_answer",
                    "correct_answer": "Last Sunday",
                    "explanation": "The first sentence mentions 'Last Sunday'.",
                    "difficulty": 2,
                    "points": 15
                },
                {
                    "question_text": "What were the lions doing?",
                    "question_type": "multiple_choice",
                    "options": ["Eating", "Sleeping", "Playing", "Walking"],
                    "correct_answer": "Sleeping",
                    "explanation": "The text says 'They were sleeping in the shade.'",
                    "difficulty": 2,
                    "points": 15
                },
                {
                    "question_text": "How long did they stay at the zoo?",
                    "question_type": "short_answer",
                    "correct_answer": "Four hours",
                    "explanation": "The text states 'We spent about four hours at the zoo.'",
                    "difficulty": 3,
                    "points": 20
                }
            ]
        }
    ],
    
    "B1": [
        {
            "title": "The Benefits of Learning a Second Language",
            "subtitle": "Why learning another language is good for your brain",
            "content": """Learning a second language has become increasingly important in our globalized world. Research shows that bilingual people have many advantages over monolingual speakers. These benefits extend beyond just being able to communicate with more people.

Studies have demonstrated that bilingualism can improve brain function. When you switch between languages, you're actually giving your brain a workout. This mental exercise can enhance your problem-solving skills and creativity. Many bilingual individuals show better memory retention and can multitask more effectively.

From a career perspective, being bilingual opens up numerous opportunities. Companies often prefer employees who can speak multiple languages, especially in international business. Additionally, learning a new language exposes you to different cultures and ways of thinking, which can make you more open-minded and culturally aware.

The process of learning a language itself teaches valuable life skills. It requires patience, dedication, and consistent practice. These qualities are transferable to other areas of life and can contribute to personal growth. Furthermore, the confidence gained from mastering a new skill can boost your self-esteem.

In conclusion, learning a second language is not just about communication; it's about personal development, cognitive benefits, and cultural understanding. The effort you put into language learning pays dividends throughout your life.""",
            "summary": "Learning a second language provides cognitive, career, and personal benefits.",
            "article_type": "essay",
            "author": "Education Expert",
            "topics": ["education", "language", "benefits", "career"],
            "tags": ["bilingualism", "brain", "culture", "personal growth"],
            "vocabulary_highlights": [
                {
                    "word": "globalized",
                    "definition": "Connected across the world",
                    "start_position": 60,
                    "end_position": 70,
                    "context": "globalized world",
                    "difficulty_level": "B1"
                },
                {
                    "word": "bilingual",
                    "definition": "Able to speak two languages",
                    "start_position": 130,
                    "end_position": 139,
                    "context": "bilingual people",
                    "difficulty_level": "B1"
                },
                {
                    "word": "cognitive",
                    "definition": "Related to thinking and mental processes",
                    "start_position": 280,
                    "end_position": 289,
                    "context": "improve brain function",
                    "difficulty_level": "B1"
                },
                {
                    "word": "multitask",
                    "definition": "Do multiple things at once",
                    "start_position": 420,
                    "end_position": 429,
                    "context": "multitask more effectively",
                    "difficulty_level": "B1"
                }
            ],
            "comprehension_questions": [
                {
                    "question_text": "What does bilingualism do to the brain according to the text?",
                    "question_type": "short_answer",
                    "correct_answer": "It improves brain function and gives the brain a workout",
                    "explanation": "The text mentions that bilingualism 'can improve brain function' and 'gives your brain a workout.'",
                    "difficulty": 4,
                    "points": 25
                },
                {
                    "question_text": "Why do companies prefer bilingual employees?",
                    "question_type": "multiple_choice",
                    "options": ["They are smarter", "They can work internationally", "They work harder", "They have better memory"],
                    "correct_answer": "They can work internationally",
                    "explanation": "The text states this is 'especially in international business.'",
                    "difficulty": 4,
                    "points": 25
                },
                {
                    "question_text": "Learning a language teaches patience and dedication.",
                    "question_type": "true_false",
                    "correct_answer": "True",
                    "explanation": "The text explicitly says 'It requires patience, dedication, and consistent practice.'",
                    "difficulty": 3,
                    "points": 20
                }
            ]
        }
    ],
    
    "B2": [
        {
            "title": "The Impact of Social Media on Modern Communication",
            "subtitle": "How digital platforms are changing how we interact",
            "content": """The advent of social media has fundamentally transformed the landscape of human communication. Platforms such as Facebook, Twitter, Instagram, and TikTok have revolutionized how individuals share information, maintain relationships, and perceive the world around them. This digital revolution has both positive and negative implications that merit careful consideration.

On the positive side, social media has democratized communication, giving voice to previously marginalized groups and enabling real-time global conversations. During social movements and political events, platforms like Twitter have become essential tools for organizing and disseminating information rapidly. Furthermore, these platforms have facilitated the maintenance of long-distance relationships, allowing people to stay connected across geographical boundaries with unprecedented ease.

However, the proliferation of social media has also introduced significant challenges. The phenomenon of 'echo chambers' – where users are primarily exposed to content that reinforces their existing beliefs – has contributed to increased polarization in society. Moreover, the carefully curated nature of social media content has been linked to rising rates of anxiety and depression, particularly among younger users who compare themselves to unrealistic standards presented online.

The business implications have been equally profound. Companies now leverage social media for marketing, customer service, and brand building in ways that were unimaginable two decades ago. Influencer marketing has emerged as a billion-dollar industry, fundamentally altering traditional advertising paradigms.

Looking forward, the evolution of social media continues to accelerate with emerging technologies like augmented reality and artificial intelligence poised to further transform these platforms. As we navigate this complex digital landscape, it becomes increasingly important to develop digital literacy skills and maintain a critical perspective toward the content we consume and share.

In conclusion, while social media has undoubtedly enhanced certain aspects of human communication, it requires mindful engagement to mitigate its potential negative effects. The challenge lies in harnessing its benefits while preserving authentic human connection and mental well-being.""",
            "summary": "Social media has transformed communication with both positive and negative effects on society.",
            "article_type": "essay",
            "author": "Technology Analyst",
            "topics": ["technology", "communication", "society", "psychology"],
            "tags": ["social media", "digital communication", "society impact", "technology"],
            "vocabulary_highlights": [
                {
                    "word": "advent",
                    "definition": "The arrival or beginning of something",
                    "start_position": 4,
                    "end_position": 10,
                    "context": "The advent of social media",
                    "difficulty_level": "B2"
                },
                {
                    "word": "democratized",
                    "definition": "Made accessible to everyone",
                    "start_position": 200,
                    "end_position": 212,
                    "context": "democratized communication",
                    "difficulty_level": "B2"
                },
                {
                    "word": "proliferation",
                    "definition": "Rapid increase or spread",
                    "start_position": 450,
                    "end_position": 463,
                    "context": "proliferation of social media",
                    "difficulty_level": "B2"
                },
                {
                    "word": "polarization",
                    "definition": "Division into opposing groups",
                    "start_position": 580,
                    "end_position": 592,
                    "context": "increased polarization",
                    "difficulty_level": "B2"
                }
            ],
            "comprehension_questions": [
                {
                    "question_text": "What is the main positive impact of social media mentioned in the text?",
                    "question_type": "short_answer",
                    "correct_answer": "It has democratized communication and given voice to marginalized groups",
                    "explanation": "The text states 'social media has democratized communication, giving voice to previously marginalized groups.'",
                    "difficulty": 6,
                    "points": 30
                },
                {
                    "question_text": "What are 'echo chambers' according to the text?",
                    "question_type": "multiple_choice",
                    "options": ["Soundproof rooms", "Places where people hear similar opinions", "Music applications", "Social media offices"],
                    "correct_answer": "Places where people hear similar opinions",
                    "explanation": "The text defines them as 'where users are primarily exposed to content that reinforces their existing beliefs.'",
                    "difficulty": 7,
                    "points": 35
                },
                {
                    "question_text": "How has social media changed business according to the text?",
                    "question_type": "short_answer",
                    "correct_answer": "Companies use it for marketing, customer service, and brand building; influencer marketing emerged",
                    "explanation": "The text mentions these specific business applications and the emergence of influencer marketing.",
                    "difficulty": 6,
                    "points": 30
                }
            ]
        }
    ],
    
    "C1": [
        {
            "title": "The Philosophical Implications of Artificial Intelligence",
            "subtitle": "Examining consciousness, ethics, and human identity in the age of AI",
            "content": """The rapid advancement of artificial intelligence has precipitated a profound philosophical crisis, challenging our most fundamental assumptions about consciousness, agency, and the nature of human identity itself. As machine learning systems demonstrate increasingly sophisticated capabilities that mimic human cognitive functions, we are compelled to reconsider the boundaries between natural and artificial intelligence.

The question of machine consciousness represents perhaps the most enigmatic aspect of this discourse. While current AI systems excel at pattern recognition, data processing, and even creative generation, they lack the phenomenological experience that characterizes human consciousness. The 'hard problem of consciousness,' as articulated by philosopher David Chalmers, remains unresolved: how and why do physical processes in the brain give rise to subjective experience? This question becomes exponentially more complex when applied to silicon-based systems.

Ethical considerations further complicate the AI landscape. The development of autonomous systems capable of making decisions with real-world consequences raises questions about moral responsibility and accountability. If an autonomous vehicle makes a split-second decision that results in harm, who bears the ethical responsibility? The programmer? The manufacturer? The AI itself? These questions challenge traditional frameworks of moral philosophy and necessitate new ethical paradigms.

The implications for human identity are equally profound. As AI systems increasingly emulate human capabilities in domains ranging from artistic creation to scientific discovery, we must confront uncomfortable questions about human uniqueness and purpose. The existential threat posed by AI is not merely technological obsolescence but a potential crisis of meaning – if machines can perform all tasks that humans currently do, what remains of human purpose?

Furthermore, the integration of AI into human cognitive processes through brain-computer interfaces and neural augmentation technologies blurs the distinction between human and machine. This transhumanist trajectory raises fundamental questions about the nature of personhood and the criteria for moral consideration. At what point does a sufficiently augmented human cease to be human?

The socioeconomic ramifications of AI advancement cannot be ignored. While AI promises unprecedented productivity and problem-solving capabilities, it also threatens to exacerbate existing inequalities and create new forms of social stratification. The concentration of AI development resources in a handful of tech corporations raises concerns about democratic governance and equitable access to these transformative technologies.

As we navigate this unprecedented technological revolution, we must develop robust philosophical frameworks that can accommodate the new realities of human-AI coexistence. This requires interdisciplinary collaboration between philosophers, computer scientists, ethicists, and policymakers. The decisions we make today about AI development and governance will shape the trajectory of human civilization for generations to come.

In conclusion, artificial intelligence represents not merely a technological challenge but a philosophical imperative. It forces us to confront fundamental questions about what it means to be human, the nature of consciousness, and our place in an increasingly intelligent universe. The answers we develop will determine not just the future of technology, but the future of humanity itself.""",
            "summary": "AI advancement raises profound philosophical questions about consciousness, ethics, and human identity.",
            "article_type": "essay",
            "author": "Philosophy Professor",
            "topics": ["philosophy", "artificial intelligence", "ethics", "consciousness", "human identity"],
            "tags": ["AI", "philosophy", "ethics", "consciousness", "technology"],
            "vocabulary_highlights": [
                {
                    "word": "precipitated",
                    "definition": "Caused to happen suddenly",
                    "start_position": 50,
                    "end_position": 61,
                    "context": "precipitated a profound philosophical crisis",
                    "difficulty_level": "C1"
                },
                {
                    "word": "phenomenological",
                    "definition": "Related to conscious experience",
                    "start_position": 320,
                    "end_position": 338,
                    "context": "phenomenological experience",
                    "difficulty_level": "C1"
                },
                {
                    "word": "paradigms",
                    "definition": "Typical examples or patterns",
                    "start_position": 680,
                    "end_position": 689,
                    "context": "new ethical paradigms",
                    "difficulty_level": "C1"
                },
                {
                    "word": "transhumanist",
                    "definition": "Related to enhancing human capabilities",
                    "start_position": 850,
                    "end_position": 863,
                    "context": "transhumanist trajectory",
                    "difficulty_level": "C1"
                }
            ],
            "comprehension_questions": [
                {
                    "question_text": "What is the 'hard problem of consciousness' according to the text?",
                    "question_type": "short_answer",
                    "correct_answer": "How and why physical processes in the brain give rise to subjective experience",
                    "explanation": "The text defines it as 'how and why do physical processes in the brain give rise to subjective experience?'",
                    "difficulty": 8,
                    "points": 40
                },
                {
                    "question_text": "What ethical dilemma does the text present regarding autonomous vehicles?",
                    "question_type": "multiple_choice",
                    "options": ["Cost vs safety", "Speed vs accuracy", "Responsibility for harmful decisions", "Privacy vs convenience"],
                    "correct_answer": "Responsibility for harmful decisions",
                    "explanation": "The text asks 'who bears the ethical responsibility?' when an autonomous vehicle causes harm.",
                    "difficulty": 9,
                    "points": 45
                },
                {
                    "question_text": "How does AI challenge human identity according to the text?",
                    "question_type": "essay",
                    "correct_answer": "AI emulates human capabilities, creating questions about human uniqueness and purpose, potentially causing a crisis of meaning",
                    "explanation": "The text discusses how AI's ability to perform human tasks raises questions about human purpose and uniqueness.",
                    "difficulty": 10,
                    "points": 50
                }
            ]
        }
    ]
}

# Reading challenges data
READING_CHALLENGES = [
    {
        "title": "A1 Reading Marathon",
        "description": "Read 5 A1 level articles this week",
        "challenge_type": "weekly",
        "min_level": "A1",
        "max_level": "A1",
        "target_articles": 5,
        "target_words": 500,
        "coin_reward": 25,
        "xp_reward": 50,
        "badge_reward": "A1 Reader"
    },
    {
        "title": "Speed Reading Challenge",
        "description": "Read at 200 words per minute",
        "challenge_type": "speed",
        "min_level": "B1",
        "max_level": "C2",
        "target_time_minutes": 10,
        "target_words": 2000,
        "requirements": {"min_speed_wpm": 200},
        "coin_reward": 100,
        "xp_reward": 200,
        "badge_reward": "Speed Reader"
    },
    {
        "title": "Comprehension Master",
        "description": "Achieve 90% accuracy on comprehension questions",
        "challenge_type": "comprehension",
        "min_level": "B2",
        "max_level": "C2",
        "requirements": {"min_accuracy": 90, "min_questions": 20},
        "coin_reward": 150,
        "xp_reward": 300,
        "badge_reward": "Comprehension Expert"
    }
]
