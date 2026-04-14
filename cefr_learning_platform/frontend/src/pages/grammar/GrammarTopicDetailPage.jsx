import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, 
  BookOpen, 
  Clock, 
  Target, 
  Play, 
  CheckCircle,
  AlertCircle,
  Lightbulb,
  MessageCircle,
  Award,
  BarChart3,
  List,
  Eye,
  Video,
  Star
} from 'lucide-react';
import { grammarService } from '../../api/services/grammarService';

const GrammarTopicDetailPage = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const [topic, setTopic] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeSection, setActiveSection] = useState('explanation');
  const [userProgress, setUserProgress] = useState(null);

  const sections = [
    { id: 'explanation', label: 'Explanation', icon: BookOpen },
    { id: 'form', label: 'Form', icon: List },
    { id: 'examples', label: 'Examples', icon: Eye },
    { id: 'mistakes', label: 'Common Mistakes', icon: AlertCircle },
    { id: 'exercises', label: 'Exercises', icon: Target },
    { id: 'test', label: 'Test', icon: Award },
  ];

  useEffect(() => {
    fetchTopic();
  }, [slug]);

  const fetchTopic = async () => {
    try {
      setLoading(true);
      const response = await grammarService.getTopic(slug);
      setTopic(response.data);
      setUserProgress(response.data.user_progress);
    } catch (error) {
      console.error('Error fetching topic:', error);
      navigate('/grammar');
    } finally {
      setLoading(false);
    }
  };

  const handleStartLearning = async () => {
    try {
      await grammarService.startTopic(slug);
      // Refresh topic data to get updated progress
      fetchTopic();
    } catch (error) {
      console.error('Error starting topic:', error);
    }
  };

  const handleStartExercises = () => {
    navigate(`/grammar/${slug}/exercises`);
  };

  const handleStartTest = async () => {
    try {
      const response = await grammarService.startTest(slug);
      navigate(`/grammar/${slug}/test/${response.data.attempt_id}`);
    } catch (error) {
      console.error('Error starting test:', error);
    }
  };

  const handleOpenChat = async () => {
    try {
      const response = await grammarService.startChatSession({ topic_id: topic.id });
      navigate(`/grammar/chat/${response.data.session_id}`);
    } catch (error) {
      console.error('Error starting chat:', error);
    }
  };

  const getProgressColor = (percentage) => {
    if (percentage >= 80) return 'bg-green-500';
    if (percentage >= 60) return 'bg-yellow-500';
    if (percentage >= 40) return 'bg-orange-500';
    return 'bg-red-500';
  };

  const getLevelColor = (level) => {
    const colors = {
      'A1': 'bg-blue-100 text-blue-800',
      'A2': 'bg-blue-200 text-blue-900',
      'B1': 'bg-purple-100 text-purple-800',
      'B2': 'bg-pink-100 text-pink-800',
      'C1': 'bg-orange-100 text-orange-800',
      'C2': 'bg-red-100 text-red-800',
    };
    return colors[level] || 'bg-gray-100 text-gray-800';
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading Grammar Topic...</p>
        </div>
      </div>
    );
  }

  if (!topic) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="text-center">
          <BookOpen className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-gray-900 mb-2">Topic not found</h3>
          <button
            onClick={() => navigate('/grammar')}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            Back to Topics
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Breadcrumb */}
      <div className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center text-sm text-gray-600">
            <button
              onClick={() => navigate('/grammar')}
              className="hover:text-blue-600 flex items-center"
            >
              <ArrowLeft className="w-4 h-4 mr-1" />
              Grammar
            </button>
            <span className="mx-2">/</span>
            <span className="text-gray-900">{topic.title}</span>
          </div>
        </div>
      </div>

      {/* Header */}
      <div className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <div className="flex items-center mb-4">
                <span className="text-3xl mr-3">{topic.icon}</span>
                <div>
                  <h1 className="text-3xl font-bold text-gray-900">{topic.title}</h1>
                  <div className="flex items-center mt-2 space-x-4">
                    <span className={`inline-block px-3 py-1 text-sm font-medium rounded-full ${getLevelColor(topic.level)}`}>
                      {topic.level}
                    </span>
                    <div className="flex items-center text-gray-600">
                      <Clock className="w-4 h-4 mr-1" />
                      {topic.duration_minutes} minutes
                    </div>
                    <div className="flex items-center text-gray-600">
                      <Target className="w-4 h-4 mr-1" />
                      {topic.exercise_count} exercises
                    </div>
                  </div>
                </div>
              </div>

              {/* Progress Bar */}
              {userProgress && userProgress.status !== 'not_started' && (
                <div className="mb-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-gray-700">Your Progress</span>
                    <span className="text-sm font-medium text-gray-900">
                      {Math.round(userProgress.completion_percentage)}% Complete
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-3">
                    <div
                      className={`h-3 rounded-full ${getProgressColor(userProgress.completion_percentage)}`}
                      style={{ width: `${userProgress.completion_percentage}%` }}
                    ></div>
                  </div>
                </div>
              )}
            </div>

            {/* Action Buttons */}
            <div className="flex items-center space-x-3 ml-8">
              {userProgress?.status === 'not_started' ? (
                <button
                  onClick={handleStartLearning}
                  className="flex items-center px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  <Play className="w-5 h-5 mr-2" />
                  Start Learning
                </button>
              ) : (
                <>
                  <button
                    onClick={handleStartExercises}
                    className="flex items-center px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                  >
                    <Target className="w-4 h-4 mr-2" />
                    Exercises
                  </button>
                  <button
                    onClick={handleStartTest}
                    className="flex items-center px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
                  >
                    <Award className="w-4 h-4 mr-2" />
                    Test
                  </button>
                </>
              )}
              
              <button
                onClick={handleOpenChat}
                className="flex items-center px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
              >
                <MessageCircle className="w-4 h-4 mr-2" />
                AI Help
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex gap-8">
          {/* Sidebar */}
          <div className="w-80 flex-shrink-0">
            <div className="bg-white rounded-xl shadow-lg p-6 sticky top-8">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Table of Contents</h3>
              <nav className="space-y-2">
                {sections.map((section) => {
                  const Icon = section.icon;
                  const isActive = activeSection === section.id;
                  const isCompleted = userProgress && (
                    (section.id === 'explanation' && userProgress.exercises_completed > 0) ||
                    (section.id === 'exercises' && userProgress.exercises_completed >= topic.exercise_count) ||
                    (section.id === 'test' && userProgress.test_score)
                  );

                  return (
                    <button
                      key={section.id}
                      onClick={() => setActiveSection(section.id)}
                      className={`w-full flex items-center px-4 py-3 rounded-lg transition-colors ${
                        isActive
                          ? 'bg-blue-50 text-blue-700 border-l-4 border-blue-700'
                          : 'text-gray-700 hover:bg-gray-50'
                      }`}
                    >
                      <Icon className="w-5 h-5 mr-3" />
                      <span className="flex-1 text-left">{section.label}</span>
                      {isCompleted && (
                        <CheckCircle className="w-5 h-5 text-green-500" />
                      )}
                    </button>
                  );
                })}
              </nav>

              {/* Quick Stats */}
              {userProgress && (
                <div className="mt-6 pt-6 border-t border-gray-200">
                  <h4 className="text-sm font-semibold text-gray-900 mb-3">Your Stats</h4>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-600">Exercises</span>
                      <span className="font-medium">
                        {userProgress.exercises_correct}/{userProgress.exercises_completed}
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-600">Accuracy</span>
                      <span className="font-medium">
                        {Math.round(userProgress.accuracy_percentage)}%
                      </span>
                    </div>
                    {userProgress.test_score && (
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-600">Test Score</span>
                        <span className="font-medium">
                          {Math.round(userProgress.test_score)}%
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Video Link */}
              {topic.video_url && (
                <div className="mt-6 pt-6 border-t border-gray-200">
                  <a
                    href={topic.video_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center px-4 py-3 bg-red-50 text-red-700 rounded-lg hover:bg-red-100 transition-colors"
                  >
                    <Video className="w-5 h-5 mr-3" />
                    <span>Watch Video</span>
                  </a>
                </div>
              )}
            </div>
          </div>

          {/* Main Content */}
          <div className="flex-1">
            <div className="bg-white rounded-xl shadow-lg p-8">
              {/* Explanation Section */}
              {activeSection === 'explanation' && (
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                    <BookOpen className="w-6 h-6 mr-3 text-blue-600" />
                    Explanation
                  </h2>
                  <div 
                    className="prose prose-lg max-w-none"
                    dangerouslySetInnerHTML={{ __html: topic.explanation }}
                  />
                </div>
              )}

              {/* Form Section */}
              {activeSection === 'form' && (
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                    <List className="w-6 h-6 mr-3 text-blue-600" />
                    Form & Structure
                  </h2>
                  <div 
                    className="prose prose-lg max-w-none"
                    dangerouslySetInnerHTML={{ __html: topic.form_text }}
                  />
                </div>
              )}

              {/* Examples Section */}
              {activeSection === 'examples' && (
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                    <Eye className="w-6 h-6 mr-3 text-blue-600" />
                    Examples
                  </h2>
                  {topic.examples && topic.examples.length > 0 ? (
                    <div className="space-y-4">
                      {topic.examples.map((example, index) => (
                        <div key={index} className="bg-gray-50 rounded-lg p-4">
                          <p className="text-gray-900">{example}</p>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-gray-600">No examples available for this topic.</p>
                  )}
                </div>
              )}

              {/* Common Mistakes Section */}
              {activeSection === 'mistakes' && (
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                    <AlertCircle className="w-6 h-6 mr-3 text-red-600" />
                    Common Mistakes
                  </h2>
                  {topic.common_mistakes && topic.common_mistakes.length > 0 ? (
                    <div className="space-y-4">
                      {topic.common_mistakes.map((mistake, index) => (
                        <div key={index} className="border-l-4 border-red-500 bg-red-50 rounded-lg p-4">
                          <p className="text-gray-900">{mistake}</p>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-gray-600">No common mistakes listed for this topic.</p>
                  )}
                </div>
              )}

              {/* Exercises Section */}
              {activeSection === 'exercises' && (
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                    <Target className="w-6 h-6 mr-3 text-green-600" />
                    Practice Exercises
                  </h2>
                  <div className="text-center py-12">
                    <Target className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">
                      Ready to Practice?
                    </h3>
                    <p className="text-gray-600 mb-6">
                      Test your understanding with interactive exercises
                    </p>
                    <button
                      onClick={handleStartExercises}
                      className="inline-flex items-center px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                    >
                      <Play className="w-5 h-5 mr-2" />
                      Start Exercises
                    </button>
                  </div>
                </div>
              )}

              {/* Test Section */}
              {activeSection === 'test' && (
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                    <Award className="w-6 h-6 mr-3 text-purple-600" />
                    Final Test
                  </h2>
                  <div className="text-center py-12">
                    <Award className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">
                      Test Your Knowledge
                    </h3>
                    <p className="text-gray-600 mb-6">
                      Complete the final test to earn your certificate
                    </p>
                    <button
                      onClick={handleStartTest}
                      className="inline-flex items-center px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
                    >
                      <Award className="w-5 h-5 mr-2" />
                      Start Test
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GrammarTopicDetailPage;
