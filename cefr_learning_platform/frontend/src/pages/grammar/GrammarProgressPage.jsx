import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, 
  TrendingUp, 
  Target, 
  Clock, 
  Award,
  BarChart3,
  Calendar,
  BookOpen,
  CheckCircle,
  AlertCircle,
  Star,
  Flame,
  Trophy,
  Zap,
  Brain
} from 'lucide-react';
import { grammarService } from '../../api/services/grammarService';

const GrammarProgressPage = () => {
  const navigate = useNavigate();
  const [progressData, setProgressData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProgressData();
  }, []);

  const fetchProgressData = async () => {
    try {
      setLoading(true);
      const response = await grammarService.getProgress();
      setProgressData(response.data);
    } catch (error) {
      console.error('Error fetching progress data:', error);
    } finally {
      setLoading(false);
    }
  };

  const getLevelColor = (level) => {
    const colors = {
      'A1': 'bg-blue-500',
      'A2': 'bg-blue-600',
      'B1': 'bg-purple-500',
      'B2': 'bg-pink-500',
      'C1': 'bg-orange-500',
      'C2': 'bg-red-500',
    };
    return colors[level] || 'bg-gray-500';
  };

  const getProgressColor = (percentage) => {
    if (percentage >= 80) return 'bg-green-500';
    if (percentage >= 60) return 'bg-yellow-500';
    if (percentage >= 40) return 'bg-orange-500';
    return 'bg-red-500';
  };

  const formatTime = (minutes) => {
    if (minutes < 60) {
      return `${minutes}m`;
    }
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return `${hours}h ${mins}m`;
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading Progress...</p>
        </div>
      </div>
    );
  }

  if (!progressData) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="text-center">
          <BarChart3 className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-gray-900 mb-2">Progress data unavailable</h3>
          <button
            onClick={() => navigate('/grammar')}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            Back to Grammar
          </button>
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
            <div className="flex items-center">
              <button
                onClick={() => navigate('/grammar')}
                className="mr-4 p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <ArrowLeft className="w-5 h-5" />
              </button>
              <div>
                <h1 className="text-3xl font-bold text-gray-900">📊 Grammar Progress</h1>
                <p className="mt-2 text-gray-600">Track your learning journey</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Overall Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-blue-100 rounded-lg">
                <BookOpen className="w-6 h-6 text-blue-600" />
              </div>
              <span className="text-2xl font-bold text-gray-900">
                {progressData.completed_topics}
              </span>
            </div>
            <h3 className="text-gray-600 text-sm">Topics Completed</h3>
            <p className="text-xs text-gray-500 mt-1">
              of {progressData.total_topics} total
            </p>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-green-100 rounded-lg">
                <Target className="w-6 h-6 text-green-600" />
              </div>
              <span className="text-2xl font-bold text-gray-900">
                {Math.round(progressData.overall_percentage)}%
              </span>
            </div>
            <h3 className="text-gray-600 text-sm">Overall Progress</h3>
            <div className="mt-2">
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className={`h-2 rounded-full ${getProgressColor(progressData.overall_percentage)}`}
                  style={{ width: `${progressData.overall_percentage}%` }}
                ></div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-purple-100 rounded-lg">
                <Clock className="w-6 h-6 text-purple-600" />
              </div>
              <span className="text-2xl font-bold text-gray-900">
                {formatTime(progressData.stats?.total_time_spent_minutes || 0)}
              </span>
            </div>
            <h3 className="text-gray-600 text-sm">Time Spent</h3>
            <p className="text-xs text-gray-500 mt-1">Total study time</p>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-orange-100 rounded-lg">
                <Flame className="w-6 h-6 text-orange-600" />
              </div>
              <span className="text-2xl font-bold text-gray-900">
                {progressData.stats?.current_streak_days || 0}
              </span>
            </div>
            <h3 className="text-gray-600 text-sm">Day Streak</h3>
            <p className="text-xs text-gray-500 mt-1">Keep it up!</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Level Progress */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center">
                <BarChart3 className="w-6 h-6 mr-3 text-blue-600" />
                Progress by CEFR Level
              </h2>
              
              <div className="space-y-4">
                {Object.entries(progressData.by_level).map(([level, data]) => (
                  <div key={level} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center">
                        <div className={`w-3 h-3 rounded-full ${getLevelColor(level)} mr-3`}></div>
                        <span className="font-medium text-gray-900">{level}</span>
                      </div>
                      <div className="flex items-center text-sm text-gray-600">
                        <span>{data.completed}/{data.total}</span>
                        <span className="ml-2 font-medium">
                          ({Math.round(data.percentage)}%)
                        </span>
                      </div>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-3">
                      <div
                        className={`h-3 rounded-full ${getLevelColor(level)}`}
                        style={{ width: `${data.percentage}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Recent Activity */}
            <div className="bg-white rounded-xl shadow-lg p-6 mt-8">
              <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center">
                <Calendar className="w-6 h-6 mr-3 text-blue-600" />
                Recent Activity
              </h2>
              
              {progressData.recent_activity && progressData.recent_activity.length > 0 ? (
                <div className="space-y-4">
                  {progressData.recent_activity.map((activity, index) => (
                    <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                      <div className="flex items-center">
                        <div className={`p-2 rounded-lg mr-4 ${
                          activity.status === 'completed' 
                            ? 'bg-green-100' 
                            : activity.status === 'in_progress'
                            ? 'bg-blue-100'
                            : 'bg-gray-100'
                        }`}>
                          {activity.status === 'completed' ? (
                            <CheckCircle className="w-5 h-5 text-green-600" />
                          ) : activity.status === 'in_progress' ? (
                            <Brain className="w-5 h-5 text-blue-600" />
                          ) : (
                            <BookOpen className="w-5 h-5 text-gray-600" />
                          )}
                        </div>
                        <div>
                          <h4 className="font-medium text-gray-900">{activity.topic_title}</h4>
                          <p className="text-sm text-gray-600">
                            {activity.status === 'completed' ? 'Completed' : 
                             activity.status === 'in_progress' ? 'In Progress' : 'Not Started'}
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-sm font-medium text-gray-900">
                          {Math.round(activity.completion_percentage)}%
                        </div>
                        <div className="text-xs text-gray-500">
                          {new Date(activity.last_accessed).toLocaleDateString()}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8">
                  <Calendar className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                  <p className="text-gray-600">No recent activity</p>
                </div>
              )}
            </div>
          </div>

          {/* Side Panel */}
          <div className="space-y-8">
            {/* Strengths & Weaknesses */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center">
                <Trophy className="w-6 h-6 mr-3 text-yellow-600" />
                Strengths
              </h2>
              
              {progressData.strengths && progressData.strengths.length > 0 ? (
                <div className="space-y-3">
                  {progressData.strengths.map((strength, index) => (
                    <div key={index} className="flex items-center p-3 bg-green-50 rounded-lg">
                      <Star className="w-5 h-5 text-green-600 mr-3" />
                      <span className="text-green-800">{strength}</span>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-gray-600 text-sm">Complete more topics to see your strengths</p>
              )}
            </div>

            <div className="bg-white rounded-xl shadow-lg p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center">
                <AlertCircle className="w-6 h-6 mr-3 text-orange-600" />
                Areas to Improve
              </h2>
              
              {progressData.weaknesses && progressData.weaknesses.length > 0 ? (
                <div className="space-y-3">
                  {progressData.weaknesses.map((weakness, index) => (
                    <div key={index} className="flex items-center p-3 bg-orange-50 rounded-lg">
                      <Zap className="w-5 h-5 text-orange-600 mr-3" />
                      <span className="text-orange-800">{weakness}</span>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-gray-600 text-sm">Great job! No areas needing improvement</p>
              )}
            </div>

            {/* Recommendations */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center">
                <Brain className="w-6 h-6 mr-3 text-purple-600" />
                Recommendations
              </h2>
              
              {progressData.recommendations && progressData.recommendations.length > 0 ? (
                <div className="space-y-4">
                  {progressData.recommendations.map((rec, index) => (
                    <div key={index} className="p-4 bg-purple-50 rounded-lg">
                      <div className="flex items-start">
                        <div className="p-2 bg-purple-100 rounded-lg mr-3">
                          {rec.type === 'continue_learning' ? (
                            <Brain className="w-4 h-4 text-purple-600" />
                          ) : (
                            <BookOpen className="w-4 h-4 text-purple-600" />
                          )}
                        </div>
                        <div className="flex-1">
                          <h4 className="font-medium text-purple-900 mb-1">{rec.title}</h4>
                          <p className="text-sm text-purple-700 mb-2">{rec.description}</p>
                          <button
                            onClick={() => navigate(`/grammar/${rec.topic_id}`)}
                            className="text-sm text-purple-600 hover:text-purple-800 font-medium"
                          >
                            {rec.type === 'continue_learning' ? 'Continue' : 'Start'} →
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-gray-600 text-sm">No recommendations at the moment</p>
              )}
            </div>

            {/* Achievements */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center">
                <Award className="w-6 h-6 mr-3 text-indigo-600" />
                Achievements
              </h2>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center p-4 bg-indigo-50 rounded-lg">
                  <div className="text-2xl font-bold text-indigo-600">
                    {progressData.stats?.total_xp_earned || 0}
                  </div>
                  <div className="text-sm text-indigo-700">Total XP</div>
                </div>
                <div className="text-center p-4 bg-yellow-50 rounded-lg">
                  <div className="text-2xl font-bold text-yellow-600">
                    {progressData.stats?.total_coins_earned || 0}
                  </div>
                  <div className="text-sm text-yellow-700">Coins Earned</div>
                </div>
              </div>

              {progressData.stats?.badges_earned && progressData.stats.badges_earned.length > 0 && (
                <div className="mt-4">
                  <h4 className="text-sm font-medium text-gray-700 mb-2">Badges Earned</h4>
                  <div className="flex flex-wrap gap-2">
                    {progressData.stats.badges_earned.map((badge, index) => (
                      <span key={index} className="px-3 py-1 bg-gradient-to-r from-yellow-100 to-orange-100 text-yellow-800 text-xs font-medium rounded-full">
                        🏆 {badge}
                      </span>
                    ))}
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

export default GrammarProgressPage;
