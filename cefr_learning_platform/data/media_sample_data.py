#!/usr/bin/env python3
"""
Sample movies and books data for CEFR English Learning Platform
Contains structured media content with learning features for all CEFR levels
"""

MOVIES_DATA = {
    "A1": [
        {
            "title": "Finding Nemo",
            "original_title": "Finding Nemo",
            "year": 2003,
            "duration_minutes": 100,
            "level": "A1",
            "genre": ["Animation", "Adventure", "Comedy"],
            "description": "A clownfish searches for his son Nemo across the ocean.",
            "plot_summary": "Marlin, a clownfish, is overly cautious about his son Nemo who has a small fin. When Nemo is captured by divers and taken to Sydney, Marlin must overcome his fears to find his son. With help from Dory, a friendly but forgetful fish, Marlin learns important lessons about parenting and courage.",
            "director": "Andrew Stanton",
            "main_actors": ["Albert Brooks", "Ellen DeGeneres", "Alexander Gould"],
            "language": "English",
            "subtitles_available": True,
            "interactive_subtitles": True,
            "cover_image": "https://example.com/finding-nemo.jpg",
            "trailer_url": "https://example.com/finding-nemo-trailer",
            "rating": 8.2,
            "difficulty_score": 2,
            "vocabulary_highlights": [
                {
                    "word": "ocean",
                    "definition": "A very large area of sea",
                    "timestamp_seconds": 120,
                    "context": "The big blue ocean",
                    "difficulty_level": "A1"
                },
                {
                    "word": "father",
                    "definition": "A male parent",
                    "timestamp_seconds": 300,
                    "context": "A good father",
                    "difficulty_level": "A1"
                },
                {
                    "word": "friend",
                    "definition": "A person you like",
                    "timestamp_seconds": 450,
                    "context": "My best friend",
                    "difficulty_level": "A1"
                }
            ],
            "learning_focus": ["family relationships", "basic emotions", "adventure vocabulary"],
            "cultural_notes": "This film teaches about family bonds and overcoming fears. The ocean setting introduces basic nature vocabulary.",
            "discussion_questions": [
                "Why is Marlin worried about Nemo?",
                "What does Marlin learn from Dory?",
                "How do friends help each other in the movie?"
            ],
            "is_premium": False,
            "coin_price": 0
        },
        {
            "title": "Toy Story",
            "original_title": "Toy Story",
            "year": 1995,
            "duration_minutes": 81,
            "level": "A1",
            "genre": ["Animation", "Comedy", "Family"],
            "description": "Toys come to life when humans are not around.",
            "plot_summary": "Woody, a cowboy doll, is Andy's favorite toy. When Buzz Lightyear, a new space toy, arrives, Woody becomes jealous. The two toys get lost and must work together to find their way back home. They learn about friendship and teamwork.",
            "director": "John Lasseter",
            "main_actors": ["Tom Hanks", "Tim Allen", "Don Rickles"],
            "language": "English",
            "subtitles_available": True,
            "interactive_subtitles": True,
            "cover_image": "https://example.com/toy-story.jpg",
            "trailer_url": "https://example.com/toy-story-trailer",
            "rating": 8.3,
            "difficulty_score": 1,
            "vocabulary_highlights": [
                {
                    "word": "toy",
                    "definition": "A plaything for children",
                    "timestamp_seconds": 60,
                    "context": "My favorite toy",
                    "difficulty_level": "A1"
                },
                {
                    "word": "friend",
                    "definition": "A person you like",
                    "timestamp_seconds": 240,
                    "context": "We are friends",
                    "difficulty_level": "A1"
                },
                {
                    "word": "home",
                    "definition": "The place where you live",
                    "timestamp_seconds": 480,
                    "context": "I want to go home",
                    "difficulty_level": "A1"
                }
            ],
            "learning_focus": ["toys and play", "friendship", "basic emotions"],
            "cultural_notes": "Classic American animation that teaches about jealousy, friendship, and cooperation.",
            "discussion_questions": [
                "Why is Woody jealous of Buzz?",
                "How do Woody and Buzz become friends?",
                "What makes a good friend?"
            ],
            "is_premium": False,
            "coin_price": 0
        }
    ],
    
    "A2": [
        {
            "title": "The King's Speech",
            "original_title": "The King's Speech",
            "year": 2010,
            "duration_minutes": 118,
            "level": "A2",
            "genre": ["Drama", "History"],
            "description": "King George VI struggles with a speech impediment.",
            "plot_summary": "King George VI of Britain struggles with a stammer. With the help of his speech therapist Lionel Logue, he learns to speak confidently and lead his country through World War II. It's a story of friendship and overcoming personal challenges.",
            "director": "Tom Hooper",
            "main_actors": ["Colin Firth", "Geoffrey Rush", "Helena Bonham Carter"],
            "language": "English",
            "subtitles_available": True,
            "interactive_subtitles": True,
            "cover_image": "https://example.com/kings-speech.jpg",
            "trailer_url": "https://example.com/kings-speech-trailer",
            "rating": 8.0,
            "difficulty_score": 4,
            "vocabulary_highlights": [
                {
                    "word": "speech",
                    "definition": "A formal talk to an audience",
                    "timestamp_seconds": 180,
                    "context": "The king's speech",
                    "difficulty_level": "A2"
                },
                {
                    "word": "therapist",
                    "definition": "A person who treats health problems",
                    "timestamp_seconds": 420,
                    "context": "My speech therapist",
                    "difficulty_level": "A2"
                },
                {
                    "word": "confidence",
                    "definition": "Belief in yourself",
                    "timestamp_seconds": 680,
                    "context": "I need confidence",
                    "difficulty_level": "A2"
                }
            ],
            "learning_focus": ["public speaking", "confidence building", "historical context"],
            "cultural_notes": "Based on true events, this film shows British culture and history during World War II.",
            "discussion_questions": [
                "Why is it hard for the king to speak?",
                "How does Lionel Logue help the king?",
                "What does confidence mean to you?"
            ],
            "is_premium": True,
            "coin_price": 50
        }
    ],
    
    "B1": [
        {
            "title": "The Social Network",
            "original_title": "The Social Network",
            "year": 2010,
            "duration_minutes": 120,
            "level": "B1",
            "genre": ["Drama", "Biography"],
            "description": "The story of Facebook's creation and its founders.",
            "plot_summary": "Mark Zuckerberg creates Facebook while at Harvard, but faces legal battles with his co-founders and twins who claim he stole their idea. The film explores friendship, betrayal, and the impact of social media on society.",
            "director": "David Fincher",
            "main_actors": ["Jesse Eisenberg", "Andrew Garfield", "Justin Timberlake"],
            "language": "English",
            "subtitles_available": True,
            "interactive_subtitles": True,
            "cover_image": "https://example.com/social-network.jpg",
            "trailer_url": "https://example.com/social-network-trailer",
            "rating": 7.7,
            "difficulty_score": 6,
            "vocabulary_highlights": [
                {
                    "word": "innovative",
                    "definition": "New and original",
                    "timestamp_seconds": 240,
                    "context": "An innovative idea",
                    "difficulty_level": "B1"
                },
                {
                    "word": "lawsuit",
                    "definition": "A legal case in court",
                    "timestamp_seconds": 580,
                    "context": "File a lawsuit",
                    "difficulty_level": "B1"
                },
                {
                    "word": "betrayal",
                    "definition": "Being disloyal to someone",
                    "timestamp_seconds": 920,
                    "context": "A story of betrayal",
                    "difficulty_level": "B1"
                }
            ],
            "learning_focus": ["technology vocabulary", "business terms", "ethical discussions"],
            "cultural_notes": "Explores the impact of social media on modern society and questions about innovation and ethics.",
            "discussion_questions": [
                "Is Facebook good or bad for society?",
                "Should friends go into business together?",
                "What makes someone successful?"
            ],
            "is_premium": True,
            "coin_price": 75
        }
    ],
    
    "B2": [
        {
            "title": "The Big Short",
            "original_title": "The Big Short",
            "year": 2015,
            "duration_minutes": 130,
            "level": "B2",
            "genre": ["Drama", "Biography", "Comedy"],
            "description": "Investors predict the 2008 financial crisis.",
            "plot_summary": "A group of investors discovers that the US housing market is unstable and bets against it. The film explains complex financial concepts while telling the story of the 2008 financial crisis.",
            "director": "Adam McKay",
            "main_actors": ["Christian Bale", "Steve Carell", "Ryan Gosling", "Brad Pitt"],
            "language": "English",
            "subtitles_available": True,
            "interactive_subtitles": True,
            "cover_image": "https://example.com/big-short.jpg",
            "trailer_url": "https://example.com/big-short-trailer",
            "rating": 7.8,
            "difficulty_score": 7,
            "vocabulary_highlights": [
                {
                    "word": "mortgage",
                    "definition": "A loan for buying property",
                    "timestamp_seconds": 320,
                    "context": "Housing mortgage",
                    "difficulty_level": "B2"
                },
                {
                    "word": "investment",
                    "definition": "Putting money into something to make profit",
                    "timestamp_seconds": 680,
                    "context": "Smart investment",
                    "difficulty_level": "B2"
                },
                {
                    "word": "corruption",
                    "definition": "Dishonest behavior by people in power",
                    "timestamp_seconds": 1040,
                    "context": "Financial corruption",
                    "difficulty_level": "B2"
                }
            ],
            "learning_focus": ["financial vocabulary", "economic concepts", "critical thinking"],
            "cultural_notes": "Explains the 2008 financial crisis in an accessible way, important for understanding modern economics.",
            "discussion_questions": [
                "What caused the 2008 financial crisis?",
                "Should the financial system be regulated?",
                "What lessons can we learn from this crisis?"
            ],
            "is_premium": True,
            "coin_price": 100
        }
    ],
    
    "C1": [
        {
            "title": "The Matrix",
            "original_title": "The Matrix",
            "year": 1999,
            "duration_minutes": 136,
            "level": "C1",
            "genre": ["Sci-Fi", "Action"],
            "description": "A computer hacker discovers the true nature of reality.",
            "plot_summary": "Neo discovers that the world he knows is actually a simulation created by machines. He joins a group of rebels to fight for humanity's freedom. The film explores philosophical questions about reality, consciousness, and free will.",
            "director": "The Wachowskis",
            "main_actors": ["Keanu Reeves", "Laurence Fishburne", "Carrie-Anne Moss"],
            "language": "English",
            "subtitles_available": True,
            "interactive_subtitles": True,
            "cover_image": "https://example.com/matrix.jpg",
            "trailer_url": "https://example.com/matrix-trailer",
            "rating": 8.7,
            "difficulty_score": 8,
            "vocabulary_highlights": [
                {
                    "word": "simulation",
                    "definition": "A computer model of a real system",
                    "timestamp_seconds": 480,
                    "context": "Computer simulation",
                    "difficulty_level": "C1"
                },
                {
                    "word": "consciousness",
                    "definition": "The state of being aware",
                    "timestamp_seconds": 720,
                    "context": "Human consciousness",
                    "difficulty_level": "C1"
                },
                {
                    "word": "philosophical",
                    "definition": "Related to the study of fundamental questions",
                    "timestamp_seconds": 1100,
                    "context": "Philosophical questions",
                    "difficulty_level": "C1"
                }
            ],
            "learning_focus": ["philosophical concepts", "technology vocabulary", "abstract thinking"],
            "cultural_notes": "Explores deep philosophical questions about reality, perception, and what it means to be human.",
            "discussion_questions": [
                "How do we know what is real?",
                "Is technology helping or controlling us?",
                "What does it mean to be free?"
            ],
            "is_premium": True,
            "coin_price": 150
        }
    ]
}

