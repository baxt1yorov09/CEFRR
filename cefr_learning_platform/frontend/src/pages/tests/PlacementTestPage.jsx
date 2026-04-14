import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  Clock, 
  ChevronRight, 
  ChevronLeft, 
  CheckCircle, 
  AlertCircle, 
  RotateCcw,
  BookOpen,
  Users,
  Target,
  Award,
  TrendingUp
} from 'lucide-react';

import { TopNavbar, Sidebar } from '../../components/ui/Navigation';
import { Card, CardHeader, CardTitle, CardContent } from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { ProgressBar, CircularProgress } from '../../components/ui/Progress';

const PlacementTestPage = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [activeItem, setActiveItem] = useState('placement-test');
  const [testState, setTestState] = useState('intro'); // intro, taking, completed
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [timeRemaining, setTimeRemaining] = useState(1800); // 30 minutes
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [testResults, setTestResults] = useState({
    level: 'B1',
    score: 75,
    skills: {
      grammar: 70,
      vocabulary: 80,
      reading: 75,
      listening: 72,
      writing: 78,
      speaking: 76
    },
    recommendations: [
      'Focus on advanced grammar structures',
      'Practice business English vocabulary',
      'Improve listening comprehension with podcasts'
    ],
    nextSteps: [
      'Start with B1 level lessons',
      'Take weekly speaking practice sessions',
      'Join intermediate study groups'
    ]
  });

  const questions = [
    {
      id: 1,
      category: 'Grammar',
      question: 'Choose the correct form: "She ___ to London last year."',
      options: ['go', 'went', 'gone', 'going'],
      correct: 1
    },
    {
      id: 2,
      category: 'Vocabulary',
      question: 'What does "ubiquitous" mean?',
      options: ['Rare', 'Everywhere', 'Expensive', 'Ancient'],
      correct: 1
    },
    {
      id: 3,
      category: 'Reading',
      question: 'Read the passage and answer: The main idea is...',
      passage: 'Technology has revolutionized how we communicate...',
      options: ['Technology is bad', 'Communication changed', 'People talk less', 'Old ways better'],
      correct: 1
    },
    {
      id: 4,
      category: 'Listening',
      question: 'Listen to the audio and select the speaker\'s emotion:',
      audioUrl: '/audio/listening1.mp3',
      options: ['Happy', 'Sad', 'Angry', 'Surprised'],
      correct: 0
    },
    {
      id: 5,
      category: 'Writing',
      question: 'Write a short paragraph about your hobbies.',
      type: 'essay'
    }
  ];

  useEffect(() => {
    if (testState === 'taking' && timeRemaining > 0) {
      const timer = setTimeout(() => {
        setTimeRemaining(timeRemaining - 1);
      }, 1000);
      return () => clearTimeout(timer);
    } else if (timeRemaining === 0 && testState === 'taking') {
      handleSubmitTest();
    }
  }, [timeRemaining, testState]);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleStartTest = () => {
    setTestState('taking');
    setCurrentQuestion(0);
    setAnswers([]);
    setTimeRemaining(1800);
  };

  const handleAnswer = (answer) => {
    const newAnswers = [...answers];
    newAnswers[currentQuestion] = answer;
    setAnswers(newAnswers);
  };

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    }
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const handleSubmitTest = async () => {
    setIsSubmitting(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setTestState('completed');
    setIsSubmitting(false);
  };

  const calculateProgress = () => {
    return ((currentQuestion + 1) / questions.length) * 100;
  };

  const getLevelColor = (level) => {
    const colors = {
      'A1': 'green',
      'A2': 'green',
      'B1': 'blue',
      'B2': 'blue',
      'C1': 'purple',
      'C2': 'purple'
    };
    return colors[level] || 'gray';
  };

  if (testState === 'intro') {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
        <TopNavbar user={{ name: 'Guest User' }} isSidebarOpen={isSidebarOpen} onMenuToggle={() => setIsSidebarOpen(!isSidebarOpen)} />
        <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} activeItem={activeItem} onItemClick={setActiveItem} user={{ name: 'Guest User' }} />

        <main className="lg:ml-64 pt-16">
          <div className="p-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="max-w-4xl mx-auto"
            >
              <Card className="overflow-hidden">
                <div className="bg-gradient-to-r from-primary-500 to-primary-700 text-white p-8">
                  <div className="text-center">
                    <Target className="w-16 h-16 mx-auto mb-4" />
                    <h1 className="text-3xl font-bold mb-4">
                      English Placement Test
                    </h1>
                    <p className="text-primary-100 mb-6">
                      Find your perfect starting level with our comprehensive assessment
                    </p>
                  </div>
                </div>

                <CardContent className="p-8">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                    <div className="text-center">
                      <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center mx-auto mb-3">
                        <Clock className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                      </div>
                      <h3 className="font-semibold mb-2">30 Minutes</h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        Complete the test at your own pace
                      </p>
                    </div>

                    <div className="text-center">
                      <div className="w-12 h-12 bg-green-100 dark:bg-green-900 rounded-lg flex items-center justify-center mx-auto mb-3">
                        <BookOpen className="w-6 h-6 text-green-600 dark:text-green-400" />
                      </div>
                      <h3 className="font-semibold mb-2">5 Skills</h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        Grammar, Vocabulary, Reading, Listening, Writing
                      </p>
                    </div>

                    <div className="text-center">
                      <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900 rounded-lg flex items-center justify-center mx-auto mb-3">
                        <Award className="w-6 h-6 text-purple-600 dark:text-purple-400" />
                      </div>
                      <h3 className="font-semibold mb-2">Instant Results</h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        Get personalized recommendations immediately
                      </p>
                    </div>
                  </div>

                  <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-6 mb-8">
                    <h3 className="font-semibold text-blue-900 dark:text-blue-100 mb-3">
                      What to Expect:
                    </h3>
                    <ul className="space-y-2 text-blue-800 dark:text-blue-200">
                      <li className="flex items-center gap-2">
                        <CheckCircle className="w-4 h-4" />
                        <span>Multiple choice questions for most sections</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle className="w-4 h-4" />
                        <span>One short writing prompt</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle className="w-4 h-4" />
                        <span>Audio clips for listening comprehension</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle className="w-4 h-4" />
                        <span>Adaptive difficulty based on your answers</span>
                      </li>
                    </ul>
                  </div>

                  <div className="text-center">
                    <Button size="lg" onClick={handleStartTest}>
                      Start Placement Test
                      <ChevronRight className="w-5 h-5 ml-2" />
                    </Button>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mt-3">
                      Take your time and answer honestly for the best results
                    </p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </main>
      </div>
    );
  }

  if (testState === 'taking') {
    const question = questions[currentQuestion];
    
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
        <TopNavbar user={{ name: 'Guest User' }} isSidebarOpen={isSidebarOpen} onMenuToggle={() => setIsSidebarOpen(!isSidebarOpen)} />
        <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} activeItem={activeItem} onItemClick={setActiveItem} user={{ name: 'Guest User' }} />

        <main className="lg:ml-64 pt-16">
          <div className="p-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="max-w-4xl mx-auto"
            >
              {/* Header */}
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-4">
                  <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                    Placement Test
                  </h1>
                  <Badge variant="outline">
                    Question {currentQuestion + 1} of {questions.length}
                  </Badge>
                </div>
                
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2">
                    <Clock className="w-5 h-5 text-gray-500" />
                    <span className={`font-mono ${timeRemaining < 300 ? 'text-red-600' : 'text-gray-700 dark:text-gray-300'}`}>
                      {formatTime(timeRemaining)}
                    </span>
                  </div>
                  <Button variant="outline" onClick={handleSubmitTest}>
                    Submit Test
                  </Button>
                </div>
              </div>

              {/* Progress Bar */}
              <div className="mb-8">
                <ProgressBar value={calculateProgress()} max={100} showLabel />
              </div>

              {/* Question Card */}
              <Card>
                <CardContent className="p-8">
                  <div className="mb-6">
                    <Badge variant="secondary" className="mb-4">
                      {question.category}
                    </Badge>
                    <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-2">
                      {question.question}
                    </h2>
                    {question.passage && (
                      <div className="bg-gray-50 dark:bg-gray-800 p-4 rounded-lg mb-4">
                        <p className="text-gray-700 dark:text-gray-300">
                          {question.passage}
                        </p>
                      </div>
                    )}
                  </div>

                  {question.type === 'essay' ? (
                    <div>
                      <textarea
                        className="w-full h-32 px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 resize-none"
                        placeholder="Write your answer here..."
                        value={answers[currentQuestion] || ''}
                        onChange={(e) => handleAnswer(e.target.value)}
                      />
                    </div>
                  ) : question.audioUrl ? (
                    <div className="space-y-4">
                      <div className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg flex items-center gap-4">
                        <Button variant="outline">
                          <Play className="w-4 h-4 mr-2" />
                          Play Audio
                        </Button>
                        <span className="text-sm text-gray-600 dark:text-gray-400">
                          Audio will play once
                        </span>
                      </div>
                      
                      <div className="space-y-3">
                        {question.options.map((option, index) => (
                          <label
                            key={index}
                            className={`block p-4 border-2 rounded-lg cursor-pointer transition-colors ${
                              answers[currentQuestion] === index
                                ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20'
                                : 'border-gray-200 dark:border-gray-700 hover:border-gray-300'
                            }`}
                          >
                            <div className="flex items-center gap-3">
                              <input
                                type="radio"
                                name={`question-${currentQuestion}`}
                                checked={answers[currentQuestion] === index}
                                onChange={() => handleAnswer(index)}
                                className="w-4 h-4 text-primary-600"
                              />
                              <span className="text-gray-900 dark:text-gray-100">
                                {option}
                              </span>
                            </div>
                          </label>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {question.options.map((option, index) => (
                        <label
                          key={index}
                          className={`block p-4 border-2 rounded-lg cursor-pointer transition-colors ${
                            answers[currentQuestion] === index
                              ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20'
                              : 'border-gray-200 dark:border-gray-700 hover:border-gray-300'
                          }`}
                        >
                          <div className="flex items-center gap-3">
                            <input
                              type="radio"
                              name={`question-${currentQuestion}`}
                              checked={answers[currentQuestion] === index}
                              onChange={() => handleAnswer(index)}
                              className="w-4 h-4 text-primary-600"
                            />
                            <span className="text-gray-900 dark:text-gray-100">
                              {option}
                            </span>
                          </div>
                        </label>
                      ))}
                    </div>
                  )}

                  {/* Navigation */}
                  <div className="flex justify-between items-center mt-8">
                    <Button
                      variant="outline"
                      onClick={handlePrevious}
                      disabled={currentQuestion === 0}
                    >
                      <ChevronLeft className="w-4 h-4 mr-2" />
                      Previous
                    </Button>

                    <Button
                      onClick={handleNext}
                      disabled={currentQuestion === questions.length - 1 && !answers[currentQuestion]}
                    >
                      {currentQuestion === questions.length - 1 ? 'Submit' : 'Next'}
                      <ChevronRight className="w-4 h-4 ml-2" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </main>
      </div>
    );
  }

  if (testState === 'completed') {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
        <TopNavbar user={{ name: 'Guest User' }} isSidebarOpen={isSidebarOpen} onMenuToggle={() => setIsSidebarOpen(!isSidebarOpen)} />
        <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} activeItem={activeItem} onItemClick={setActiveItem} user={{ name: 'Guest User' }} />

        <main className="lg:ml-64 pt-16">
          <div className="p-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="max-w-4xl mx-auto"
            >
              <Card className="overflow-hidden">
                <div className="bg-gradient-to-r from-green-500 to-green-700 text-white p-8">
                  <div className="text-center">
                    <CheckCircle className="w-16 h-16 mx-auto mb-4" />
                    <h1 className="text-3xl font-bold mb-4">
                      Test Completed!
                    </h1>
                    <p className="text-green-100">
                      Here are your personalized results and recommendations
                    </p>
                  </div>
                </div>

                <CardContent className="p-8">
                  {/* Overall Result */}
                  <div className="text-center mb-8">
                    <div className="mb-4">
                      <CircularProgress value={testResults.score} size={120} />
                    </div>
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-2">
                      Your Level: <Badge variant={getLevelColor(testResults.level)} className="text-lg">
                        {testResults.level}
                      </Badge>
                    </h2>
                    <p className="text-gray-600 dark:text-gray-400">
                      Overall Score: {testResults.score}%
                    </p>
                  </div>

                  {/* Skills Breakdown */}
                  <div className="mb-8">
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">
                      Skills Breakdown
                    </h3>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                      {Object.entries(testResults.skills).map(([skill, score]) => (
                        <div key={skill} className="p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                          <div className="flex justify-between items-center mb-2">
                            <span className="capitalize font-medium text-gray-900 dark:text-gray-100">
                              {skill}
                            </span>
                            <span className="text-sm text-gray-600 dark:text-gray-400">
                              {score}%
                            </span>
                          </div>
                          <ProgressBar value={score} max={100} size="sm" />
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Recommendations */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                    <div>
                      <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">
                        Recommendations
                      </h3>
                      <div className="space-y-3">
                        {testResults.recommendations.map((rec, index) => (
                          <div key={index} className="flex items-start gap-3">
                            <Target className="w-5 h-5 text-primary-600 dark:text-primary-400 mt-0.5" />
                            <span className="text-gray-700 dark:text-gray-300">
                              {rec}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div>
                      <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">
                        Next Steps
                      </h3>
                      <div className="space-y-3">
                        {testResults.nextSteps.map((step, index) => (
                          <div key={index} className="flex items-start gap-3">
                            <TrendingUp className="w-5 h-5 text-green-600 dark:text-green-400 mt-0.5" />
                            <span className="text-gray-700 dark:text-gray-300">
                              {step}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex justify-center gap-4">
                    <Button size="lg">
                      Start Learning
                      <BookOpen className="w-5 h-5 ml-2" />
                    </Button>
                    <Button variant="outline" size="lg">
                      <RotateCcw className="w-5 h-5 mr-2" />
                      Retake Test
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </main>
      </div>
    );
  }

  return null;
};

export default PlacementTestPage;
