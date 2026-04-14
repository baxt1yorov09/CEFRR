import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, 
  CheckCircle, 
  XCircle, 
  Lightbulb, 
  Target,
  Clock,
  Award,
  RotateCcw,
  SkipForward,
  Send,
  Volume2
} from 'lucide-react';
import { grammarService } from '../../api/services/grammarService';

const GrammarExercisesPage = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const [exercises, setExercises] = useState([]);
  const [currentExerciseIndex, setCurrentExerciseIndex] = useState(0);
  const [userAnswer, setUserAnswer] = useState('');
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState(null);
  const [showHint, setShowHint] = useState(false);
  const [startTime, setStartTime] = useState(null);
  const [progress, setProgress] = useState({
    completed: 0,
    correct: 0,
    total: 0
  });

  useEffect(() => {
    fetchExercises();
  }, [slug]);

  useEffect(() => {
    if (exercises.length > 0 && !startTime) {
      setStartTime(Date.now());
    }
  }, [exercises, startTime]);

  const fetchExercises = async () => {
    try {
      setLoading(true);
      const response = await grammarService.getTopicExercises(slug);
      setExercises(response.data);
      setProgress(prev => ({ ...prev, total: response.data.length }));
    } catch (error) {
      console.error('Error fetching exercises:', error);
      navigate(`/grammar/${slug}`);
    } finally {
      setLoading(false);
    }
  };

  const currentExercise = exercises[currentExerciseIndex];

  const handleSubmitAnswer = async () => {
    if (!userAnswer.trim()) return;

    setSubmitting(true);
    const timeSpent = startTime ? Math.floor((Date.now() - startTime) / 1000) : 0;

    try {
      const response = await grammarService.submitExercise(currentExercise.id, {
        answer: userAnswer.trim(),
        time_spent_seconds: timeSpent
      });

      const feedbackData = {
        correct: response.data.correct,
        explanation: response.data.explanation,
        correct_answer: response.data.correct_answer,
        xp_earned: response.data.xp_earned,
        coins_earned: response.data.coins_earned,
        user_answer: userAnswer.trim()
      };

      setFeedback(feedbackData);
      setProgress(prev => ({
        ...prev,
        completed: prev.completed + 1,
        correct: response.data.correct ? prev.correct + 1 : prev.correct
      }));

      // Update progress in response data
      if (response.data.progress) {
        setProgress(prev => ({
          ...prev,
          ...response.data.progress
        }));
      }

    } catch (error) {
      console.error('Error submitting answer:', error);
      setFeedback({
        correct: false,
        explanation: 'Error submitting answer. Please try again.',
        correct_answer: currentExercise.correct_answer,
        xp_earned: 0,
        coins_earned: 0,
        user_answer: userAnswer.trim()
      });
    } finally {
      setSubmitting(false);
    }
  };

  const handleNextExercise = () => {
    if (currentExerciseIndex < exercises.length - 1) {
      setCurrentExerciseIndex(prev => prev + 1);
      setUserAnswer('');
      setFeedback(null);
      setShowHint(false);
      setStartTime(Date.now());
    } else {
      // All exercises completed
      navigate(`/grammar/${slug}`, { 
        state: { 
          exercisesCompleted: true,
          progress 
        } 
      });
    }
  };

  const handleSkipExercise = () => {
    handleNextExercise();
  };

  const handleRetry = () => {
    setUserAnswer('');
    setFeedback(null);
    setShowHint(false);
    setStartTime(Date.now());
  };

  const renderExerciseContent = () => {
    if (!currentExercise) return null;

    switch (currentExercise.exercise_type) {
      case 'fill_blank':
        return (
          <div className="space-y-6">
            <div className="text-lg text-gray-900">
              <span dangerouslySetInnerHTML={{ __html: currentExercise.question_text }} />
            </div>
            <input
              type="text"
              value={userAnswer}
              onChange={(e) => setUserAnswer(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && !feedback && handleSubmitAnswer()}
              placeholder="Type your answer here..."
              className="w-full px-4 py-3 text-lg border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              disabled={!!feedback}
            />
          </div>
        );

      case 'multiple_choice':
        return (
          <div className="space-y-6">
            <div className="text-lg text-gray-900">
              {currentExercise.question_text}
            </div>
            <div className="space-y-3">
              {currentExercise.options.map((option, index) => (
                <label
                  key={index}
                  className={`flex items-center p-4 border-2 rounded-lg cursor-pointer transition-colors ${
                    userAnswer === option
                      ? 'border-blue-500 bg-blue-50'
                      : 'border-gray-300 hover:border-gray-400'
                  } ${feedback ? 'cursor-not-allowed' : ''}`}
                >
                  <input
                    type="radio"
                    name="answer"
                    value={option}
                    checked={userAnswer === option}
                    onChange={(e) => setUserAnswer(e.target.value)}
                    disabled={!!feedback}
                    className="mr-3"
                  />
                  <span className="text-lg">{option}</span>
                </label>
              ))}
            </div>
          </div>
        );

      case 'correct_mistake':
        return (
          <div className="space-y-6">
            <div className="text-lg text-gray-900">
              Find and correct the error:
            </div>
            <div className="bg-red-50 border-2 border-red-200 rounded-lg p-4">
              <div className="text-lg font-mono">
                {currentExercise.question_text}
              </div>
            </div>
            <input
              type="text"
              value={userAnswer}
              onChange={(e) => setUserAnswer(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && !feedback && handleSubmitAnswer()}
              placeholder="Type the corrected sentence..."
              className="w-full px-4 py-3 text-lg border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              disabled={!!feedback}
            />
          </div>
        );

      case 'sentence_building':
        return (
          <div className="space-y-6">
            <div className="text-lg text-gray-900">
              Arrange the words in correct order:
            </div>
            <div className="bg-gray-50 border-2 border-gray-200 rounded-lg p-4 min-h-[80px]">
              <div className="text-lg font-mono">
                {userAnswer || 'Drag and drop words here...'}
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              {currentExercise.options?.map((word, index) => (
                <button
                  key={index}
                  onClick={() => setUserAnswer(prev => prev ? `${prev} ${word}` : word)}
                  disabled={!!feedback}
                  className="px-4 py-2 bg-blue-100 text-blue-800 rounded-lg hover:bg-blue-200 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {word}
                </button>
              ))}
            </div>
          </div>
        );

      case 'matching':
        return (
          <div className="space-y-6">
            <div className="text-lg text-gray-900">
              Match the items:
            </div>
            <div className="grid grid-cols-2 gap-8">
              <div className="space-y-3">
                <h4 className="font-semibold text-gray-700">Column A</h4>
                {currentExercise.options?.slice(0, currentExercise.options.length / 2).map((item, index) => (
                  <div key={index} className="p-3 bg-gray-50 rounded-lg">
                    {item}
                  </div>
                ))}
              </div>
              <div className="space-y-3">
                <h4 className="font-semibold text-gray-700">Column B</h4>
                {currentExercise.options?.slice(currentExercise.options.length / 2).map((item, index) => (
                  <div key={index} className="p-3 bg-gray-50 rounded-lg">
                    {item}
                  </div>
                ))}
              </div>
            </div>
            <textarea
              value={userAnswer}
              onChange={(e) => setUserAnswer(e.target.value)}
              placeholder="Type your matches here (e.g., 1-A, 2-B, 3-C)..."
              className="w-full px-4 py-3 text-lg border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              rows={3}
              disabled={!!feedback}
            />
          </div>
        );

      case 'translation':
        return (
          <div className="space-y-6">
            <div className="text-lg text-gray-900">
              Translate to English:
            </div>
            <div className="bg-blue-50 border-2 border-blue-200 rounded-lg p-4">
              <div className="text-lg">
                {currentExercise.question_text}
              </div>
            </div>
            <textarea
              value={userAnswer}
              onChange={(e) => setUserAnswer(e.target.value)}
              placeholder="Type your translation here..."
              className="w-full px-4 py-3 text-lg border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              rows={3}
              disabled={!!feedback}
            />
          </div>
        );

      default:
        return (
          <div className="space-y-6">
            <div className="text-lg text-gray-900">
              {currentExercise.question_text}
            </div>
            <textarea
              value={userAnswer}
              onChange={(e) => setUserAnswer(e.target.value)}
              placeholder="Type your answer here..."
              className="w-full px-4 py-3 text-lg border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              rows={3}
              disabled={!!feedback}
            />
          </div>
        );
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading Exercises...</p>
        </div>
      </div>
    );
  }

  if (exercises.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="text-center">
          <Target className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-gray-900 mb-2">No exercises available</h3>
          <button
            onClick={() => navigate(`/grammar/${slug}`)}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            Back to Topic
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
                <h1 className="text-xl font-semibold text-gray-900">Grammar Exercises</h1>
                <p className="text-sm text-gray-600">
                  Exercise {currentExerciseIndex + 1} of {exercises.length}
                </p>
              </div>
            </div>
            
            {/* Progress */}
            <div className="flex items-center space-x-4">
              <div className="text-sm text-gray-600">
                <span className="font-medium">{progress.correct}</span> / {progress.completed} correct
              </div>
              <div className="text-sm text-gray-600">
                {Math.round((progress.completed / progress.total) * 100)}% complete
              </div>
            </div>
          </div>
          
          {/* Progress Bar */}
          <div className="mt-4">
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                style={{ width: `${(progress.completed / progress.total) * 100}%` }}
              ></div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-xl shadow-lg p-8">
          {/* Exercise Type Badge */}
          <div className="flex items-center justify-between mb-6">
            <span className="inline-block px-3 py-1 bg-blue-100 text-blue-800 text-sm font-medium rounded-full">
              {currentExercise.exercise_type.replace('_', ' ').toUpperCase()}
            </span>
            <div className="flex items-center text-sm text-gray-600">
              <Target className="w-4 h-4 mr-1" />
              {currentExercise.points} points
            </div>
          </div>

          {/* Exercise Content */}
          <div className="mb-8">
            {renderExerciseContent()}
          </div>

          {/* Hint */}
          {currentExercise.hint && !feedback && (
            <div className="mb-6">
              <button
                onClick={() => setShowHint(!showHint)}
                className="flex items-center text-blue-600 hover:text-blue-700 transition-colors"
              >
                <Lightbulb className="w-4 h-4 mr-2" />
                {showHint ? 'Hide Hint' : 'Show Hint'}
              </button>
              {showHint && (
                <div className="mt-3 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                  <p className="text-yellow-800">{currentExercise.hint}</p>
                </div>
              )}
            </div>
          )}

          {/* Feedback */}
          {feedback && (
            <div className={`mb-6 p-4 rounded-lg border-2 ${
              feedback.correct
                ? 'bg-green-50 border-green-200'
                : 'bg-red-50 border-red-200'
            }`}>
              <div className="flex items-start">
                {feedback.correct ? (
                  <CheckCircle className="w-6 h-6 text-green-600 mr-3 flex-shrink-0 mt-0.5" />
                ) : (
                  <XCircle className="w-6 h-6 text-red-600 mr-3 flex-shrink-0 mt-0.5" />
                )}
                <div className="flex-1">
                  <h3 className={`font-semibold mb-2 ${
                    feedback.correct ? 'text-green-800' : 'text-red-800'
                  }`}>
                    {feedback.correct ? 'Correct!' : 'Incorrect'}
                  </h3>
                  <p className={`mb-2 ${
                    feedback.correct ? 'text-green-700' : 'text-red-700'
                  }`}>
                    {feedback.explanation}
                  </p>
                  {!feedback.correct && (
                    <p className="text-sm text-gray-600">
                      <strong>Correct answer:</strong> {feedback.correct_answer}
                    </p>
                  )}
                  {(feedback.xp_earned > 0 || feedback.coins_earned > 0) && (
                    <div className="flex items-center space-x-4 mt-3">
                      {feedback.xp_earned > 0 && (
                        <div className="flex items-center text-sm text-purple-600">
                          <Award className="w-4 h-4 mr-1" />
                          +{feedback.xp_earned} XP
                        </div>
                      )}
                      {feedback.coins_earned > 0 && (
                        <div className="flex items-center text-sm text-yellow-600">
                          <span className="w-4 h-4 mr-1">🪙</span>
                          +{feedback.coins_earned} Coins
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              {!feedback ? (
                <>
                  <button
                    onClick={handleSubmitAnswer}
                    disabled={!userAnswer.trim() || submitting}
                    className="flex items-center px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                  >
                    {submitting ? (
                      <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                    ) : (
                      <Send className="w-5 h-5 mr-2" />
                    )}
                    Submit Answer
                  </button>
                  
                  <button
                    onClick={handleSkipExercise}
                    className="flex items-center px-4 py-3 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors"
                  >
                    <SkipForward className="w-5 h-5 mr-2" />
                    Skip
                  </button>
                </>
              ) : (
                <>
                  {!feedback.correct && (
                    <button
                      onClick={handleRetry}
                      className="flex items-center px-4 py-3 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors"
                    >
                      <RotateCcw className="w-5 h-5 mr-2" />
                      Try Again
                    </button>
                  )}
                  
                  <button
                    onClick={handleNextExercise}
                    className="flex items-center px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                  >
                    {currentExerciseIndex < exercises.length - 1 ? (
                      <>
                        Next Exercise
                        <ArrowLeft className="w-5 h-5 ml-2 rotate-180" />
                      </>
                    ) : (
                      <>
                        Complete
                        <CheckCircle className="w-5 h-5 ml-2" />
                      </>
                    )}
                  </button>
                </>
              )}
            </div>

            {/* Exercise Counter */}
            <div className="text-sm text-gray-600">
              {currentExerciseIndex + 1} / {exercises.length}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GrammarExercisesPage;
