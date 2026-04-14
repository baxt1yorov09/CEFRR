import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Clock,
  CheckCircle,
  AlertCircle,
  BookOpen,
  Target,
  Award,
  TrendingUp,
  FileText,
  Headphones,
  Mic,
  Volume2,
  ChevronLeft,
  ChevronRight,
  RotateCcw,
  Download,
  Share2,
  BarChart3,
  Brain,
  Zap,
  Star,
  Flag,
  Play,
  Pause,
  SkipForward
} from 'lucide-react';
import { cn } from '../../utils/cn';
import Button from '../ui/Button';
import Card from '../ui/Card';
import { Badge } from '../ui/Badge';
import { ProgressBar, CircularProgress } from '../ui/Progress';

const CEFRTestCenter = () => {
  const [testState, setTestState] = useState('selection'); // selection, instructions, taking, results
  const [selectedTest, setSelectedTest] = useState(null);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState({});
  const [timeRemaining, setTimeRemaining] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [flaggedQuestions, setFlaggedQuestions] = useState([]);
  const [showResults, setShowResults] = useState(false);
  const [testResults, setTestResults] = useState(null);
  const [isRecording, setIsRecording] = useState(false);
  const [audioBlob, setAudioBlob] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const timerRef = useRef(null);
  const mediaRecorderRef = useRef(null);

  const availableTests = [
    {
      id: 'placement',
      name: 'CEFR Placement Test',
      description: 'Comprehensive assessment to determine your current English level',
      duration: 1800, // 30 minutes
      questions: 40,
      sections: ['Grammar', 'Vocabulary', 'Reading', 'Listening', 'Speaking', 'Writing'],
      level: 'All Levels',
      type: 'placement',
      icon: Target,
      color: 'primary'
    },
    {
      id: 'ielts_practice',
      name: 'IELTS Practice Test',
      description: 'Full IELTS exam simulation with authentic questions',
      duration: 10800, // 3 hours
      questions: 120,
      sections: ['Listening', 'Reading', 'Writing', 'Speaking'],
      level: 'B1-C2',
      type: 'practice',
      icon: Award,
      color: 'success'
    },
    {
      id: 'toefl_practice',
      name: 'TOEFL Practice Test',
      description: 'Complete TOEFL iBT test preparation',
      duration: 7200, // 2 hours
      questions: 100,
      sections: ['Reading', 'Listening', 'Speaking', 'Writing'],
      level: 'B1-C2',
      type: 'practice',
      icon: BookOpen,
      color: 'warning'
    },
    {
      id: 'grammar_focus',
      name: 'Grammar Assessment',
      description: 'Detailed evaluation of your grammar skills',
      duration: 900, // 15 minutes
      questions: 25,
      sections: ['Grammar'],
      level: 'A1-C2',
      type: 'skill',
      icon: FileText,
      color: 'info'
    },
    {
      id: 'vocabulary_test',
      name: 'Vocabulary Test',
      description: 'Test your vocabulary range and usage',
      duration: 600, // 10 minutes
      questions: 30,
      sections: ['Vocabulary'],
      level: 'A1-C2',
      type: 'skill',
      icon: Brain,
      color: 'purple'
    },
    {
      id: 'weekly_progress',
      name: 'Weekly Progress Test',
      description: 'Track your learning progress this week',
      duration: 1200, // 20 minutes
      questions: 35,
      sections: ['Mixed Skills'],
      level: 'Personalized',
      type: 'progress',
      icon: TrendingUp,
      color: 'orange'
    }
  ];

  const sampleQuestions = [
    {
      id: 1,
      section: 'Grammar',
      type: 'multiple_choice',
      question: "Choose the correct form: 'She ___ to London last year.'",
      options: ['go', 'went', 'gone', 'going'],
      correct: 1,
      explanation: 'The past tense of "go" is "went" for past actions.'
    },
    {
      id: 2,
      section: 'Vocabulary',
      type: 'multiple_choice',
      question: "What does 'ubiquitous' mean?",
      options: ['Rare', 'Everywhere', 'Expensive', 'Ancient'],
      correct: 1,
      explanation: 'Ubiquitous means present, appearing, or found everywhere.'
    },
    {
      id: 3,
      section: 'Reading',
      type: 'comprehension',
      passage: "Climate change is one of the most pressing challenges of our time. Rising global temperatures, melting ice caps, and extreme weather events are clear indicators that immediate action is needed.",
      question: "What is the main concern discussed in the passage?",
      options: ['Economic growth', 'Climate change', 'Technology', 'Education'],
      correct: 1,
      explanation: 'The passage clearly focuses on climate change as the main concern.'
    },
    {
      id: 4,
      section: 'Listening',
      type: 'audio',
      audioUrl: '/api/audio/listening1.mp3',
      transcript: "The meeting has been rescheduled to 3 PM tomorrow due to a conflict.",
      question: "What time was the meeting rescheduled to?",
      options: ['2 PM', '3 PM', '4 PM', '5 PM'],
      correct: 1,
      explanation: 'The speaker clearly states the meeting was rescheduled to 3 PM.'
    },
    {
      id: 5,
      section: 'Speaking',
      type: 'speaking',
      prompt: "Describe your favorite hobby and explain why you enjoy it. You have 2 minutes to prepare and 2 minutes to speak.",
      timeLimit: 120,
      preparationTime: 120
    },
    {
      id: 6,
      section: 'Writing',
      type: 'essay',
      prompt: "Write an essay about the importance of learning a second language. Include at least 250 words.",
      wordLimit: { min: 250, max: 300 },
      timeLimit: 1800
    }
  ];

  useEffect(() => {
    if (testState === 'taking' && timeRemaining > 0 && !isPaused) {
      timerRef.current = setTimeout(() => {
        setTimeRemaining(prev => prev - 1);
      }, 1000);
    } else if (timeRemaining === 0 && testState === 'taking') {
      handleSubmitTest();
    }

    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, [testState, timeRemaining, isPaused]);

  const formatTime = (seconds) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    
    if (hours > 0) {
      return `${hours}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    }
    return `${minutes}:${secs.toString().padStart(2, '0')}`;
  };

  const startTest = (test) => {
    setSelectedTest(test);
    setTimeRemaining(test.duration);
    setTestState('instructions');
    setAnswers({});
    setCurrentQuestion(0);
    setFlaggedQuestions([]);
  };

  const beginTest = () => {
    setTestState('taking');
  };

  const handleAnswer = (questionId, answer) => {
    setAnswers(prev => ({
      ...prev,
      [questionId]: answer
    }));
  };

  const nextQuestion = () => {
    if (currentQuestion < sampleQuestions.length - 1) {
      setCurrentQuestion(prev => prev + 1);
    }
  };

  const prevQuestion = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(prev => prev - 1);
    }
  };

  const toggleFlag = (questionId) => {
    setFlaggedQuestions(prev => 
      prev.includes(questionId)
        ? prev.filter(id => id !== questionId)
        : [...prev, questionId]
    );
  };

  const jumpToQuestion = (index) => {
    setCurrentQuestion(index);
  };

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      mediaRecorderRef.current = new MediaRecorder(stream);
      const chunks = [];

      mediaRecorderRef.current.ondataavailable = (event) => {
        chunks.push(event.data);
      };

      mediaRecorderRef.current.onstop = () => {
        const blob = new Blob(chunks, { type: 'audio/wav' });
        setAudioBlob(blob);
        stream.getTracks().forEach(track => track.stop());
      };

      mediaRecorderRef.current.start();
      setIsRecording(true);
    } catch (error) {
      console.error('Error accessing microphone:', error);
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
    }
  };

  const playAudio = (audioUrl) => {
    const audio = new Audio(audioUrl);
    audio.play();
    setIsPlaying(true);
    audio.onended = () => setIsPlaying(false);
  };

  const handleSubmitTest = () => {
    // Calculate results
    const correctAnswers = Object.keys(answers).filter(key => {
      const question = sampleQuestions.find(q => q.id === parseInt(key));
      return question && answers[key] === question.correct;
    }).length;

    const totalQuestions = sampleQuestions.length;
    const score = Math.round((correctAnswers / totalQuestions) * 100);

    // Determine CEFR level based on score
    let cefrLevel = 'A1';
    if (score >= 90) cefrLevel = 'C2';
    else if (score >= 80) cefrLevel = 'C1';
    else if (score >= 65) cefrLevel = 'B2';
    else if (score >= 50) cefrLevel = 'B1';
    else if (score >= 35) cefrLevel = 'A2';

    const results = {
      score,
      correctAnswers,
      totalQuestions,
      cefrLevel,
      timeSpent: selectedTest.duration - timeRemaining,
      sectionScores: {
        grammar: 85,
        vocabulary: 78,
        reading: 82,
        listening: 75,
        speaking: 70,
        writing: 88
      },
      strengths: ['Grammar', 'Writing'],
      weaknesses: ['Speaking', 'Listening'],
      recommendations: [
        'Practice speaking with native speakers',
        'Listen to English podcasts daily',
        'Join conversation groups'
      ]
    };

    setTestResults(results);
    setShowResults(true);
    setTestState('results');
  };

  const resetTest = () => {
    setTestState('selection');
    setSelectedTest(null);
    setCurrentQuestion(0);
    setAnswers({});
    setTimeRemaining(0);
    setFlaggedQuestions([]);
    setShowResults(false);
    setTestResults(null);
  };

  const currentQ = sampleQuestions[currentQuestion];

  if (testState === 'selection') {
    return (
      <div className="max-w-6xl mx-auto p-6">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">CEFR Test Center</h1>
          <p className="text-gray-600">
            Comprehensive assessments to evaluate and improve your English skills
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {availableTests.map(test => {
            const Icon = test.icon;
            return (
              <motion.div
                key={test.id}
                whileHover={{ y: -4 }}
                className="cursor-pointer"
                onClick={() => startTest(test)}
              >
                <Card className="h-full p-6 hover:shadow-lg transition-shadow">
                  <div className="flex items-center justify-between mb-4">
                    <div className={`w-12 h-12 bg-${test.color}-100 rounded-lg flex items-center justify-center`}>
                      <Icon className={`w-6 h-6 text-${test.color}-600`} />
                    </div>
                    <Badge variant={test.color === 'primary' ? 'primary' : 
                                 test.color === 'success' ? 'success' : 
                                 test.color === 'warning' ? 'warning' :
                                 test.color === 'info' ? 'info' :
                                 test.color === 'purple' ? 'purple' : 'orange'}>
                      {test.level}
                    </Badge>
                  </div>
                  
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">{test.name}</h3>
                  <p className="text-gray-600 text-sm mb-4">{test.description}</p>
                  
                  <div className="space-y-2 text-sm text-gray-500">
                    <div className="flex justify-between">
                      <span>Duration:</span>
                      <span className="font-medium">{formatTime(test.duration)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Questions:</span>
                      <span className="font-medium">{test.questions}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Sections:</span>
                      <span className="font-medium">{test.sections.length}</span>
                    </div>
                  </div>
                  
                  <div className="mt-4 pt-4 border-t border-gray-200">
                    <div className="flex flex-wrap gap-1">
                      {test.sections.map((section, index) => (
                        <Badge key={index} variant="outline" size="sm">
                          {section}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>
    );
  }

  if (testState === 'instructions') {
    return (
      <div className="max-w-4xl mx-auto p-6">
        <Card className="p-8">
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Target className="w-8 h-8 text-primary-600" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">{selectedTest.name}</h2>
            <p className="text-gray-600">{selectedTest.description}</p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 mb-8">
            <div>
              <h3 className="font-semibold text-gray-900 mb-3">Test Information</h3>
              <div className="space-y-2">
                <div className="flex justify-between py-2 border-b border-gray-100">
                  <span className="text-gray-600">Duration</span>
                  <span className="font-medium">{formatTime(selectedTest.duration)}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-gray-100">
                  <span className="text-gray-600">Total Questions</span>
                  <span className="font-medium">{selectedTest.questions}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-gray-100">
                  <span className="text-gray-600">Sections</span>
                  <span className="font-medium">{selectedTest.sections.join(', ')}</span>
                </div>
                <div className="flex justify-between py-2">
                  <span className="text-gray-600">Level</span>
                  <Badge variant="outline">{selectedTest.level}</Badge>
                </div>
              </div>
            </div>

            <div>
              <h3 className="font-semibold text-gray-900 mb-3">Important Instructions</h3>
              <ul className="space-y-2 text-sm text-gray-600">
                <li className="flex items-start">
                  <CheckCircle className="w-4 h-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                  Read each question carefully before answering
                </li>
                <li className="flex items-start">
                  <CheckCircle className="w-4 h-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                  Manage your time effectively - you have {formatTime(selectedTest.duration)}
                </li>
                <li className="flex items-start">
                  <CheckCircle className="w-4 h-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                  For speaking questions, ensure your microphone is working
                </li>
                <li className="flex items-start">
                  <CheckCircle className="w-4 h-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                  You can flag questions to review later
                </li>
                <li className="flex items-start">
                  <AlertCircle className="w-4 h-4 text-yellow-500 mr-2 mt-0.5 flex-shrink-0" />
                  Once submitted, you cannot change your answers
                </li>
              </ul>
            </div>
          </div>

          <div className="flex justify-center space-x-4">
            <Button variant="outline" onClick={resetTest}>
              <ChevronLeft className="w-4 h-4 mr-2" />
              Back to Tests
            </Button>
            <Button onClick={beginTest} size="lg">
              Start Test
              <ChevronRight className="w-4 h-4 ml-2" />
            </Button>
          </div>
        </Card>
      </div>
    );
  }

  if (testState === 'taking') {
    return (
      <div className="max-w-6xl mx-auto p-6">
        {/* Header */}
        <div className="bg-white rounded-lg border border-gray-200 p-4 mb-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <h2 className="text-xl font-semibold text-gray-900">{selectedTest.name}</h2>
              <Badge variant="outline">
                Question {currentQuestion + 1} of {sampleQuestions.length}
              </Badge>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <Clock className="w-4 h-4 text-gray-500" />
                <span className={cn(
                  "font-mono font-medium",
                  timeRemaining < 300 && "text-red-600"
                )}>
                  {formatTime(timeRemaining)}
                </span>
              </div>
              
              <Button
                variant="outline"
                size="sm"
                onClick={() => setIsPaused(!isPaused)}
              >
                {isPaused ? (
                  <Play className="w-4 h-4" />
                ) : (
                  <Pause className="w-4 h-4" />
                )}
              </Button>
            </div>
          </div>
          
          <ProgressBar 
            value={((currentQuestion + 1) / sampleQuestions.length) * 100} 
            className="mt-3"
          />
        </div>

        <div className="grid lg:grid-cols-4 gap-6">
          {/* Main Question Area */}
          <div className="lg:col-span-3">
            <Card className="p-8">
              {/* Question Header */}
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center space-x-3">
                  <Badge variant="outline">{currentQ.section}</Badge>
                  <span className="text-sm text-gray-500">
                    {currentQ.type === 'multiple_choice' && 'Multiple Choice'}
                    {currentQ.type === 'comprehension' && 'Reading Comprehension'}
                    {currentQ.type === 'audio' && 'Listening'}
                    {currentQ.type === 'speaking' && 'Speaking'}
                    {currentQ.type === 'essay' && 'Writing'}
                  </span>
                </div>
                
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => toggleFlag(currentQ.id)}
                  className={flaggedQuestions.includes(currentQ.id) ? 'text-yellow-600' : ''}
                >
                  <Flag className="w-4 h-4" />
                </Button>
              </div>

              {/* Question Content */}
              <div className="mb-8">
                {currentQ.type === 'multiple_choice' && (
                  <div>
                    <h3 className="text-lg font-medium text-gray-900 mb-6">
                      {currentQ.question}
                    </h3>
                    <div className="space-y-3">
                      {currentQ.options.map((option, index) => (
                        <label
                          key={index}
                          className={cn(
                            "flex items-center p-4 rounded-lg border-2 cursor-pointer transition-all",
                            answers[currentQ.id] === index
                              ? "border-primary-500 bg-primary-50"
                              : "border-gray-200 hover:border-gray-300"
                          )}
                        >
                          <input
                            type="radio"
                            name={`question-${currentQ.id}`}
                            value={index}
                            checked={answers[currentQ.id] === index}
                            onChange={() => handleAnswer(currentQ.id, index)}
                            className="mr-3"
                          />
                          <span className="flex-1">{option}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                )}

                {currentQ.type === 'comprehension' && (
                  <div>
                    <div className="bg-gray-50 rounded-lg p-6 mb-6">
                      <p className="text-gray-800 leading-relaxed">
                        {currentQ.passage}
                      </p>
                    </div>
                    <h3 className="text-lg font-medium text-gray-900 mb-6">
                      {currentQ.question}
                    </h3>
                    <div className="space-y-3">
                      {currentQ.options.map((option, index) => (
                        <label
                          key={index}
                          className={cn(
                            "flex items-center p-4 rounded-lg border-2 cursor-pointer transition-all",
                            answers[currentQ.id] === index
                              ? "border-primary-500 bg-primary-50"
                              : "border-gray-200 hover:border-gray-300"
                          )}
                        >
                          <input
                            type="radio"
                            name={`question-${currentQ.id}`}
                            value={index}
                            checked={answers[currentQ.id] === index}
                            onChange={() => handleAnswer(currentQ.id, index)}
                            className="mr-3"
                          />
                          <span className="flex-1">{option}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                )}

                {currentQ.type === 'audio' && (
                  <div>
                    <div className="bg-blue-50 rounded-lg p-6 mb-6">
                      <div className="flex items-center justify-center space-x-4">
                        <Button
                          onClick={() => playAudio(currentQ.audioUrl)}
                          disabled={isPlaying}
                        >
                          {isPlaying ? (
                            <Pause className="w-4 h-4" />
                          ) : (
                            <Play className="w-4 h-4" />
                          )}
                          {isPlaying ? 'Pause' : 'Play Audio'}
                        </Button>
                        <div className="text-sm text-gray-600">
                          You can play the audio twice
                        </div>
                      </div>
                    </div>
                    <h3 className="text-lg font-medium text-gray-900 mb-6">
                      {currentQ.question}
                    </h3>
                    <div className="space-y-3">
                      {currentQ.options.map((option, index) => (
                        <label
                          key={index}
                          className={cn(
                            "flex items-center p-4 rounded-lg border-2 cursor-pointer transition-all",
                            answers[currentQ.id] === index
                              ? "border-primary-500 bg-primary-50"
                              : "border-gray-200 hover:border-gray-300"
                          )}
                        >
                          <input
                            type="radio"
                            name={`question-${currentQ.id}`}
                            value={index}
                            checked={answers[currentQ.id] === index}
                            onChange={() => handleAnswer(currentQ.id, index)}
                            className="mr-3"
                          />
                          <span className="flex-1">{option}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                )}

                {currentQ.type === 'speaking' && (
                  <div>
                    <div className="bg-yellow-50 rounded-lg p-6 mb-6">
                      <h3 className="text-lg font-medium text-gray-900 mb-4">
                        Speaking Task
                      </h3>
                      <p className="text-gray-800 mb-4">
                        {currentQ.prompt}
                      </p>
                      <div className="text-sm text-gray-600">
                        Time limit: {formatTime(currentQ.timeLimit)}
                      </div>
                    </div>
                    
                    <div className="text-center">
                      <div className="w-32 h-32 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                        <Mic className="w-16 h-16 text-red-600" />
                      </div>
                      
                      <Button
                        size="lg"
                        onClick={isRecording ? stopRecording : startRecording}
                        variant={isRecording ? "error" : "primary"}
                      >
                        {isRecording ? (
                          <>
                            <Pause className="w-4 h-4 mr-2" />
                            Stop Recording
                          </>
                        ) : (
                          <>
                            <Mic className="w-4 h-4 mr-2" />
                            Start Recording
                          </>
                        )}
                      </Button>
                      
                      {audioBlob && (
                        <div className="mt-4">
                          <Button variant="outline" onClick={() => playAudio(URL.createObjectURL(audioBlob))}>
                            <Volume2 className="w-4 h-4 mr-2" />
                            Play Recording
                          </Button>
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {currentQ.type === 'essay' && (
                  <div>
                    <div className="bg-green-50 rounded-lg p-6 mb-6">
                      <h3 className="text-lg font-medium text-gray-900 mb-4">
                        Writing Task
                      </h3>
                      <p className="text-gray-800 mb-4">
                        {currentQ.prompt}
                      </p>
                      <div className="text-sm text-gray-600">
                        Word count: {currentQ.wordLimit.min} - {currentQ.wordLimit.max} words
                      </div>
                    </div>
                    
                    <textarea
                      className="w-full h-64 p-4 border-2 border-gray-300 rounded-lg focus:border-primary-500 focus:outline-none"
                      placeholder="Start writing your essay here..."
                      value={answers[currentQ.id] || ''}
                      onChange={(e) => handleAnswer(currentQ.id, e.target.value)}
                    />
                    
                    <div className="mt-2 text-right text-sm text-gray-600">
                      Words: {answers[currentQ.id]?.split(' ').filter(w => w).length || 0}
                    </div>
                  </div>
                )}
              </div>

              {/* Navigation */}
              <div className="flex items-center justify-between pt-6 border-t border-gray-200">
                <Button
                  variant="outline"
                  onClick={prevQuestion}
                  disabled={currentQuestion === 0}
                >
                  <ChevronLeft className="w-4 h-4 mr-2" />
                  Previous
                </Button>
                
                <div className="flex items-center space-x-2">
                  {currentQuestion < sampleQuestions.length - 1 ? (
                    <Button onClick={nextQuestion}>
                      Next
                      <ChevronRight className="w-4 h-4 ml-2" />
                    </Button>
                  ) : (
                    <Button onClick={handleSubmitTest} variant="success">
                      Submit Test
                      <CheckCircle className="w-4 h-4 ml-2" />
                    </Button>
                  )}
                </div>
              </div>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Question Navigator */}
            <Card className="p-6">
              <h3 className="font-semibold text-gray-900 mb-4">Question Navigator</h3>
              <div className="grid grid-cols-5 gap-2">
                {sampleQuestions.map((question, index) => (
                  <button
                    key={question.id}
                    onClick={() => jumpToQuestion(index)}
                    className={cn(
                      "w-10 h-10 rounded-lg text-sm font-medium transition-all",
                      index === currentQuestion
                        ? "bg-primary-500 text-white"
                        : answers[question.id] !== undefined
                        ? "bg-green-100 text-green-700 border border-green-300"
                        : flaggedQuestions.includes(question.id)
                        ? "bg-yellow-100 text-yellow-700 border border-yellow-300"
                        : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                    )}
                  >
                    {index + 1}
                  </button>
                ))}
              </div>
              
              <div className="mt-4 space-y-2 text-sm">
                <div className="flex items-center">
                  <div className="w-4 h-4 bg-primary-500 rounded mr-2"></div>
                  <span>Current</span>
                </div>
                <div className="flex items-center">
                  <div className="w-4 h-4 bg-green-100 border border-green-300 rounded mr-2"></div>
                  <span>Answered</span>
                </div>
                <div className="flex items-center">
                  <div className="w-4 h-4 bg-yellow-100 border border-yellow-300 rounded mr-2"></div>
                  <span>Flagged</span>
                </div>
                <div className="flex items-center">
                  <div className="w-4 h-4 bg-gray-100 rounded mr-2"></div>
                  <span>Not Answered</span>
                </div>
              </div>
            </Card>

            {/* Progress */}
            <Card className="p-6">
              <h3 className="font-semibold text-gray-900 mb-4">Progress</h3>
              <div className="space-y-3">
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-gray-600">Completed</span>
                    <span className="font-medium">
                      {Object.keys(answers).length}/{sampleQuestions.length}
                    </span>
                  </div>
                  <ProgressBar 
                    value={(Object.keys(answers).length / sampleQuestions.length) * 100}
                  />
                </div>
                
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-gray-600">Flagged</span>
                    <span className="font-medium">{flaggedQuestions.length}</span>
                  </div>
                  <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-yellow-500 transition-all duration-300"
                      style={{ width: `${(flaggedQuestions.length / sampleQuestions.length) * 100}%` }}
                    />
                  </div>
                </div>
              </div>
            </Card>

            {/* Timer */}
            <Card className="p-6">
              <h3 className="font-semibold text-gray-900 mb-4">Time Remaining</h3>
              <div className="text-center">
                <div className={cn(
                  "text-3xl font-bold font-mono",
                  timeRemaining < 300 && "text-red-600 animate-pulse"
                )}>
                  {formatTime(timeRemaining)}
                </div>
                {timeRemaining < 300 && (
                  <p className="text-sm text-red-600 mt-2">
                    Less than 5 minutes remaining!
                  </p>
                )}
              </div>
            </Card>
          </div>
        </div>
      </div>
    );
  }

  if (testState === 'results' && testResults) {
    return (
      <div className="max-w-4xl mx-auto p-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center mb-8"
        >
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Award className="w-10 h-10 text-green-600" />
          </div>
          
          <h2 className="text-3xl font-bold text-gray-900 mb-2">Test Completed!</h2>
          <p className="text-gray-600">Here are your results</p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <Card className="text-center p-6">
            <div className="text-3xl font-bold text-primary-600 mb-2">{testResults.score}%</div>
            <div className="text-sm text-gray-600">Overall Score</div>
          </Card>
          
          <Card className="text-center p-6">
            <div className="text-3xl font-bold text-green-600 mb-2">{testResults.cefrLevel}</div>
            <div className="text-sm text-gray-600">CEFR Level</div>
          </Card>
          
          <Card className="text-center p-6">
            <div className="text-3xl font-bold text-purple-600 mb-2">
              {testResults.correctAnswers}/{testResults.totalQuestions}
            </div>
            <div className="text-sm text-gray-600">Correct Answers</div>
          </Card>
        </div>

        {/* Section Scores */}
        <Card className="p-6 mb-6">
          <h3 className="font-semibold text-gray-900 mb-4">Section Performance</h3>
          <div className="space-y-3">
            {Object.entries(testResults.sectionScores).map(([section, score]) => (
              <div key={section}>
                <div className="flex justify-between mb-1">
                  <span className="text-gray-700 capitalize">{section}</span>
                  <span className="font-medium">{score}%</span>
                </div>
                <ProgressBar value={score} />
              </div>
            ))}
          </div>
        </Card>

        {/* Strengths and Weaknesses */}
        <div className="grid md:grid-cols-2 gap-6 mb-6">
          <Card className="p-6">
            <h3 className="font-semibold text-gray-900 mb-4 flex items-center">
              <TrendingUp className="w-5 h-5 text-green-500 mr-2" />
              Strengths
            </h3>
            <div className="space-y-2">
              {testResults.strengths.map((strength, index) => (
                <div key={index} className="flex items-center text-green-700">
                  <CheckCircle className="w-4 h-4 mr-2" />
                  {strength}
                </div>
              ))}
            </div>
          </Card>
          
          <Card className="p-6">
            <h3 className="font-semibold text-gray-900 mb-4 flex items-center">
              <AlertCircle className="w-5 h-5 text-yellow-500 mr-2" />
              Areas for Improvement
            </h3>
            <div className="space-y-2">
              {testResults.weaknesses.map((weakness, index) => (
                <div key={index} className="flex items-center text-yellow-700">
                  <AlertCircle className="w-4 h-4 mr-2" />
                  {weakness}
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* Recommendations */}
        <Card className="p-6 mb-6">
          <h3 className="font-semibold text-gray-900 mb-4">Recommendations</h3>
          <div className="space-y-2">
            {testResults.recommendations.map((rec, index) => (
              <div key={index} className="flex items-start text-gray-700">
                <Zap className="w-4 h-4 text-blue-500 mr-2 mt-0.5 flex-shrink-0" />
                {rec}
              </div>
            ))}
          </div>
        </Card>

        {/* Actions */}
        <div className="flex justify-center space-x-4">
          <Button variant="outline">
            <Download className="w-4 h-4 mr-2" />
            Download Certificate
          </Button>
          <Button variant="outline">
            <Share2 className="w-4 h-4 mr-2" />
            Share Results
          </Button>
          <Button onClick={resetTest}>
            <RotateCcw className="w-4 h-4 mr-2" />
            Take Another Test
          </Button>
        </div>
      </div>
    );
  }

  return null;
};

export default CEFRTestCenter;