BOOKS_DATA = {
    "A1": [
        {
            "title": "Charlotte's Web",
            "author": "E.B. White",
            "year": 1952,
            "level": "A1",
            "genre": ["Children's Literature", "Fiction"],
            "pages": 184,
            "description": "A pig becomes friends with a spider who saves his life.",
            "plot_summary": "Wilbur is a pig who is afraid of being killed for food. Charlotte, a spider, becomes his friend and writes messages in her web to make people think Wilbur is special. It's a beautiful story about friendship and sacrifice.",
            "main_characters": ["Wilbur", "Charlotte", "Fern", "Templeton"],
            "setting": "A farm in rural America",
            "themes": ["friendship", "life and death", "loyalty"],
            "cover_image": "https://example.com/charlottes-web.jpg",
            "rating": 4.2,
            "difficulty_score": 2,
            "vocabulary_highlights": [
                {
                    "word": "spider",
                    "definition": "A small animal with eight legs",
                    "chapter": 3,
                    "context": "Charlotte the spider",
                    "difficulty_level": "A1"
                },
                {
                    "word": "friend",
                    "definition": "A person you like and trust",
                    "chapter": 5,
                    "context": "Best friends forever",
                    "difficulty_level": "A1"
                },
                {
                    "word": "farm",
                    "definition": "A place where animals are kept",
                    "chapter": 1,
                    "context": "Life on the farm",
                    "difficulty_level": "A1"
                }
            ],
            "learning_focus": ["animal vocabulary", "friendship words", "simple past tense"],
            "cultural_notes": "Classic American children's literature that teaches about life cycles and friendship.",
            "discussion_questions": [
                "Why does Charlotte help Wilbur?",
                "What makes someone a good friend?",
                "How do the characters show they care?"
            ],
            "reading_quests": [
                {
                    "quest_name": "Farm Vocabulary",
                    "description": "Find 10 words related to farm animals",
                    "target_words": 10,
                    "reward_coins": 20
                },
                {
                    "quest_name": "Friendship Actions",
                    "description": "Find 5 things friends do for each other",
                    "target_words": 5,
                    "reward_coins": 15
                }
            ],
            "is_premium": False,
            "coin_price": 0
        },
        {
            "title": "The Very Hungry Caterpillar",
            "author": "Eric Carle",
            "year": 1969,
            "level": "A1",
            "genre": ["Children's Picture Book"],
            "pages": 24,
            "description": "A caterpillar eats and eats until becoming a butterfly.",
            "plot_summary": "A small caterpillar hatches from an egg and eats his way through various foods. He gets a stomach ache, eats a green leaf, and then builds a cocoon. Two weeks later, he emerges as a beautiful butterfly.",
            "main_characters": ["The Caterpillar"],
            "setting": "Nature/Garden",
            "themes": ["growth", "transformation", "nutrition"],
            "cover_image": "https://example.com/hungry-caterpillar.jpg",
            "rating": 4.5,
            "difficulty_score": 1,
            "vocabulary_highlights": [
                {
                    "word": "caterpillar",
                    "definition": "A small creature that becomes a butterfly",
                    "chapter": 1,
                    "context": "The hungry caterpillar",
                    "difficulty_level": "A1"
                },
                {
                    "word": "butterfly",
                    "definition": "An insect with colorful wings",
                    "chapter": 7,
                    "context": "Beautiful butterfly",
                    "difficulty_level": "A1"
                },
                {
                    "word": "eat",
                    "definition": "To put food in your mouth",
                    "chapter": 2,
                    "context": "I like to eat",
                    "difficulty_level": "A1"
                }
            ],
            "learning_focus": ["food vocabulary", "days of the week", "numbers", "life cycles"],
            "cultural_notes": "Perfect for learning basic vocabulary, numbers, and the concept of transformation.",
            "discussion_questions": [
                "What does the caterpillar eat?",
                "How does he change?",
                "What is your favorite food?"
            ],
            "reading_quests": [
                {
                    "quest_name": "Food Words",
                    "description": "Find all the foods the caterpillar eats",
                    "target_words": 15,
                    "reward_coins": 25
                },
                {
                    "quest_name": "Numbers",
                    "description": "Count how many things he eats on each day",
                    "target_words": 7,
                    "reward_coins": 20
                }
            ],
            "is_premium": False,
            "coin_price": 0
        }
    ],
    
    "A2": [
        {
            "title": "Harry Potter and the Philosopher's Stone",
            "author": "J.K. Rowling",
            "year": 1997,
            "level": "A2",
            "genre": ["Fantasy", "Adventure"],
            "pages": 223,
            "description": "A boy discovers he is a wizard and goes to magic school.",
            "plot_summary": "Harry Potter lives with his cruel relatives until he learns he is a wizard on his 11th birthday. He attends Hogwarts School of Witchcraft and Wizardry, makes friends, and discovers the truth about his parents' death.",
            "main_characters": ["Harry Potter", "Hermione Granger", "Ron Weasley", "Albus Dumbledore"],
            "setting": "Hogwarts School of Witchcraft and Wizardry",
            "themes": ["friendship", "courage", "good vs evil"],
            "cover_image": "https://example.com/harry-potter-1.jpg",
            "rating": 4.7,
            "difficulty_score": 3,
            "vocabulary_highlights": [
                {
                    "word": "wizard",
                    "definition": "A person who can do magic",
                    "chapter": 4,
                    "context": "Harry is a wizard",
                    "difficulty_level": "A2"
                },
                {
                    "word": "magic",
                    "definition": "The power to make impossible things happen",
                    "chapter": 5,
                    "context": "Magic school",
                    "difficulty_level": "A2"
                },
                {
                    "word": "courage",
                    "definition": "Bravery when facing danger",
                    "chapter": 12,
                    "context": "Show courage",
                    "difficulty_level": "A2"
                }
            ],
            "learning_focus": ["fantasy vocabulary", "school words", "friendship terms", "descriptive adjectives"],
            "cultural_notes": "Modern classic that introduced millions to reading. British cultural references and school life.",
            "discussion_questions": [
                "Why is friendship important to Harry?",
                "What makes someone brave?",
                "How is Hogwarts different from your school?"
            ],
            "reading_quests": [
                {
                    "quest_name": "Magic Words",
                    "description": "Find 15 magic-related words",
                    "target_words": 15,
                    "reward_coins": 30
                },
                {
                    "quest_name": "Character Traits",
                    "description": "Find words describing characters",
                    "target_words": 10,
                    "reward_coins": 25
                }
            ],
            "is_premium": True,
            "coin_price": 50
        }
    ],
    
    "B1": [
        {
            "title": "The Giver",
            "author": "Lois Lowry",
            "year": 1993,
            "level": "B1",
            "genre": ["Dystopian Fiction", "Young Adult"],
            "pages": 179,
            "description": "A boy lives in a perfect world without pain or choice.",
            "plot_summary": "Jonas lives in a community where everything is controlled - no pain, no fear, no choices. At 12, he becomes the Receiver of Memories and learns about the past. He must decide whether to accept his world or seek something more.",
            "main_characters": ["Jonas", "The Giver", "Gabriel", "Asher"],
            "setting": "A controlled future community",
            "themes": ["memory", "choice", "individuality vs conformity"],
            "cover_image": "https://example.com/giver.jpg",
            "rating": 4.1,
            "difficulty_score": 5,
            "vocabulary_highlights": [
                {
                    "word": "community",
                    "definition": "A group of people living together",
                    "chapter": 2,
                    "context": "Our community",
                    "difficulty_level": "B1"
                },
                {
                    "word": "memory",
                    "definition": "Something you remember from the past",
                    "chapter": 10,
                    "context": "Precious memories",
                    "difficulty_level": "B1"
                },
                {
                    "word": "choice",
                    "definition": "The act of selecting something",
                    "chapter": 13,
                    "context": "Make a choice",
                    "difficulty_level": "B1"
                }
            ],
            "learning_focus": ["abstract concepts", "emotional vocabulary", "social structure terms"],
            "cultural_notes": "Explores important questions about society, freedom, and what makes us human.",
            "discussion_questions": [
                "Is a perfect world possible?",
                "Are painful memories important?",
                "What makes life meaningful?"
            ],
            "reading_quests": [
                {
                    "quest_name": "Emotion Words",
                    "description": "Find 20 emotion-related words",
                    "target_words": 20,
                    "reward_coins": 40
                },
                {
                    "quest_name": "Society Words",
                    "description": "Find words about rules and community",
                    "target_words": 15,
                    "reward_coins": 35
                }
            ],
            "is_premium": True,
            "coin_price": 75
        }
    ],
    
    "B2": [
        {
            "title": "1984",
            "author": "George Orwell",
            "year": 1949,
            "level": "B2",
            "genre": ["Dystopian Fiction", "Political Fiction"],
            "pages": 328,
            "description": "A man rebels against a totalitarian government that controls everything.",
            "plot_summary": "Winston Smith lives in Oceania, where Big Brother watches everyone and the government controls history and language. Winston secretly rebels by keeping a diary and falling in love, but the Thought Police eventually catch him.",
            "main_characters": ["Winston Smith", "Julia", "O'Brien", "Big Brother"],
            "setting": "London, Oceania (1984)",
            "themes": ["totalitarianism", "surveillance", "truth vs reality", "individual freedom"],
            "cover_image": "https://example.com/1984.jpg",
            "rating": 4.4,
            "difficulty_score": 7,
            "vocabulary_highlights": [
                {
                    "word": "totalitarian",
                    "definition": "Relating to a government with total control",
                    "chapter": 1,
                    "context": "Totalitarian regime",
                    "difficulty_level": "B2"
                },
                {
                    "word": "surveillance",
                    "definition": "Close observation of people",
                    "chapter": 3,
                    "context": "Government surveillance",
                    "difficulty_level": "B2"
                },
                {
                    "word": "rebellion",
                    "definition": "Fighting against authority",
                    "chapter": 8,
                    "context": "Act of rebellion",
                    "difficulty_level": "B2"
                }
            ],
            "learning_focus": ["political vocabulary", "abstract concepts", "critical thinking terms"],
            "cultural_notes": "Classic dystopian novel that explores themes still relevant today about privacy and freedom.",
            "discussion_questions": [
                "Can governments control thought?",
                "Is privacy important?",
                "What is truth?"
            ],
            "reading_quests": [
                {
                    "quest_name": "Political Terms",
                    "description": "Find 25 political/government words",
                    "target_words": 25,
                    "reward_coins": 50
                },
                {
                    "quest_name": "Control Words",
                    "description": "Find words related to control and power",
                    "target_words": 20,
                    "reward_coins": 45
                }
            ],
            "is_premium": True,
            "coin_price": 100
        }
    ],
    
    "C1": [
        {
            "title": "To Kill a Mockingbird",
            "author": "Harper Lee",
            "year": 1960,
            "level": "C1",
            "genre": ["Classic Literature", "Southern Gothic"],
            "pages": 281,
            "description": "A lawyer defends a black man in racist Southern town.",
            "plot_summary": "Scout Finch grows up in Maycomb, Alabama during the 1930s. Her father, Atticus, defends Tom Robinson, a black man falsely accused of rape. Through this experience and her relationship with mysterious neighbor Boo Radley, Scout learns about justice, prejudice, and human dignity.",
            "main_characters": ["Scout Finch", "Atticus Finch", "Jem Finch", "Boo Radley", "Tom Robinson"],
            "setting": "Maycomb, Alabama, 1930s",
            "themes": ["racial injustice", "moral growth", "social class", "innocence vs experience"],
            "cover_image": "https://example.com/mockingbird.jpg",
            "rating": 4.8,
            "difficulty_score": 8,
            "vocabulary_highlights": [
                {
                    "word": "prejudice",
                    "definition": "Unfair opinion without enough knowledge",
                    "chapter": 9,
                    "context": "Racial prejudice",
                    "difficulty_level": "C1"
                },
                {
                    "word": "integrity",
                    "definition": "Being honest and having strong moral principles",
                    "chapter": 11,
                    "context": "A man of integrity",
                    "difficulty_level": "C1"
                },
                {
                    "word": "empathy",
                    "definition": "Understanding and sharing others' feelings",
                    "chapter": 3,
                    "context": "Learn empathy",
                    "difficulty_level": "C1"
                }
            ],
            "learning_focus": ["social justice vocabulary", "moral concepts", "Southern American culture", "legal terms"],
            "cultural_notes": "Important American novel addressing racism and moral courage. Essential for understanding American literature and history.",
            "discussion_questions": [
                "Why is Atticus a hero?",
                "How does Scout grow and change?",
                "What does justice mean?"
            ],
            "reading_quests": [
                {
                    "quest_name": "Moral Concepts",
                    "description": "Find 30 words related to morality and justice",
                    "target_words": 30,
                    "reward_coins": 60
                },
                {
                    "quest_name": "Social Issues",
                    "description": "Find words about society and class",
                    "target_words": 25,
                    "reward_coins": 55
                }
            ],
            "is_premium": True,
            "coin_price": 150
        }
    ]
}

# Learning paths for media consumption
MEDIA_LEARNING_PATHS = [
    {
        "name": "Beginner Movie Watcher",
        "description": "Start with simple animated movies",
        "target_level": "A1",
        "media_items": [
            {"type": "movie", "title": "Toy Story", "order": 1},
            {"type": "movie", "title": "Finding Nemo", "order": 2}
        ],
        "learning_goals": [
            "Understand basic conversation",
            "Learn everyday vocabulary",
            "Follow simple storylines"
        ],
        "estimated_duration_hours": 4,
        "coin_reward": 50
    },
    {
        "name": "Classic Literature Explorer",
        "description": "Read important English literature",
        "target_level": "B2",
        "media_items": [
            {"type": "book", "title": "1984", "order": 1},
            {"type": "book", "title": "To Kill a Mockingbird", "order": 2}
        ],
        "learning_goals": [
            "Understand complex themes",
            "Analyze literary techniques",
            "Discuss social issues"
        ],
        "estimated_duration_hours": 20,
        "coin_reward": 200
    }
]
