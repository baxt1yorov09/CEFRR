#!/usr/bin/env python3
"""
Sample lessons data for CEFR English Learning Platform
Contains structured lessons with categories for all CEFR levels
"""

LESSON_CATEGORIES = [
    {
        "name": "Basic Grammar",
        "slug": "basic-grammar",
        "description": "Fundamental grammar concepts for beginners",
        "icon": "grammar",
        "color": "#3B82F6",
        "sort_order": 1
    },
    {
        "name": "Vocabulary Building",
        "slug": "vocabulary-building",
        "description": "Expand your English vocabulary",
        "icon": "book",
        "color": "#10B981",
        "sort_order": 2
    },
    {
        "name": "Speaking Practice",
        "slug": "speaking-practice",
        "description": "Improve your speaking and pronunciation",
        "icon": "microphone",
        "color": "#F59E0B",
        "sort_order": 3
    },
    {
        "name": "Listening Skills",
        "slug": "listening-skills",
        "description": "Develop your listening comprehension",
        "icon": "headphones",
        "color": "#8B5CF6",
        "sort_order": 4
    },
    {
        "name": "Reading Comprehension",
        "slug": "reading-comprehension",
        "description": "Practice reading and understanding texts",
        "icon": "reading",
        "color": "#EF4444",
        "sort_order": 5
    },
    {
        "name": "Writing Skills",
        "slug": "writing-skills",
        "description": "Learn to write better in English",
        "icon": "pen",
        "color": "#06B6D4",
        "sort_order": 6
    },
    {
        "name": "Business English",
        "slug": "business-english",
        "description": "Professional English for the workplace",
        "icon": "briefcase",
        "color": "#6366F1",
        "sort_order": 7
    },
    {
        "name": "Exam Preparation",
        "slug": "exam-preparation",
        "description": "Prepare for English proficiency exams",
        "icon": "test",
        "color": "#84CC16",
        "sort_order": 8
    }
]

