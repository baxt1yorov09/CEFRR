# Sample Data for CEFR English Learning Platform

This directory contains comprehensive sample data for the CEFR English Learning Platform. All data is structured according to CEFR levels (A1-C2) and includes Uzbek translations where appropriate.

## 📁 File Structure

```
data/
├── README.md                           # This file
├── words_dictionary.json              # Basic word dictionary
├── vocabulary_sample_data.py          # Vocabulary words and sets
├── reading_sample_data.py             # Reading articles and challenges
├── lessons_sample_data.py             # Lessons and categories
├── media_sample_data.py               # Movies and books
├── tests_sample_data.py               # Tests and assessments
├── speaking_listening_sample_data.py  # Speaking and listening exercises
└── populate_sample_data.py            # Management command (moved to apps/learning)
```

## 📊 Data Overview

### 📖 Vocabulary Data (`vocabulary_sample_data.py`)
- **5 words per CEFR level** (A1-C2) = 30 total words
- **5 vocabulary sets** with different themes
- Includes pronunciation, definitions, example sentences
- Uzbek translations provided
- Topic tags and synonyms

### 📚 Reading Data (`reading_sample_data.py`)
- **2-3 articles per CEFR level** (A1-C2) = 10+ articles
- **Comprehension questions** for each article
- **Vocabulary highlights** with context
- **Reading challenges** with goals and rewards
- Various article types (stories, essays, news)

### 🎓 Lessons Data (`lessons_sample_data.py`)
- **8 lesson categories** (Grammar, Vocabulary, Speaking, etc.)
- **3-5 lessons per CEFR level** (A1-C2) = 15+ lessons
- Complete lesson content with examples
- Practice exercises and tips
- Progressive difficulty

### 🎬 Media Data (`media_sample_data.py`)
- **Movies**: 1-2 per CEFR level (A1-C2) = 7+ movies
- **Books**: 1-2 per CEFR level (A1-C2) = 7+ books
- Interactive subtitles and vocabulary highlights
- Cultural notes and discussion questions
- Learning paths and quests

### 📝 Tests Data (`tests_sample_data.py`)
- **2 tests per CEFR level** (A1-C2) = 10+ tests
- **Full CEFR assessments** for placement
- Various question types (multiple choice, fill blank, etc.)
- Comprehensive coverage of grammar and vocabulary
- Placement test with adaptive algorithm

### 🗣️ Speaking & Listening Data (`speaking_listening_sample_data.py`)
- **Speaking exercises**: 1-2 per CEFR level (A1-C2) = 7+ exercises
- **Listening exercises**: 1-2 per CEFR level (A1-C2) = 7+ exercises
- Dialogues, role-plays, debates
- Pronunciation practice for Uzbek speakers
- Audio transcripts and comprehension

## 🚀 How to Use

### Method 1: Management Command (Recommended)

```bash
# Populate all data
python manage.py populate_sample_data

# Populate specific data type
python manage.py populate_sample_data --type vocabulary
python manage.py populate_sample_data --type reading
python manage.py populate_sample_data --type lessons
python manage.py populate_sample_data --type media
python manage.py populate_sample_data --type tests
python manage.py populate_sample_data --type speaking
python manage.py populate_sample_data --type listening

# Clear existing data first
python manage.py populate_sample_data --clear
```

### Method 2: Manual Import

```python
# In Django shell or view
from data.vocabulary_sample_data import VOCABULARY_DATA
# Use the data as needed
```

## 📈 Data Statistics

| Module | A1 | A2 | B1 | B2 | C1 | C2 | Total |
|--------|----|----|----|----|----|----|-------|
| Vocabulary | 5 | 5 | 5 | 5 | 5 | 5 | 30 |
| Reading | 2 | 1 | 1 | 1 | 1 | 0 | 6 |
| Lessons | 3 | 1 | 1 | 1 | 1 | 0 | 7 |
| Movies | 2 | 1 | 1 | 1 | 1 | 1 | 7 |
| Books | 2 | 1 | 1 | 1 | 1 | 1 | 7 |
| Tests | 2 | 1 | 1 | 1 | 1 | 1 | 7 |
| Speaking | 2 | 1 | 1 | 1 | 1 | 1 | 7 |
| Listening | 2 | 1 | 1 | 1 | 1 | 1 | 7 |

