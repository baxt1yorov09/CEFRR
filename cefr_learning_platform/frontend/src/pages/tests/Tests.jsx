import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  FileText, 
  Clock, 
  CheckCircle, 
  AlertCircle,
  Award,
  Target,
  BarChart3,
  ChevronRight,
  ChevronLeft,
  Settings,
  Search,
  Bookmark,
  Share2,
  Timer,
  Trophy
} from 'lucide-react';
import Button from '../../components/ui/Button';
import Card from '../../components/ui/Card';
import { cn } from '../../utils/cn';

const Tests = () => {
  const [currentView, setCurrentView] = useState('library');
  const [selectedLevel, setSelectedLevel] = useState('all');
  const [selectedType, setSelectedType] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [currentTest, setCurrentTest] = useState(null);
  const [isTestActive, setIsTestActive] = useState(false);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState({});
  const [timeRemaining, setTimeRemaining] = useState(0);
  const [testResults, setTestResults] = useState(null);
  const [showResults, setShowResults] = useState(false);

  // Sample tests data
  const [tests] = useState([
    {
      id: 1,
      title: 'CEFR Placement Test',
      description: 'Comprehensive assessment to determine your current English level',
      type: 'placement',
      level: 'All Levels',
      duration: 30,
      questions: 40,
      passingScore: 60,
      attempts: 0,
      bestScore: 0,
      tags: ['placement', 'assessment', 'all-levels'],
      icon: '🎯'
    },
    {
      id: 2,
      title: 'IELTS Speaking Test',
      description: 'Official IELTS speaking practice test with real exam format',
      type: 'ielts',
      level: 'B2-C1',
      duration: 14,
      questions: 3,
      passingScore: 6.0,
      attempts: 0,
      bestScore: 0,
      tags: ['ielts', 'speaking', 'exam'],
      icon: '🗣️'
    },
    {
      id: 3,
      title: 'Grammar Mastery Test',
      description: 'Test your grammar knowledge across all CEFR levels',
      type: 'grammar',
      level: 'A1-C2',
      duration: 25,
      questions: 30,
      passingScore: 70,
      attempts: 0,
      bestScore: 0,
      tags: ['grammar', 'assessment'],
      icon: '📝'
    },
    {
      id: 4,
      title: 'Vocabulary Challenge',
      description: 'Test your vocabulary knowledge with themed quizzes',
      type: 'vocabulary',
      level: 'A1-C2',
      duration: 20,
      questions: 25,
      passingScore: 75,
      attempts: 0,
      bestScore: 0,
      tags: ['vocabulary', 'assessment'],
      icon: '📚'
    }
  ]);

  const [testStats] = useState({
    totalTests: 45,
    testsCompleted: 23,
    averageScore: 78,
    highestScore: 92,
    currentLevel: 'B1',
    targetLevel: 'B2'
  });

  const getLevelColor = (level) => {
    const colors = {
      'A1': 'bg-green-100 text-green-700',
      'A2': 'bg-blue-100 text-blue-700',
      'B1': 'bg-yellow-100 text-yellow-700',
      'B2': 'bg-orange-100 text-orange-700',
      'C1': 'bg-red-100 text-red-700',
      'C2': 'bg-purple-100 text-purple-700',
      'All Levels': 'bg-gray-100 text-gray-700'
    };
    return colors[level] || 'bg-gray-100 text-gray-700';
  };

  const getTypeColor = (type) => {
    const colors = {
      'placement': 'bg-blue-100 text-blue-700',
      'ielts': 'bg-green-100 text-green-700',
      'grammar': 'bg-yellow-100 text-yellow-700',
      'vocabulary': 'bg-indigo-100 text-indigo-700'
    };
    return colors[type] || 'bg-gray-100 text-gray-700';
  };

  const startTest = (test) => {
    setCurrentTest(test);
    setIsTestActive(true);
    setCurrentQuestion(0);
    setAnswers({});
    setTimeRemaining(test.duration * 60);
    setShowResults(false);
    setTestResults(null);
  };

  const handleAnswer = (questionIndex, answer) => {
    setAnswers(prev => ({
      ...prev,
      [questionIndex]: answer
    }));
  };

  const nextQuestion = () => {
    if (currentQuestion < currentTest.questions - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      completeTest();
    }
  };

  const completeTest = () => {
    setIsTestActive(false);
    setShowResults(true);
    
    // Calculate mock results
    const score = Math.floor(Math.random() * 30) + 70; // Random score between 70-100
    setTestResults({ overall: score });
    
    // Update test stats
    setTestStats(prev => ({
      ...prev,
      testsCompleted: prev.testsCompleted + 1,
      averageScore: ((prev.averageScore * prev.testsCompleted + score) / (prev.testsCompleted + 1)),
      highestScore: Math.max(prev.highestScore, score)
    }));
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const getScoreColor = (score) => {
    if (score >= 90) return 'text-success-600';
    if (score >= 80) return 'text-primary-600';
    if (score >= 70) return 'text-warning-600';
    return 'text-error-600';
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <div className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Tests & Assessments</h1>
              <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                <FileText className="w-4 h-4" />
                <span>{testStats.testsCompleted}/{testStats.totalTests} completed</span>
              </div>
            </div>
            
            <div className="flex items-center gap-4">
              {/* Search */}
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search tests..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 pr-4 py-2 w-64 rounded-lg bg-gray-100 dark:bg-gray-700 border-0 focus:ring-2 focus:ring-primary-500"
                />
              </div>
              
              {/* Filters */}
              <div className="flex items-center gap-2">
                <select
                  value={selectedLevel}
                  onChange={(e) => setSelectedLevel(e.target.value)}
                  className="px-3 py-2 rounded-lg bg-gray-100 dark:bg-gray-700 border-0 text-sm"
                >
                  <option value="all">All Levels</option>
                  <option value="A1">A1</option>
                  <option value="A2">A2</option>
                  <option value="B1">B1</option>
                  <option value="B2">B2</option>
                  <option value="C1">C1</option>
                  <option value="C2">C2</option>
                </select>
                
                <select
                  value={selectedType}
                  onChange={(e) => setSelectedType(e.target.value)}
                  className="px-3 py-2 rounded-lg bg-gray-100 dark:bg-gray-700 border-0 text-sm"
                >
                  <option value="all">All Types</option>
                  {testTypes.map(type => (
                    <option key={type.id} value={type.name.toLowerCase()}>{type.name}</option>
                  ))}
                </select>
              </div>
              
              <Button variant="outline">
                <Settings className="w-4 h-4 mr-2" />
                Settings
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex space-x-8">
            {[
              { id: 'library', label: 'Test Library', icon: FileText },
              { id: 'progress', label: 'Test Progress', icon: BarChart3 },
              { id: 'results', label: 'Test Results', icon: Award },
              { id: 'study-plan', label: 'Study Plan', icon: Target }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setCurrentView(tab.id)}
                className={cn(
                  "flex items-center gap-2 py-4 px-1 border-b-2 font-medium text-sm transition-colors",
                  currentView === tab.id
                    ? "border-primary-500 text-primary-600"
                    : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                )}
              >
                <tab.icon className="w-4 h-4" />
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Test Library View */}
        {currentView === 'library' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Tests Grid */}
            <div className="lg:col-span-2">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {tests.map((test) => (
                  <Card key={test.id} className="overflow-hidden hover:shadow-xl transition-shadow">
                    {/* Test Header */}
                    <div className="relative h-32 bg-gray-200">
                      <div className="absolute inset-0 bg-gradient-to-r from-primary-500 to-primary-600 opacity-90 flex items-center justify-center">
                        <span className="text-4xl">{test.icon}</span>
                      </div>
                      
                      {/* Test Info Overlay */}
                      <div className="absolute bottom-0 left-0 right-0 bg-black bg-opacity-60 p-4">
                        <h3 className="text-white font-bold text-lg mb-1">{test.title}</h3>
                        <p className="text-gray-300 text-sm mb-2">{test.description}</p>
                        <div className="flex items-center gap-2">
                          <span className={cn("px-2 py-1 rounded-full text-xs font-medium", getTypeColor(test.type))}>
                            {test.type}
                          </span>
                          <span className={cn("px-2 py-1 rounded-full text-xs font-medium", getLevelColor(test.level))}>
                            {test.level}
                          </span>
                        </div>
                      </div>
                      
                      {/* Progress Bar */}
                      {test.attempts > 0 && (
                        <div className="absolute top-2 right-2 bg-gray-600 rounded-full px-2 py-1">
                          <span className="text-xs text-white">
                            {test.averageScore}% avg
                          </span>
                        </div>
                      )}
                    </div>
                    
                    {/* Test Content */}
                    <div className="p-6">
                      <div className="flex items-center justify-between mb-4">
                        <div className="space-y-1">
                          <div className="text-sm text-gray-600 dark:text-gray-400">
                            <Clock className="w-4 h-4 mr-1" />
                            {test.duration} minutes
                          </div>
                          <div className="text-sm text-gray-600 dark:text-gray-400">
                            <FileText className="w-4 h-4 mr-1" />
                            {test.questions} questions
                          </div>
                          <div className="text-sm text-gray-600 dark:text-gray-400">
                            <Target className="w-4 h-4 mr-1" />
                            {test.passingScore}% to pass
                          </div>
                        </div>
                        
                        <div className="flex items-center gap-2">
                          <span className="text-xs text-gray-500">
                            {test.attempts} attempts
                          </span>
                          <span className="text-xs text-gray-500">
                            Best: {test.bestScore}%
                          </span>
                        </div>
                        
                        <div className="flex flex-wrap gap-1">
                          {test.tags.map((tag, index) => (
                            <span key={index} className="px-2 py-1 bg-gray-100 dark:bg-gray-700 rounded text-xs">
                              #{tag}
                            </span>
                          ))}
                        </div>
                      </div>
                      
                      {/* Sections Info */}
                      {test.sections && (
                        <div className="mt-4 space-y-2">
                          {test.sections.map((section, index) => (
                            <div key={index} className="p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                              <div className="flex items-center justify-between mb-2">
                                <span className="font-medium text-gray-900 dark:text-white">{section.name}</span>
                                <span className="text-sm text-gray-600 dark:text-gray-400">
                                  {section.questions} questions • {section.weight}% weight
                                </span>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                      
                      {/* Actions */}
                      <div className="flex gap-2">
                        <Button 
                          className="flex-1"
                          onClick={() => startTest(test)}
                        >
                          Start Test
                        </Button>
                        <Button variant="outline">
                          <Bookmark className="w-4 h-4 mr-2" />
                          Save
                        </Button>
                        <Button variant="outline">
                          <Share2 className="w-4 h-4 mr-2" />
                          Share
                        </Button>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Test Types */}
              <Card className="p-6">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Test Types</h3>
                <div className="space-y-2">
                  {testTypes.map((type) => (
                    <div key={type.id} className="flex items-center justify-between p-3 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 cursor-pointer transition-colors">
                      <div className="flex items-center gap-3">
                        <span className="text-2xl">{type.icon}</span>
                        <span className="font-medium text-gray-900 dark:text-white">{type.name}</span>
                      </div>
                      <span className="text-sm text-gray-600 dark:text-gray-400">{type.count} tests</span>
                    </div>
                  ))}
                </div>
              </Card>

              {/* Test Stats */}
              <Card className="p-6">
                <h3 className="text_stats-lg font-semibold text-gray-900 dark:text-white mb-4">Your Stats</h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Tests Completed</span>
                    <span className="text-sm font-medium text-gray-900 dark:text-white">{testStats.testsCompleted}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Average Score</span>
                    <span className={cn("text-sm font-medium", getScoreColor(testStats.averageScore))}>
                      {testStats.averageScore}%
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Current Level</span>
                    <span className="text-sm font-medium text-gray-900 dark:text-white">{testStats.currentLevel}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Target Level</span>
                    <span className="text-sm font-medium text-primary-600">{testStats.targetLevel}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Study Streak</span>
                    <span className="text-sm font-medium text-orange-600">{testStats.streakDays} days 🔥</span>
                  </div>
                </div>
              </Card>

              {/* Recent Results */}
              <Card className="p-6">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Recent Results</h3>
                <div className="space-y-3">
                  {[
                    { test: 'CEFR Placement Test', score: 78, date: '2 days ago', icon: '🎯', level: 'B1' },
                    { test: 'Grammar Test', score: 85, date: '5 days ago', icon: '📝', level: 'B2' },
                    { test: 'Vocabulary Challenge', score: 92, date: '1 week ago', icon: '📚', level: 'B1' }
                  ].map((result, index) => (
                    <div key={index} className="flex items-center gap-3 p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                      <div className="text-2xl">{result.icon}</div>
                      <div className="flex-1">
                        <div className="font-medium text-gray-900 dark:text-white">{result.test}</div>
                        <div className="text-sm text-gray-600 dark:text-gray-400">{result.date}</div>
                        <div className="flex items-center gap-2">
                          <span className={cn("text-lg font-bold", getScoreColor(result.score))}>
                            {result.score}%
                          </span>
                          <span className={cn("text-sm", getScoreMessage(result.score))}>
                            {getScoreEmoji(result.score)}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>

              {/* Study Recommendations */}
              <Card className="p-6">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Study Recommendations</h3>
                <div className="space-y-3">
                  {[
                    { title: 'Focus on B1 grammar exercises', reason: 'Your grammar score needs improvement', priority: 'high' },
                    { title: 'Practice speaking with AI tutor', reason: 'Speaking is your weakest skill', priority: 'high' },
                    { title: 'Try B2 vocabulary tests', reason: 'You\'re ready for next level', priority: 'medium' }
                  ].map((rec, index) => (
                    <div key={index} className="p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-medium text-gray-900 dark:text-white">{rec.title}</span>
                        <span className={cn(
                          "px-2 py-1 rounded-full text-xs font-medium",
                          rec.priority === 'high' ? "bg-red-100 text-red-700" :
                          rec.priority === 'medium' ? "bg-yellow-100 text-yellow-700" :
                          "bg-green-100 text-green-700"
                        )}>
                          {rec.priority}
                        </span>
                      </div>
                      <p className="text-sm text-gray-600 dark:text-gray-400">{rec.reason}</p>
                    </div>
                  ))}
                </div>
              </Card>
            </div>
          </div>
        )}

        {/* Test Taking View */}
        {currentView === 'library' && currentTest && (
          <div className="max-w-4xl mx-auto">
            <Card className="p-8">
              {/* Test Header */}
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">{currentTest.title}</h2>
                  <p className="text-gray-600 dark:text-gray-400">{currentTest.description}</p>
                </div>
                
                <div className="flex items-center gap-2">
                  <span className={cn("px-3 py-1 rounded-full text-sm font-medium", getTypeColor(currentTest.type))}>
                    {currentTest.type}
                  </span>
                  <span className={cn("px-3 py-1 rounded-full text-sm font-medium", getLevelColor(currentTest.level))}>
                    {currentTest.level}
                  </span>
                </div>
                
                {/* Timer */}
                <div className="flex items-center justify-center">
                  <div className={cn(
                    "px-4 py-2 rounded-full text-white font-medium",
                    timeRemaining < 300 ? "bg-red-500" : "bg-gray-600"
                  )}>
                    <Clock className="w-4 h-4 mr-2" />
                    {formatTime(timeRemaining)}
                  </div>
                </div>
              </div>

              {/* Progress Bar */}
              <div className="mb-6">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-gray-600 dark:text-gray-400">
                    Question {currentQuestion + 1} of {currentTest.questions}
                  </span>
                  <span className="text-sm text-gray-600 dark:text-gray-400">
                    {formatTime(currentTest.duration * 60 - timeRemaining)}
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-primary-500 h-2 rounded-full transition-all duration-500"
                    style={{ width: `${((currentTest.duration * 60 - timeRemaining) / (currentTest.duration * 60)) * 100}%` }}
                  />
                </div>
              </div>

              {/* Question Content */}
              <div className="mb-6">
                {currentTest.sections ? (
                  <div className="space-y-6">
                    {currentTest.sections.map((section, index) => (
                      <div key={index} className="border border-gray-200 dark:border-gray-600 rounded-lg p-6">
                        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                          Part {index + 1}: {section.name}
                        </h3>
                        <div className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                          {section.duration} minutes • {section.questions} questions
                        </div>
                        
                        {/* Questions */}
                        <div className="space-y-4">
                          {section.questions.map((question, qIndex) => (
                            <div key={qIndex} className="p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                              <div className="flex items-center justify-between mb-3">
                                <span className="font-medium text-gray-900 dark:text-white">
                                  Question {index + 1}
                                </span>
                                <div className="flex items-center gap-2">
                                  {Object.keys(answers).includes(`${index}-${qIndex}`) ? (
                                    <CheckCircle className="w-5 h-5 text-success-500" />
                                  ) : (
                                    <Circle className="w-5 h-5 text-gray-400" />
                                  )}
                                </div>
                              </div>
                              <p className="text-gray-700 dark:text-gray-300">
                                {question}
                              </p>
                              
                              {/* Answer Options */}
                              <div className="space-y-2">
                                {Array.isArray(question) ? (
                                  question.map((option, optionIndex) => (
                                    <label key={optionIndex} className="flex items-center gap-2 cursor-pointer">
                                      <input
                                        type={section.type === 'multiple' ? 'checkbox' : 'radio'}
                                        name={`question-${index}-${qIndex}`}
                                        onChange={() => handleAnswer(`${index}-${qIndex}`, optionIndex)}
                                        className="w-4 h-4 text-primary-600"
                                      />
                                      <span className="text-gray-700 dark:text-gray-300">{option}</span>
                                    </label>
                                  ))
                                ) : (
                                  <div className="p-3 bg-white dark:bg-gray-800 border border border-gray-200 dark:border-gray-600 rounded-lg">
                                    <p className="text-gray-700 dark:text-gray-300">
                                      {question}
                                    </p>
                                  </div>
                                )}
                              </div>
                        </div>
                      </div>
                    )))}
                  </div>
                ) : (
                  <div className="space-y-4">
                    {currentTest.questions.map((question, index) => (
                      <div key={index} className="p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                        <div className="flex items-center justify-between mb-3">
                          <span className="font-medium text-gray-900 dark:text-white">
                            Question {index + 1}
                          </span>
                          <div className="flex items-center gap-2">
                            {Object.keys(answers).includes(index) ? (
                              <CheckCircle className="w-5 h-5 text-success-500" />
                            ) : (
                              <Circle className="w-5 h-5 text-gray-400" />
                            )}
                          </div>
                        </div>
                        <p className="text-gray-700 dark:text-gray-300">
                          {question}
                        </p>
                        
                        {/* Answer Options */}
                        <div className="space-y-2">
                          {Array.isArray(question) ? (
                            question.map((option, optionIndex) => (
                              <label key={optionIndex} className="flex items-center gap-2 cursor-pointer">
                                <input
                                  type="radio"
                                  name={`question-${index}`}
                                  onChange={() => handleAnswer(index, optionIndex)}
                                  className="w-4 h-4 text-primary-600"
                                />
                                <span className="text-gray-700 dark:text-gray-300">{option}</span>
                              </label>
                            ))
                          ) : (
                            <div className="p-3 bg-white dark:bg-gray-800 border border border-gray-200 dark:border-gray-600 rounded-lg">
                              <textarea
                                className="w-full p-2 border-0 resize-none rounded-lg"
                                placeholder="Type your answer here..."
                                rows={4}
                                onChange={(e) => handleAnswer(index, e.target.value)}
                              />
                            </div>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
                
                {/* Navigation */}
                <div className="flex items-center justify-between">
                  <Button 
                    variant="outline"
                    onClick={previousQuestion}
                    disabled={currentQuestion === 0}
                  >
                    <ChevronLeft className="w-4 h-4 mr-2" />
                    Previous
                  </Button>
                  
                  <Button
                    onClick={nextQuestion}
                    disabled={currentQuestion === currentTest.questions - 1}
                  >
                    Next
                    <ChevronRight className="w-4 h-4 ml-2" />
                  </Button>
                  
                  <Button 
                    variant="primary"
                    onClick={completeTest}
                    disabled={!Object.keys(answers).length}
                  >
                    Submit Test
                  </Button>
                </div>
              </div>
            </Card>
          </div>
        )}

        {/* Test Results View */}
        {currentView === 'results' && (
          <div className="max-w-4xl mx-auto">
            <Card className="p-8">
              {/* Results Header */}
              <div className="text-center mb-6">
                <motion.div
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.5 }}
                >
                  {showResults && testResults && (
                    <div className="text-center">
                      <div className="text-6xl mb-4">
                        {getScoreEmoji(testResults.overall)}
                      </div>
                      <div className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                        {getScoreMessage(testResults.overall)}
                      </div>
                      <div className="text-lg text-gray-600 dark:text-gray-400">
                        Score: {testResults.overall}%
                      </div>
                    </div>
                  )}
                </motion.div>
              </div>

              {/* Score Breakdown */}
              {showResults && testResults && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-6"
                >
                  {/* Overall Score */}
                  <Card className="p-6">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Overall Score</h3>
                    <div className="flex items-center justify-center mb-4">
                      <div className="text-5xl font-bold text-gray-900 dark:text-white">
                        {testResults.overall}%
                      </div>
                      <div className="text-lg text-gray-600 dark:text-gray-400">
                        {getScoreMessage(testResults.overall)}
                      </div>
                    </div>
                  </Card>

                  {/* Section Scores */}
                  {testResults.sectionScores && (
                    <Card className="p-6">
                      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Section Breakdown</h3>
                      <div className="space-y-3">
                        {testResults.sectionScores.map((score, index) => (
                          <div key={index} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                            <span className="font-medium text-gray-900 dark:text-white">
                              {currentTest.sections[index]?.name || `Section ${index + 1}`}
                            </span>
                            <div className="flex items-center gap-2">
                              <div className="text-lg font-bold text-gray-900 dark:text-white">
                                {score}%
                              </div>
                              <span className={cn("text-sm", getScoreColor(score))}>
                                {getScoreEmoji(score)}
                              </span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </Card>
                  )}

                  {/* Recommendations */}
                  <Card className="p-6">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Recommendations</h3>
                    <div className="space-y-3">
                      {testResults.recommendations ? (
                        testResults.recommendations.map((rec, index) => (
                          <div key={index} className="p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                            <div className="flex items-center gap-3 mb-2">
                              <AlertCircle className="w-5 h-5 text-yellow-500" />
                              <span className="font-medium text-gray-900 dark:text-white">{rec.title}</span>
                            </div>
                            <p className="text-sm text-gray-600 dark:text-gray-400">{rec.description}</p>
                          </div>
                        ))
                      ) : (
                        <div className="p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                          <div className="flex items-center gap-3">
                            <AlertCircle className="w-5 h-5 text-blue-500" />
                            <span className="font-medium text-gray-900 dark:text-white">Keep practicing to improve!</span>
                          </div>
                        </div>
                      )}
                    </div>
                  </Card>

                  {/* Actions */}
                  <div className="flex items-center justify-center gap-4">
                    <Button variant="outline">
                      <Download className="w-4 h-4 mr-2" />
                      Download Certificate
                    </Button>
                    <Button variant="outline">
                      <Share2 className="w-4 h-4 mr-2" />
                      Share Results
                    </Button>
                    <Button 
                      variant="primary"
                      onClick={() => {
                        setCurrentView('library');
                        setShowResults(false);
                      }}
                    >
                      Back to Library
                    </Button>
                  </div>
                </motion.div>
              )}
            </Card>
          </div>
        )}

        {/* Study Plan View */}
        {currentView === 'study-plan' && (
          <div className="max-w-6xl mx-auto">
            <Card className="p-8">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
                Your Personalized Study Plan
              </h2>
              
              {/* Current Level Info */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <Card className="p-6 text-center">
                  <div className="text-3xl font-bold text-primary-600 mb-2">
                    {testStats.currentLevel}
                  </div>
                  <div className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                    Current Level
                  </div>
                  <div className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                    {testStats.targetLevel}
                  </div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">
                    Target Level
                  </div>
                </Card>
                
                <Card className="p-6 text-center">
                  <div className="text-3xl font-bold text-success-600 mb-2">
                    {testStats.averageScore}%
                  </div>
                  <div className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                    Average Score
                  </div>
                  <div className="flex items-center justify-center mb-2">
                    <div className="text-2xl font-bold text-gray-900 dark:text-white">
                      {testStats.highestScore}%
                    </div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">
                      Best Score
                    </div>
                  </div>
                </Card>
                
                <Card className="p-6 text-center">
                  <div className="text-3xl font-bold text-orange-600 mb-2">
                    {testStats.streakDays}
                  </div>
                  <div className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                    Study Streak
                  </div>
                  <div className="flex items-center justify-center mb-2">
                    <div className="text-2xl font-bold text-gray-900 dark:text-white">
                      {testStats.longestStreak}
                    </div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">
                      Longest Streak
                    </div>
                  </div>
                </Card>
              </div>

              {/* Study Plan */}
              <Card className="p-6">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Recommended Study Plan</h3>
                <div className="space-y-4">
                  {[
                    { 
                      title: 'Focus on grammar fundamentals', 
                      description: 'Complete grammar exercises to improve your score', 
                      priority: 'high',
                      estimated_time: '2 weeks',
                      skills: ['grammar', 'writing', 'reading']
                    },
                    { 
                      title: 'Practice speaking with AI', 
                      description: 'Daily 15-minute speaking sessions', 
                      priority: 'high', 
                      estimated_time: '3 weeks',
                      skills: ['speaking', 'pronunciation', 'fluency']
                    },
                    { 
                      title: 'Read B2 level content', 
                      description: 'Read articles and books at your target level', 
                      priority: 'medium', 
                      estimated_time: '4 weeks',
                      skills: ['reading', 'vocabulary', 'comprehension']
                    },
                    { 
                      title: 'Take mock IELTS test', 
                      description: 'Practice with official test format', 
                      priority: 'medium', 
                      estimated_time: '2 weeks',
                      skills: ['all', 'test-taking', 'time management']
                    }
                  ].map((plan, index) => (
                    <div key={index} className="p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-medium text-gray-900 dark:text-white">{plan.title}</span>
                        <span className={cn(
                          "px-2 py-1 rounded-full text-xs font-medium",
                          plan.priority === 'high' ? "bg-red-100 text-red-700" :
                          plan.priority === 'medium' ? "bg-yellow-100 text-yellow-700" :
                          "bg-green-100 text-green-700"
                        )}>
                          {plan.priority}
                        </span>
                      </div>
                      <p className="text-sm text-gray-600 dark:text-gray-400">{plan.description}</p>
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-gray-500">{plan.estimated_time}</span>
                        <span className="text-xs text-gray-500">{plan.skills.join(', ')}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>

              {/* Progress to Next Level */}
              <Card className="p-6">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Progress to Next Level</h3>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium text-gray-900 dark:text-white">B1 → B2 Progress</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="bg-gradient-to-r from-primary-500 to-primary-600 h-2 rounded-full" style={{ width: '35%' }} />
                    </div>
                  </div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Based on your current progress, you're on track to reach B2 in approximately 6 weeks with consistent study.</p>
                </div>
              </Card>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
};

export default Tests;