LESSONS = {
    "A1": [
        {
            "title": "Introduction to Be Verb",
            "description": "Learn how to use 'am', 'is', 'are' in simple sentences",
            "content": """# The Verb 'To Be' in English

## What is the verb 'to be'?

The verb 'to be' is one of the most important verbs in English. We use it to talk about:
- Who we are
- What things are
- Where people or things are
- How people or things are

## Forms of 'to be'

| Person | Singular | Plural |
|--------|----------|--------|
| First person | I **am** | We **are** |
| Second person | You **are** | You **are** |
| Third person | He/She/It **is** | They **are** |

## Examples

**Positive sentences:**
- I **am** a student.
- She **is** happy.
- They **are** at home.

**Negative sentences:**
- I **am not** tired.
- He **is not** (isn't) here.
- We **are not** (aren't) busy.

**Questions:**
- **Am** I late?
- **Is** she a doctor?
- **Are** you ready?

## Practice Exercise

Complete the sentences with the correct form of 'to be':

1. I _____ from Spain.
2. She _____ 25 years old.
3. They _____ my friends.
4. We _____ in the classroom.
5. He _____ a teacher.

## Answers

1. am
2. is
3. are
4. are
5. is

## Tips

- Remember: 'is' for he/she/it, 'are' for we/you/they, 'am' for I
- In questions, the verb comes first: Are you...? Is he...?
- Use contractions in speaking: isn't, aren't, I'm""",
            "level": "A1",
            "category_slug": "basic-grammar",
            "duration_minutes": 30,
            "difficulty_score": 1,
            "tags": ["grammar", "verbs", "basic"],
            "coin_reward": 10,
            "xp_reward": 20,
            "is_premium": False,
            "is_published": True
        },
        {
            "title": "Numbers 1-100",
            "description": "Learn to count and use numbers in English",
            "content": """# Numbers in English

## Numbers 1-20

1 - one  
2 - two  
3 - three  
4 - four  
5 - five  
6 - six  
7 - seven  
8 - eight  
9 - nine  
10 - ten  
11 - eleven  
12 - twelve  
13 - thirteen  
14 - fourteen  
15 - fifteen  
16 - sixteen  
17 - seventeen  
18 - eighteen  
19 - nineteen  
20 - twenty  

## Tens (20-90)

20 - twenty  
30 - thirty  
40 - forty  
50 - fifty  
60 - sixty  
70 - seventy  
80 - eighty  
90 - ninety  

## Numbers 21-99

For numbers 21-99, we use: tens + hyphen + ones

Examples:
- 21 = twenty-one
- 35 = thirty-five
- 48 = forty-eight
- 67 = sixty-seven
- 89 = eighty-nine
- 99 = ninety-nine

## Number 100

100 = one hundred

## Using Numbers in Sentences

**Age:**
- I am 25 years old.
- She is 30.

**Time:**
- It's 10:30 (ten thirty).
- The meeting is at 2:00 (two o'clock).

**Price:**
- This book costs $15 (fifteen dollars).
- The ticket is £50 (fifty pounds).

**Quantity:**
- I have 3 brothers.
- There are 20 students in the class.

## Practice

Write these numbers in words:

1. 45
2. 72
3. 18
4. 90
5. 33

## Answers

1. forty-five
2. seventy-two
3. eighteen
4. ninety
5. thirty-three

## Tips

- Pay attention to spelling: forty (not fourty)
- Use hyphens for numbers 21-99
- Practice saying numbers out loud""",
            "level": "A1",
            "category_slug": "vocabulary-building",
            "duration_minutes": 25,
            "difficulty_score": 1,
            "tags": ["numbers", "vocabulary", "basic"],
            "coin_reward": 10,
            "xp_reward": 20,
            "is_premium": False,
            "is_published": True
        },
        {
            "title": "Greetings and Introductions",
            "description": "Learn how to greet people and introduce yourself",
            "content": """# Greetings and Introductions

## Basic Greetings

**Formal:**
- Good morning
- Good afternoon
- Good evening
- Hello
- Nice to meet you

**Informal:**
- Hi
- Hey
- What's up?
- How's it going?

## Introducing Yourself

**Basic introduction:**
- My name is [Name].
- I'm from [Country/City].
- I'm a [Job/Student].
- Nice to meet you.

**Example:**
- Hello, my name is Maria.
- I'm from Spain.
- I'm a student.
- Nice to meet you.

## Asking for Information

**Name:**
- What's your name?
- Could you tell me your name?

**Origin:**
- Where are you from?
- Where do you come from?

**Job/Status:**
- What do you do?
- Are you a student?

## Responding to Introductions

**When someone introduces themselves:**
- Nice to meet you too.
- It's a pleasure to meet you.
- Glad to meet you.

## Practice Dialogues

**Dialogue 1:**
A: Hello, my name is John.
B: Hi John, I'm Sarah. Nice to meet you.
A: Nice to meet you too, Sarah. Where are you from?
B: I'm from Canada. And you?
A: I'm from the United States.

**Dialogue 2:**
A: Good morning!
B: Good morning! How are you?
A: I'm fine, thank you. And you?
B: I'm very well, thanks.

## Useful Phrases

- Excuse me, what's your name?
- Pleased to meet you.
- How do you spell your name?
- Where do you live?
- What's your phone number?

## Cultural Tips

- In English-speaking countries, it's common to shake hands when meeting someone for the first time
- Maintain eye contact during introductions
- Use "Mr." for men, "Mrs." or "Ms." for women in formal situations

## Practice Exercise

Complete the dialogue:

A: Hi, _____ name is Peter.
B: Hello Peter, I'm Lisa. Nice to _____ you.
A: Nice to meet you _____. Where are you _____?
B: I'm _____ Australia.

## Answers

A: Hi, my name is Peter.
B: Hello Peter, I'm Lisa. Nice to meet you.
A: Nice to meet you too. Where are you from?
B: I'm from Australia.""",
            "level": "A1",
            "category_slug": "speaking-practice",
            "duration_minutes": 35,
            "difficulty_score": 2,
            "tags": ["speaking", "conversation", "social"],
            "coin_reward": 15,
            "xp_reward": 25,
            "is_premium": False,
            "is_published": True
        }
    ],
    
    "A2": [
        {
            "title": "Present Simple vs Present Continuous",
            "description": "Learn when to use present simple and present continuous",
            "content": """# Present Simple vs Present Continuous

## Present Simple

We use present simple for:
- **Habits and routines**: I wake up at 7 AM every day.
- **Facts and truths**: The sun rises in the east.
- **Permanent situations**: She works in a bank.
- **Schedules**: The train leaves at 3 PM.

**Form:**
- Positive: I/You/We/They + verb, He/She/It + verb-s
- Negative: don't/doesn't + verb
- Question: Do/Does + subject + verb?

**Examples:**
- I work in an office.
- She doesn't like coffee.
- Do you speak English?

## Present Continuous

We use present continuous for:
- **Actions happening now**: I am studying right now.
- **Temporary situations**: I'm living with my parents this month.
- **Future arrangements**: I'm meeting Sarah tomorrow.
- **Changing situations**: The climate is getting warmer.

**Form:**
- am/is/are + verb-ing

**Examples:**
- I am reading a book.
- She isn't watching TV.
- Are they listening to music?

## Key Differences

| Present Simple | Present Continuous |
|----------------|-------------------|
| I work every day. | I am working now. |
| She plays tennis. | She is playing tennis. |
| They live in London. | They are living in London (temporary). |

## Signal Words

**Present Simple:**
- always, usually, often, sometimes, never
- every day/week/month
- on Mondays, in the morning

**Present Continuous:**
- now, right now, at the moment
- today, this week, this month
- Look! Listen!

## Practice Exercise

Choose the correct tense:

1. I usually _____ (work) from 9 to 5.
2. Look! It _____ (rain) outside.
3. She _____ (study) French this year.
4. They _____ (go) to the gym on Mondays.
5. We _____ (have) dinner right now.

## Answers

1. work
2. is raining
3. is studying
4. go
5. are having

## Common Mistakes

- Don't use present continuous for habits: ❌ I am waking up at 7 AM every day.
- Don't use present simple for actions now: ❌ I read a book now.
- Remember spelling rules for -ing: study → studying, run → running

## Tips

- Ask yourself: Is this a habit/routine? → Present Simple
- Ask yourself: Is this happening now or temporary? → Present Continuous""",
            "level": "A2",
            "category_slug": "basic-grammar",
            "duration_minutes": 40,
            "difficulty_score": 3,
            "tags": ["grammar", "tenses", "verbs"],
            "coin_reward": 20,
            "xp_reward": 30,
            "is_premium": False,
            "is_published": True
        }
    ],
    
    "B1": [
        {
            "title": "Conditionals: First and Second Conditional",
            "description": "Learn to talk about real and hypothetical situations",
            "content": """# Conditionals: First and Second Conditional

## First Conditional

We use the first conditional for real and possible situations in the future.

**Structure:**
If + present simple, ... will + base verb

**Examples:**
- If it rains, I will stay home.
- If you study hard, you will pass the exam.
- If I have time, I will call you.

**We can also use:**
- If + present simple, ... may/might/could + base verb (possibility)
- If + present simple, ... imperative (instruction)

**Examples:**
- If it rains, you might need an umbrella.
- If you see John, tell him I called.

## Second Conditional

We use the second conditional for hypothetical or unlikely situations.

**Structure:**
If + past simple, ... would + base verb

**Examples:**
- If I had a million dollars, I would travel the world.
- If I were you, I would apologize.
- If we lived closer, we would visit more often.

**Note:** With 'I/he/she/it', we often use 'were' instead of 'was' in conditional sentences.

## Comparison

| First Conditional | Second Conditional |
|-------------------|-------------------|
| If I have money, I will buy a car. (real possibility) | If I had money, I would buy a car. (hypothetical) |
| If it rains, we will cancel the picnic. (real) | If it rained, we would cancel the picnic. (unlikely) |

## Mixed Conditionals

Sometimes we mix conditions and results:

**Past condition → Present result:**
- If I had studied harder, I would have a better job now.

**Present condition → Past result:**
- If I were more organized, I wouldn't have missed the deadline.

## Other Variations

**Unless** (means 'if not'):
- Unless you hurry, you'll be late. (= If you don't hurry...)
- I'll go unless it rains. (= I'll go if it doesn't rain...)

**As long as / Provided that:**
- You can come as long as you bring your own food.
- We'll have a picnic provided that the weather is good.

## Practice Exercise

Choose the correct conditional:

1. If I _____ (have) more time, I would learn Spanish.
2. If you _____ (not hurry), you'll miss the train.
3. If I were rich, I _____ (buy) a house by the sea.
4. If she studies hard, she _____ (pass) the test.
5. If we _____ (know) the answer, we would tell you.

## Answers

1. had
2. don't hurry
3. would buy
4. will pass
5. knew

## Writing Practice

Complete these sentences:

1. If I were the president...
2. If I have free time this weekend...
3. If I could speak perfect English...
4. If the weather is nice tomorrow...
5. If I had studied more for the last test...

## Common Mistakes

- Don't use 'will' in the if-clause: ❌ If it will rain...
- Remember the past simple in second conditional: ❌ If I have money...
- Use 'were' for all subjects in second conditional: If I were you...""",
            "level": "B1",
            "category_slug": "basic-grammar",
            "duration_minutes": 45,
            "difficulty_score": 5,
            "tags": ["grammar", "conditionals", "hypothetical"],
            "coin_reward": 25,
            "xp_reward": 40,
            "is_premium": True,
            "is_published": True
        }
    ],
    
    "B2": [
        {
            "title": "Advanced Vocabulary: Academic and Professional Contexts",
            "description": "Expand your vocabulary with academic and professional terms",
            "content": """# Advanced Vocabulary for Academic and Professional Contexts

## Academic Vocabulary

### Verbs for Analysis and Discussion

**Analyze** - examine something in detail
- We need to analyze the data carefully.
- The scientist analyzed the results.

**Evaluate** - assess the value or significance
- It's important to evaluate all options.
- The committee will evaluate the proposal.

**Synthesize** - combine different elements
- Students learn to synthesize information from various sources.
- The report synthesizes years of research.

**Hypothesize** - propose a theory
- Researchers hypothesize about the causes.
- She hypothesized that temperature affects growth.

### Nouns for Concepts and Ideas

**Methodology** - the system of methods used in research
- The study's methodology was sound.
- We need to improve our research methodology.

**Paradigm** - a typical example or pattern
- This represents a new paradigm in education.
- The scientific paradigm has shifted.

**Discourse** - written or spoken communication
- The political discourse was heated.
- Academic discourse requires precision.

**Criterion** (plural: criteria) - a standard for judgment
- The selection criteria were strict.
- What are the criteria for success?

## Professional Vocabulary

### Business and Management

**Implement** - put a plan into action
- We will implement the new strategy next month.
- The company implemented safety measures.

**Leverage** - use something to maximum advantage
- We can leverage our existing resources.
- She leveraged her network to find opportunities.

**Optimize** - make the best or most effective use of
- We need to optimize our workflow.
- The team optimized the production process.

**Facilitate** - make easier or help bring about
- The manager facilitated the discussion.
- Technology facilitates communication.

### Communication Skills

**Articulate** - express ideas clearly
- She can articulate complex ideas well.
- He articulated his position clearly.

**Elaborate** - provide more detail
- Could you elaborate on that point?
- The speaker elaborated on the main themes.

**Mediate** - intervene in a dispute
- She will mediate the negotiations.
- We need someone to mediate this conflict.

**Negotiate** - discuss to reach agreement
- They will negotiate the contract terms.
- She negotiated a better salary.

## Context Examples

### Academic Context

"The research team employed a mixed **methodology** to **analyze** the data. They **hypothesized** that social media usage would correlate with academic performance. After **evaluating** the results, they were able to **synthesize** their findings into a comprehensive report that challenges the current **paradigm** in educational psychology."

### Business Context

"Our goal is to **implement** a new customer service strategy. We need to **leverage** technology to **optimize** our response times. The manager will **facilitate** the training sessions, while team leaders will **articulate** the new procedures clearly. We must **negotiate** with vendors for better terms and **mediate** any conflicts that arise during the transition."

## Practice Exercises

### Exercise 1: Choose the correct word

1. We need to _____ the effectiveness of our marketing campaign. (analyze/evaluate)
2. The professor will _____ on the main points of the lecture. (elaborate/articulate)
3. It's important to _____ all available resources. (leverage/optimize)
4. The research _____ was approved by the ethics committee. (methodology/paradigm)
5. She will _____ the dispute between the two departments. (mediate/negotiate)

### Exercise 2: Use the words in sentences

Use these words in your own sentences:
- Implement
- Synthesize
- Criterion
- Articulate
- Facilitate

## Advanced Usage Tips

1. **Collocations:** Learn words that commonly go together
   - Conduct research (not do research)
   - Reach a consensus (not make a consensus)
   - Pose a question (not ask a question)

2. **Register:** Choose words appropriate for the context
   - Formal: utilize, commence, ascertain
   - Semi-formal: use, begin, find out
   - Informal: get, start, figure out

3. **Precision:** Use specific words instead of general ones
   - Instead of "good," use: effective, efficient, beneficial, advantageous
   - Instead of "bad," use: ineffective, detrimental, harmful, adverse

## Writing Practice

Write a paragraph about your field of study or work using at least 5 words from this lesson.

Example:
"In my work as a data analyst, I need to **analyze** large datasets to **evaluate** business performance. Our **methodology** involves **optimizing** algorithms to **synthesize** information from multiple sources. The main **criterion** for success is accuracy, and I must **articulate** findings clearly to stakeholders who may not have technical backgrounds.""",
            "level": "B2",
            "category_slug": "vocabulary-building",
            "duration_minutes": 50,
            "difficulty_score": 6,
            "tags": ["vocabulary", "academic", "professional", "advanced"],
            "coin_reward": 30,
            "xp_reward": 50,
            "is_premium": True,
            "is_published": True
        }
    ],
    
    "C1": [
        {
            "title": "Critical Thinking and Argumentation",
            "description": "Develop skills for logical reasoning and persuasive arguments",
            "content": """# Critical Thinking and Argumentation

## Understanding Arguments

An argument consists of:
- **Claim/Thesis**: The main point you want to prove
- **Evidence**: Facts, data, examples that support your claim
- **Reasoning**: The logical connection between evidence and claim
- **Counterarguments**: Anticipating and addressing opposing views

## Types of Reasoning

### Deductive Reasoning
Moves from general principles to specific conclusions.

**Structure:**
- Premise 1: All mammals are warm-blooded.
- Premise 2: Whales are mammals.
- Conclusion: Therefore, whales are warm-blooded.

### Inductive Reasoning
Moves from specific observations to general conclusions.

**Example:**
- Observation: Every swan I've seen is white.
- Conclusion: Therefore, all swans are probably white.

### Abductive Reasoning
Inference to the best explanation.

**Example:**
- Observation: The grass is wet.
- Possible explanations: It rained, the sprinklers were on, there was dew.
- Best explanation: It probably rained (based on additional evidence).

## Logical Fallacies to Avoid

### Ad Hominem
Attacking the person instead of the argument.
- ❌ "You can't trust John's economic theory because he's a terrible driver."

### Straw Man
Misrepresenting someone's argument to make it easier to attack.
- ❌ "Person A: We need more environmental regulations. Person B: So you want to destroy the economy?"

### False Dichotomy
Presenting only two options when more exist.
- ❌ "Either you're with us or against us."

### Slippery Slope
Arguing that a small step will lead to extreme consequences.
- ❌ "If we allow students to use calculators, soon they won't be able to do any math."

### Appeal to Authority
Claiming something is true because an authority said it, without evidence.
- ❌ "Dr. Smith says this diet works, so it must be effective."

## Building Strong Arguments

### 1. Clear Thesis Statement
Your main claim should be:
- Specific and focused
- Debatable (not a fact)
- Reasonable to defend

**Weak:** "Climate change is bad."
**Strong:** "Implementing carbon pricing policies is the most effective market-based approach to reducing greenhouse gas emissions in developed nations."

### 2. Quality Evidence
Use:
- Statistical data from reliable sources
- Expert opinions with credentials
- Historical examples
- Scientific studies
- Personal anecdotes (as illustration, not proof)

### 3. Logical Structure
- **Introduction**: Present your thesis and roadmap
- **Body paragraphs**: Each addressing one aspect with evidence
- **Counterarguments**: Address opposing views fairly
- **Conclusion**: Summarize and reinforce your thesis

## Argumentation Strategies

### Ethos (Credibility)
Establish your authority and trustworthiness:
- Demonstrate knowledge of the topic
- Acknowledge limitations
- Use reliable sources
- Maintain professional tone

### Pathos (Emotion)
Appeal to emotions appropriately:
- Use vivid examples
- Tell compelling stories
- Connect to shared values
- Avoid manipulation

### Logos (Logic)
Build a rational case:
- Use clear reasoning
- Provide sufficient evidence
- Address counterarguments
- Maintain logical consistency

## Practice: Analyzing Arguments

### Text for Analysis:
*"Social media platforms should be regulated by governments to prevent the spread of misinformation. These platforms have become the primary source of news for many people, and the rapid spread of false information can have serious consequences for democracy. While some argue this violates free speech, the harm to society outweighs individual rights in this case."*

### Questions for Analysis:
1. What is the main claim?
2. What evidence is provided?
3. What counterargument is addressed?
4. What type of reasoning is primarily used?
5. What assumptions underlie the argument?

## Writing Practice

### Task: Write an argumentative essay

Choose one of these topics and write a 500-word argument:

1. Should artificial intelligence be regulated?
2. Is remote work more productive than office work?
3. Should college education be free for all citizens?

### Structure to Follow:

**Introduction (100 words)**
- Hook the reader
- Provide context
- State your thesis clearly

**Body Paragraph 1 (100 words)**
- First main point with evidence
- Explain reasoning

**Body Paragraph 2 (100 words)**
- Second main point with evidence
- Explain reasoning

**Counterargument (100 words)**
- Present opposing view fairly
- Refute with evidence/reasoning

**Conclusion (100 words)**
- Summarize main points
- Restate thesis
- Final thought

## Critical Questions to Ask

When evaluating any argument, ask:
1. What assumptions are being made?
2. Is the evidence sufficient and reliable?
3. Are there alternative explanations?
4. What are the implications of accepting this argument?
5. Who benefits from this argument?

## Advanced Techniques

### Concession
Acknowledging valid points from opposing arguments:
"While critics rightly point out that regulation may stifle innovation, the potential harm to democratic processes necessitates careful oversight."

### Qualification
Limiting your claims to make them more defensible:
"In most democratic societies with established media ecosystems, government regulation of social media could significantly reduce misinformation without substantially harming free expression."

### Reframing
Looking at the issue from a different perspective:
"Rather than viewing this as a conflict between free speech and truth, we should consider it as balancing individual rights with collective responsibility."

This approach to argumentation will help you engage in sophisticated academic and professional discourse while maintaining intellectual honesty and persuasive power.""",
            "level": "C1",
            "category_slug": "writing-skills",
            "duration_minutes": 60,
            "difficulty_score": 8,
            "tags": ["critical thinking", "argumentation", "logic", "academic writing"],
            "coin_reward": 40,
            "xp_reward": 75,
            "is_premium": True,
            "is_published": True
        }
    ]
}
