import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, 
  Clock, 
  CheckCircle, 
  XCircle, 
  Award,
  BarChart3,
  RotateCcw,
  Flag,
  Send,
  AlertCircle
} from 'lucide-react';
import { grammarService } from '../../api/services/grammarService';

const GrammarTestPage = () => {
  const { slug, attemptId } = useParams();
  const navigate = useNavigate();
  const [testData, setTestData] = useState(null);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [flaggedQuestions, setFlaggedQuestions] = useState(new Set());
  const [timeRemaining, setTimeRemaining] = useState(15 * 60); // 15 minutes
  const [testStarted, setTestStarted] = useState(false);
  const [testCompleted, setTestCompleted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [results, setResults] = useState(null);

  useEffect(() => {
    if (attemptId) {
      fetchTestData();
    }
  }, [attemptId]);

  useEffect(() => {
    let timer;
    if (testStarted && !testCompleted && timeRemaining > 0) {
      timer = setInterval(() => {
        setTimeRemaining(prev => {
          if (prev <= 1) {
            handleSubmitTest();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [testStarted, testCompleted, timeRemaining]);

  const fetchTestData = async () => {
    try {
      // In a real implementation, you'd fetch the test data using the attemptId
      // For now, we'll use the startTest response data
      const response = await grammarService.startTest(slug);
      setTestData(response.data);
      setTimeRemaining(response.data.time_limit_minutes * 60);
    } catch (error) {
      console.error('Error fetching test data:', error);
      navigate(`/grammar/${slug}`);
    }
  };

  const handleStartTest = () => {
    setTestStarted(true);
  };

  const handleAnswerChange = (questionId, answer) => {
    setAnswers(prev => ({
      ...prev,
      [questionId]: answer
    }));
  };

  const handleFlagQuestion = (questionId) => {
    setFlaggedQuestions(prev => {
      const newSet = new Set(prev);
      if (newSet.has(questionId)) {
        newSet.delete(questionId);
      } else {
        newSet.add(questionId);
      }
      return newSet;
    });
  };

  const handleNextQuestion = () => {
    if (currentQuestionIndex < testData.questions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
    }
  };

  const handlePreviousQuestion = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(prev => prev - 1);
    }
  };

  const handleSubmitTest = async () => {
    if (submitting) return;

    setSubmitting(true);
    
    // Prepare answers for submission
    const formattedAnswers = Object.entries(answers).map(([questionId, answer]) => ({
      question_id: parseInt(questionId),
      answer: answer
    }));

    try {
      const response = await grammarService.submitTest(attemptId, {
        answers: formattedAnswers
      });
      
      setResults(response.data);
      setTestCompleted(true);
    } catch (error) {
      console.error('Error submitting test:', error);
      setSubmitting(false);
    }
  };

  const formatTime = (seconds) => {
    const minutes = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${minutes}:${secs.toString().padStart(2, '0')}`;
  };

  const getProgressPercentage = () => {
    if (!testData) return 0;
    return ((currentQuestionIndex + 1) / testData.questions.length) * 100;
  };

  const getAnsweredCount = () => {
    return Object.keys(answers).length;
  };

  const renderQuestion = () => {
    if (!testData || !testData.questions[currentQuestionIndex]) return null;

    const question = testData.questions[currentQuestionIndex];
    const userAnswer = answers[question.id];

    return (
      <div className="space-y-6">
        {/* Question Header */}
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              Question {currentQuestionIndex + 1}
            </h3>
            <div 
              className="text-lg text-gray-900"
              dangerouslySetInnerHTML={{ __html: question.question }}
            />
          </div>
          
          <button
            onClick={() => handleFlagQuestion(question.id)}
            className={`ml-4 p-2 rounded-lg transition-colors ${
              flaggedQuestions.has(question.id)
                ? 'bg-yellow-100 text-yellow-700'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            <Flag className="w-5 h-5" />
          </button>
        </div>

        {/* Answer Options */}
        <div className="space-y-3">
          {question.options ? (
            // Multiple Choice
            question.options.map((option, index) => (
              <label
                key={index}
                className={`flex items-center p-4 border-2 rounded-lg cursor-pointer transition-colors ${
                  userAnswer === option
                    ? 'border-blue-500 bg-blue-50'
                    : 'border-gray-300 hover:border-gray-400'
                }`}
              >
                <input
                  type="radio"
                  name={`question-${question.id}`}
                  value={option}
                  checked={userAnswer === option}
                  onChange={(e) => handleAnswerChange(question.id, e.target.value)}
                  className="mr-3"
                />
                <span className="text-lg">{option}</span>
              </label>
            ))
          ) : (
            // Text Input
            <textarea
              value={userAnswer || ''}
              onChange={(e) => handleAnswerChange(question.id, e.target.value)}
              placeholder="Type your answer here..."
              className="w-full px-4 py-3 text-lg border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              rows={4}
            />
          )}
        </div>
      </div>
    );
  };

  const renderResults = () => {
    if (!results) return null;

    const passed = results.score_percentage >= 70;
    
    return (
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          {passed ? (
            <div className="inline-flex items-center justify-center w-20 h-20 bg-green-100 rounded-full mb-4">
              <CheckCircle className="w-10 h-10 text-green-600" />
            </div>
          ) : (
            <div className="inline-flex items-center justify-center w-20 h-20 bg-red-100 rounded-full mb-4">
              <XCircle className="w-10 h-10 text-red-600" />
            </div>
          )}
          
          <h2 className="text-3xl font-bold text-gray-900 mb-2">
            {passed ? '🎉 Test Passed!' : 'Test Not Passed'}
          </h2>
          <p className="text-xl text-gray-600">
            Your Score: {results.correct_answers}/{results.total_questions} ({Math.round(results.score_percentage)}%)
          </p>
        </div>

        {/* Score Breakdown */}
        <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
          <h3 className="text-xl font-semibold text-gray-900 mb-6 flex items-center">
            <BarChart3 className="w-6 h-6 mr-3 text-blue-600" />
            Performance Breakdown
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
            <div className="text-center p-4 bg-gray-50 rounded-lg">
              <div className="text-2xl font-bold text-gray-900">{results.correct_answers}</div>
              <div className="text-sm text-gray-600">Correct Answers</div>
            </div>
            <div className="text-center p-4 bg-gray-50 rounded-lg">
              <div className="text-2xl font-bold text-gray-900">
                {results.total_questions - results.correct_answers}
              </div>
              <div className="text-sm text-gray-600">Incorrect Answers</div>
            </div>
            <div className="text-center p-4 bg-gray-50 rounded-lg">
              <div className="text-2xl font-bold text-gray-900">
                {formatTime(results.time_taken_seconds)}
              </div>
              <div className="text-sm text-gray-600">Time Taken</div>
            </div>
          </div>

          {/* Performance by Category */}
          {results.performance_breakdown && Object.keys(results.performance_breakdown).length > 0 && (
            <div className="space-y-4">
              <h4 className="font-semibold text-gray-900">Performance by Category</h4>
              {Object.entries(results.performance_breakdown).map(([category, data]) => (
                <div key={category} className="flex items-center justify-between">
                  <span className="text-gray-700 capitalize">{category.replace('_', ' ')}</span>
                  <div className="flex items-center">
                    <div className="w-32 bg-gray-200 rounded-full h-2 mr-3">
                      <div
                        className="bg-blue-600 h-2 rounded-full"
                        style={{ 
                          width: `${data.total > 0 ? (data.correct / data.total) * 100 : 0}%` 
                        }}
                      ></div>
                    </div>
                    <span className="text-sm text-gray-600">
                      {data.correct}/{data.total}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Rewards */}
        <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
          <h3 className="text-xl font-semibold text-gray-900 mb-6 flex items-center">
            <Award className="w-6 h-6 mr-3 text-purple-600" />
            Rewards Earned
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="flex items-center p-4 bg-purple-50 rounded-lg">
              <Award className="w-8 h-8 text-purple-600 mr-3" />
              <div>
                <div className="font-semibold text-purple-900">+{results.xp_earned} XP</div>
                <div className="text-sm text-purple-700">Experience Points</div>
              </div>
            </div>
            
            <div className="flex items-center p-4 bg-yellow-50 rounded-lg">
              <span className="text-2xl mr-3">🪙</span>
              <div>
                <div className="font-semibold text-yellow-900">+{results.coins_earned} Coins</div>
                <div className="text-sm text-yellow-700">Platform Coins</div>
              </div>
            </div>
          </div>

          {results.badge_earned && (
            <div className="mt-6 p-4 bg-gradient-to-r from-yellow-100 to-orange-100 rounded-lg border border-yellow-300">
              <div className="flex items-center">
                <span className="text-3xl mr-3">🏆</span>
                <div>
                  <div className="font-semibold text-yellow-900">Badge Earned!</div>
                  <div className="text-yellow-800">{results.badge_earned}</div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Action Buttons */}
        <div className="flex justify-center space-x-4">
          <button
            onClick={() => navigate(`/grammar/${slug}`)}
            className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            Back to Topic
          </button>
          
          {!passed && (
            <button
              onClick={() => window.location.reload()}
              className="px-6 py-3 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors"
            >
              <RotateCcw className="w-5 h-5 mr-2 inline" />
              Retake Test
            </button>
          )}
        </div>
      </div>
    );
  };

  if (testCompleted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8">
        {renderResults()}
      </div>
    );
  }

  if (!testStarted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="max-w-md w-full bg-white rounded-xl shadow-lg p-8">
          <div className="text-center mb-6">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mb-4">
              <Clock className="w-8 h-8 text-blue-600" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Grammar Test</h2>
            <p className="text-gray-600">
              Test your knowledge of this grammar topic
            </p>
          </div>

          <div className="space-y-4 mb-6">
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <span className="text-gray-700">Questions</span>
              <span className="font-medium">{testData?.total_questions || 20}</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <span className="text-gray-700">Time Limit</span>
              <span className="font-medium">{testData?.time_limit_minutes || 15} minutes</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <span className="text-gray-700">Passing Score</span>
              <span className="font-medium">70%</span>
            </div>
          </div>

          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-6">
            <div className="flex items-start">
              <AlertCircle className="w-5 h-5 text-yellow-600 mr-2 flex-shrink-0 mt-0.5" />
              <div className="text-sm text-yellow-800">
                <strong>Important:</strong> Once started, you cannot pause the test. 
                Make sure you have enough time before beginning.
              </div>
            </div>
          </div>

          <button
            onClick={handleStartTest}
            className="w-full px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            Start Test
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <div className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <button
                onClick={() => navigate(`/grammar/${slug}`)}
                className="mr-4 p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <ArrowLeft className="w-5 h-5" />
              </button>
              <div>
                <h1 className="text-xl font-semibold text-gray-900">Grammar Test</h1>
                <p className="text-sm text-gray-600">
                  Question {currentQuestionIndex + 1} of {testData?.questions.length}
                </p>
              </div>
            </div>
            
            {/* Timer */}
            <div className={`flex items-center px-3 py-1 rounded-lg ${
              timeRemaining < 300 ? 'bg-red-100 text-red-700' : 'bg-gray-100 text-gray-700'
            }`}>
              <Clock className="w-4 h-4 mr-2" />
              <span className="font-mono font-medium">{formatTime(timeRemaining)}</span>
            </div>
          </div>
          
          {/* Progress Bar */}
          <div className="mt-4">
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                style={{ width: `${getProgressPercentage()}%` }}
              ></div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-xl shadow-lg p-8">
          {renderQuestion()}

          {/* Navigation */}
          <div className="flex items-center justify-between mt-8">
            <div className="flex items-center space-x-3">
              <button
                onClick={handlePreviousQuestion}
                disabled={currentQuestionIndex === 0}
                className="flex items-center px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Previous
              </button>
              
              <button
                onClick={handleNextQuestion}
                disabled={currentQuestionIndex === testData.questions.length - 1}
                className="flex items-center px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                Next
                <ArrowLeft className="w-4 h-4 ml-2 rotate-180" />
              </button>
            </div>

            <div className="flex items-center space-x-4">
              <div className="text-sm text-gray-600">
                Answered: {getAnsweredCount()}/{testData.questions.length}
              </div>
              
              {flaggedQuestions.size > 0 && (
                <div className="flex items-center text-sm text-yellow-600">
                  <Flag className="w-4 h-4 mr-1" />
                  {flaggedQuestions.size} flagged
                </div>
              )}
              
              <button
                onClick={handleSubmitTest}
                disabled={submitting || getAnsweredCount() === 0}
                className="flex items-center px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                {submitting ? (
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                ) : (
                  <Send className="w-5 h-5 mr-2" />
                )}
                Submit Test
              </button>
            </div>
          </div>
        </div>

        {/* Question Overview */}
        <div className="mt-6 bg-white rounded-xl shadow-lg p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Question Overview</h3>
          <div className="grid grid-cols-10 gap-2">
            {testData.questions.map((question, index) => {
              const isAnswered = answers[question.id];
              const isFlagged = flaggedQuestions.has(question.id);
              const isCurrent = index === currentQuestionIndex;
              
              return (
                <button
                  key={question.id}
                  onClick={() => setCurrentQuestionIndex(index)}
                  className={`p-2 rounded-lg text-sm font-medium transition-colors ${
                    isCurrent
                      ? 'bg-blue-600 text-white'
                      : isAnswered
                      ? 'bg-green-100 text-green-800 hover:bg-green-200'
                      : isFlagged
                      ? 'bg-yellow-100 text-yellow-800 hover:bg-yellow-200'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  {index + 1}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default GrammarTestPage;
