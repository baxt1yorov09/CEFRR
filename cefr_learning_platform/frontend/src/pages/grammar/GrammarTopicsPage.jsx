import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  BookOpen, 
  Clock, 
  Target, 
  Filter, 
  Search,
  ChevronRight,
  Star,
  TrendingUp,
  Award,
  CheckCircle
} from 'lucide-react';
import { grammarService } from '../../api/services/grammarService';

const GrammarTopicsPage = () => {
  const navigate = useNavigate();
  const [topics, setTopics] = useState([]);
  const [filteredTopics, setFilteredTopics] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedLevel, setSelectedLevel] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [difficulty, setDifficulty] = useState([1, 10]);

  const levels = [
    { value: 'A1', label: 'A1 - Beginner', color: 'bg-blue-100 text-blue-800' },
    { value: 'A2', label: 'A2 - Elementary', color: 'bg-blue-200 text-blue-900' },
    { value: 'B1', label: 'B1 - Intermediate', color: 'bg-purple-100 text-purple-800' },
    { value: 'B2', label: 'B2 - Upper Intermediate', color: 'bg-pink-100 text-pink-800' },
    { value: 'C1', label: 'C1 - Advanced', color: 'bg-orange-100 text-orange-800' },
    { value: 'C2', label: 'C2 - Proficiency', color: 'bg-red-100 text-red-800' },
  ];

  const categories = [
    { value: 'tenses', label: 'Tenses' },
    { value: 'articles', label: 'Articles' },
    { value: 'modals', label: 'Modal Verbs' },
    { value: 'conditionals', label: 'Conditionals' },
    { value: 'passive_voice', label: 'Passive Voice' },
    { value: 'prepositions', label: 'Prepositions' },
    { value: 'pronouns', label: 'Pronouns' },
    { value: 'adjectives', label: 'Adjectives' },
    { value: 'adverbs', label: 'Adverbs' },
    { value: 'nouns', label: 'Nouns' },
    { value: 'verbs', label: 'Verbs' },
    { value: 'sentence_structure', label: 'Sentence Structure' },
    { value: 'reported_speech', label: 'Reported Speech' },
    { value: 'phrasal_verbs', label: 'Phrasal Verbs' },
    { value: 'linking_words', label: 'Linking Words' },
  ];

  useEffect(() => {
    fetchTopics();
  }, []);

  useEffect(() => {
    filterTopics();
  }, [topics, searchTerm, selectedLevel, selectedCategory, difficulty]);

  const fetchTopics = async () => {
    try {
      setLoading(true);
      const response = await grammarService.getTopics();
      setTopics(response.data.results || response.data);
    } catch (error) {
      console.error('Error fetching grammar topics:', error);
    } finally {
      setLoading(false);
    }
  };

  const filterTopics = () => {
    let filtered = topics;

    // Search filter
    if (searchTerm) {
      filtered = filtered.filter(topic =>
        topic.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        topic.description.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Level filter
    if (selectedLevel) {
      filtered = filtered.filter(topic => topic.level === selectedLevel);
    }

    // Category filter
    if (selectedCategory) {
      filtered = filtered.filter(topic => topic.category === selectedCategory);
    }

    // Difficulty filter
    filtered = filtered.filter(topic => 
      topic.difficulty >= difficulty[0] && topic.difficulty <= difficulty[1]
    );

    setFilteredTopics(filtered);
  };

  const getLevelColor = (level) => {
    const levelConfig = levels.find(l => l.value === level);
    return levelConfig ? levelConfig.color : 'bg-gray-100 text-gray-800';
  };

  const getProgressColor = (percentage) => {
    if (percentage >= 80) return 'bg-green-500';
    if (percentage >= 60) return 'bg-yellow-500';
    if (percentage >= 40) return 'bg-orange-500';
    return 'bg-red-500';
  };

  const handleTopicClick = (topic) => {
    navigate(`/grammar/${topic.slug}`);
  };

  const handleStartLearning = async (e, topic) => {
    e.stopPropagation();
    try {
      await grammarService.startTopic(topic.slug);
      navigate(`/grammar/${topic.slug}`);
    } catch (error) {
      console.error('Error starting topic:', error);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading Grammar Topics...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <div className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">📚 Grammar Topics</h1>
              <p className="mt-2 text-gray-600">Master English Grammar from A1 to C2</p>
            </div>
            <div className="flex items-center space-x-4">
              <button
                onClick={() => navigate('/grammar/progress')}
                className="flex items-center px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
              >
                <TrendingUp className="w-4 h-4 mr-2" />
                My Progress
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex gap-8">
          {/* Sidebar Filters */}
          <div className="w-80 flex-shrink-0">
            <div className="bg-white rounded-xl shadow-lg p-6">
              <div className="flex items-center mb-6">
                <Filter className="w-5 h-5 mr-2 text-gray-600" />
                <h3 className="text-lg font-semibold text-gray-900">Filters</h3>
              </div>

              {/* Search */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Search Topics
                </label>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                  <input
                    type="text"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="Search grammar topics..."
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
              </div>

              {/* Level Filter */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  CEFR Level
                </label>
                <select
                  value={selectedLevel}
                  onChange={(e) => setSelectedLevel(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="">All Levels</option>
                  {levels.map(level => (
                    <option key={level.value} value={level.value}>
                      {level.label}
                    </option>
                  ))}
                </select>
              </div>

              {/* Category Filter */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Category
                </label>
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="">All Categories</option>
                  {categories.map(category => (
                    <option key={category.value} value={category.value}>
                      {category.label}
                    </option>
                  ))}
                </select>
              </div>

              {/* Difficulty Filter */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Difficulty: {difficulty[0]} - {difficulty[1]}
                </label>
                <div className="space-y-2">
                  <input
                    type="range"
                    min="1"
                    max="10"
                    value={difficulty[0]}
                    onChange={(e) => setDifficulty([parseInt(e.target.value), difficulty[1]])}
                    className="w-full"
                  />
                  <input
                    type="range"
                    min="1"
                    max="10"
                    value={difficulty[1]}
                    onChange={(e) => setDifficulty([difficulty[0], parseInt(e.target.value)])}
                    className="w-full"
                  />
                </div>
              </div>

              {/* Reset Filters */}
              <button
                onClick={() => {
                  setSearchTerm('');
                  setSelectedLevel('');
                  setSelectedCategory('');
                  setDifficulty([1, 10]);
                }}
                className="w-full px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
              >
                Reset Filters
              </button>
            </div>
          </div>

          {/* Topics Grid */}
          <div className="flex-1">
            {filteredTopics.length === 0 ? (
              <div className="bg-white rounded-xl shadow-lg p-12 text-center">
                <BookOpen className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-900 mb-2">No topics found</h3>
                <p className="text-gray-600">Try adjusting your filters or search terms</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredTopics.map((topic) => (
                  <div
                    key={topic.id}
                    onClick={() => handleTopicClick(topic)}
                    className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer transform hover:-translate-y-1 border border-gray-200 hover:border-blue-400"
                  >
                    <div className="p-6">
                      {/* Header */}
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex items-center">
                          <span className="text-2xl mr-3">{topic.icon}</span>
                          <div>
                            <h3 className="text-lg font-semibold text-gray-900">
                              {topic.title}
                            </h3>
                            <span className={`inline-block px-2 py-1 text-xs font-medium rounded-full ${getLevelColor(topic.level)}`}>
                              {topic.level}
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Description */}
                      <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                        {topic.description}
                      </p>

                      {/* Stats */}
                      <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                        <div className="flex items-center">
                          <Clock className="w-4 h-4 mr-1" />
                          {topic.duration_minutes} min
                        </div>
                        <div className="flex items-center">
                          <Target className="w-4 h-4 mr-1" />
                          {topic.exercise_count} exercises
                        </div>
                      </div>

                      {/* Progress */}
                      {topic.user_progress && topic.user_progress.status !== 'not_started' && (
                        <div className="mb-4">
                          <div className="flex items-center justify-between text-sm mb-1">
                            <span className="text-gray-600">Progress</span>
                            <span className="font-medium">
                              {Math.round(topic.user_progress.completion_percentage)}%
                            </span>
                          </div>
                          <div className="w-full bg-gray-200 rounded-full h-2">
                            <div
                              className={`h-2 rounded-full ${getProgressColor(topic.user_progress.completion_percentage)}`}
                              style={{ width: `${topic.user_progress.completion_percentage}%` }}
                            ></div>
                          </div>
                        </div>
                      )}

                      {/* Action Button */}
                      <div className="flex items-center justify-between">
                        <button
                          onClick={(e) => handleStartLearning(e, topic)}
                          className="flex items-center px-4 py-2 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700 transition-colors"
                        >
                          {topic.user_progress?.status === 'not_started' ? (
                            <>
                              <BookOpen className="w-4 h-4 mr-2" />
                              Start Learning
                            </>
                          ) : topic.user_progress?.status === 'completed' ? (
                            <>
                              <CheckCircle className="w-4 h-4 mr-2" />
                              Review
                            </>
                          ) : (
                            <>
                              <ChevronRight className="w-4 h-4 mr-2" />
                              Continue
                            </>
                          )}
                        </button>
                        
                        {topic.user_progress?.test_score && (
                          <div className="flex items-center text-sm">
                            <Star className="w-4 h-4 text-yellow-500 mr-1" />
                            <span className="font-medium">{Math.round(topic.user_progress.test_score)}%</span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default GrammarTopicsPage;