## 🎯 Learning Features

### Vocabulary
- **Spaced repetition system** ready
- **Audio pronunciation** included
- **Contextual examples** for each word
- **Topic-based sets** for focused learning

### Reading
- **Interactive vocabulary** highlights
- **Progressive difficulty** across CEFR levels
- **Comprehension assessment** with immediate feedback
- **Cultural context** and discussion points

### Lessons
- **Structured curriculum** following CEFR standards
- **Practice exercises** with solutions
- **Error correction** and common mistakes
- **Cultural notes** and learning tips

### Media
- **Interactive subtitles** for movies
- **Reading quests** for books
- **Discussion questions** for critical thinking
- **Cultural insights** and context

### Tests
- **Adaptive placement** testing
- **Comprehensive assessment** of all skills
- **Immediate feedback** with explanations
- **Progress tracking** and analytics

### Speaking & Listening
- **Pronunciation practice** for common errors
- **Dialogue practice** with real scenarios
- **Comprehension exercises** with transcripts
- **Cultural appropriateness** for Uzbek learners

## 🌍 Localization Support

All data includes:
- **Uzbek translations** where relevant
- **Cultural notes** for Uzbek learners
- **Pronunciation guides** with IPA
- **Common error corrections** for Uzbek speakers

## 🔧 Customization

### Adding New Data

1. **Create new data files** in the `data/` directory
2. **Follow the existing structure** and format
3. **Update the management command** to include new data
4. **Test with `--type` parameter** for specific data

### Modifying Existing Data

1. **Edit the relevant Python file** in `data/`
2. **Run the management command** with `--clear` flag
3. **Repopulate** the updated data

### Adding New Levels

1. **Extend CEFR levels** in data structures
2. **Update model choices** if needed
3. **Add corresponding content** for new levels

## 📚 Educational Standards

All sample data follows:
- **CEFR (Common European Framework) guidelines**
- **Cambridge English Assessment** standards
- **International English Language Testing** best practices
- **Modern language teaching** methodologies

## 🎓 Learning Objectives

By level:

### A1 (Beginner)
- Basic greetings and introductions
- Simple descriptions of people and places
- Everyday vocabulary (family, food, weather)
- Simple present tense usage

### A2 (Elementary)
- Daily routines and activities
- Past and future tense basics
- Shopping and directions
- Simple opinions and feelings

### B1 (Intermediate)
- Complex sentence structures
- Conditionals and modal verbs
- Abstract topics and opinions
- Formal and informal registers

### B2 (Upper-Intermediate)
- Academic and professional vocabulary
- Complex grammar structures
- Critical thinking and analysis
- Cultural and social issues

### C1 (Advanced)
- Specialized terminology
- Sophisticated argumentation
- Academic discourse
- Professional communication

### C2 (Proficiency)
- Near-native fluency
- Nuanced expression
- Complex abstract concepts
- Professional expertise

## 🔄 Data Updates

### Regular Updates
- **Monthly**: Add new articles and exercises
- **Quarterly**: Review and update vocabulary
- **Annually**: Complete curriculum review

### Version Control
- **Track changes** in Git
- **Maintain backward compatibility**
- **Document breaking changes**

## 🤝 Contributing

To add new sample data:

1. **Follow existing patterns** and structure
2. **Include Uzbek translations** where appropriate
3. **Test thoroughly** before submission
4. **Document new features** in README

## 📞 Support

For questions about sample data:
- Check the **management command** help: `python manage.py populate_sample_data --help`
- Review the **model definitions** in each app
- Consult the **CEFR guidelines** for level appropriateness

---

**Note**: This sample data is designed for development and testing. For production use, consider expanding the content significantly and implementing a content management system for ongoing updates.
