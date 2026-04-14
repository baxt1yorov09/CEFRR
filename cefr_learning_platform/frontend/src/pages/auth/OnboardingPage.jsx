import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  ArrowRight, 
  ArrowLeft, 
  CheckCircle, 
  Target, 
  BookOpen, 
  Clock, 
  Users, 
  Brain,
  Globe,
  Award,
  Play,
  Star,
  Heart,
  Zap,
  TrendingUp
} from 'lucide-react';

import Button from '../../components/ui/Button';
import { Card, CardHeader, CardTitle, CardContent } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { ProgressBar, CircularProgress } from '../../components/ui/Progress';

const OnboardingPage = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [totalSteps] = useState(5);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);

  const [onboardingData, setOnboardingData] = useState({
    // Step 1: Goals
    goals: [],
    motivation: '',
    timeframe: '',
    
    // Step 2: Self-Assessment
    currentLevel: '',
    targetLevel: '',
    skillScores: {
      grammar: 3,
      vocabulary: 3,
      reading: 3,
      writing: 3,
      listening: 3,
      speaking: 3
    },
    
    // Step 3: Time Commitment
    dailyMinutes: 30,
    preferredDays: [],
    preferredTime: 'morning',
    
    // Step 4: Interests
    interests: [],
    topics: [],
    
    // Step 5: Learning Style
    learningStyle: '',
    preferences: {
      visual: false,
      auditory: false,
      kinesthetic: false,
      reading: false
    }
  });

  const goals = [
    { id: 'travel', name: 'Travel', icon: Globe, description: 'Learn for travel and tourism' },
    { id: 'work', name: 'Career', icon: Target, description: 'Improve professional opportunities' },
    { id: 'education', name: 'Education', icon: BookOpen, description: 'Study abroad or academic purposes' },
    { id: 'social', name: 'Social', icon: Users, description: 'Connect with people globally' },
    { id: 'personal', name: 'Personal Growth', icon: Brain, description: 'Self-development and hobbies' }
  ];

  const levels = [
    { id: 'a1', name: 'A1 - Beginner', description: 'Just starting, basic phrases' },
    { id: 'a2', name: 'A2 - Elementary', description: 'Simple conversations' },
    { id: 'b1', name: 'B1 - Intermediate', description: 'Most everyday situations' },
    { id: 'b2', name: 'B2 - Upper Intermediate', description: 'Complex topics and discussions' },
    { id: 'c1', name: 'C1 - Advanced', description: 'Professional and academic English' },
    { id: 'c2', name: 'C2 - Proficient', description: 'Near-native fluency' }
  ];

  const timeframes = [
    { id: '1month', name: '1 Month', ambitious: true },
    { id: '3months', name: '3 Months', ambitious: false },
    { id: '6months', name: '6 Months', ambitious: false },
    { id: '1year', name: '1 Year', ambitious: false },
    { id: 'flexible', name: 'Flexible', ambitious: false }
  ];

  const interests = [
    { id: 'business', name: 'Business English', icon: Target },
    { id: 'academic', name: 'Academic English', icon: BookOpen },
    { id: 'casual', name: 'Casual Conversation', icon: Users },
    { id: 'culture', name: 'Culture & Arts', icon: Heart },
    { id: 'tech', name: 'Technology', icon: Zap },
    { id: 'sports', name: 'Sports & Fitness', icon: Award }
  ];

  const topics = [
    'Movies & TV Shows', 'Music', 'News & Current Events', 'Science', 'History',
    'Food & Cooking', 'Travel', 'Fashion', 'Gaming', 'Literature'
  ];

  const learningStyles = [
    { id: 'visual', name: 'Visual', description: 'Learn through images and videos' },
    { id: 'auditory', name: 'Auditory', description: 'Learn through listening and speaking' },
    { id: 'kinesthetic', name: 'Kinesthetic', description: 'Learn through practice and movement' },
    { id: 'reading', name: 'Reading/Writing', description: 'Learn through text and writing' }
  ];

  const handleGoalToggle = (goalId) => {
    setOnboardingData(prev => ({
      ...prev,
      goals: prev.goals.includes(goalId)
        ? prev.goals.filter(g => g !== goalId)
        : [...prev.goals, goalId]
    }));
  };

  const handleInterestToggle = (interestId) => {
    setOnboardingData(prev => ({
      ...prev,
      interests: prev.interests.includes(interestId)
        ? prev.interests.filter(i => i !== interestId)
        : [...prev.interests, interestId]
    }));
  };

  const handleTopicToggle = (topic) => {
    setOnboardingData(prev => ({
      ...prev,
      topics: prev.topics.includes(topic)
        ? prev.topics.filter(t => t !== topic)
        : [...prev.topics, topic]
    }));
  };

  const handleSkillChange = (skill, value) => {
    setOnboardingData(prev => ({
      ...prev,
      skillScores: {
        ...prev.skillScores,
        [skill]: value
      }
    }));
  };

  const handleNext = () => {
    if (currentStep < totalSteps) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrevious = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setIsCompleted(true);
  };

  const calculateProgress = () => {
    return (currentStep / totalSteps) * 100;
  };

  if (isCompleted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-md text-center"
        >
          <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-10 h-10 text-primary-500" />
          </div>
          
          <h1 className="text-3xl font-bold text-white mb-4">
            Welcome to English Master!
          </h1>
          
          <p className="text-primary-100 mb-8">
            Your personalized learning journey is ready. Let's start with a placement test to determine your current level.
          </p>
          
          <div className="space-y-4">
            <Button
              size="lg"
              className="bg-white text-primary-600 hover:bg-gray-100 w-full"
              onClick={() => window.location.href = '/placement-test'}
            >
              Take Placement Test
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
            
            <Button
              variant="outline"
              size="lg"
              className="border-white text-white hover:bg-white hover:text-primary-600 w-full"
              onClick={() => window.location.href = '/dashboard'}
            >
              Skip Test
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 to-primary-100 dark:from-gray-900 dark:to-gray-800">
      {/* Progress Bar */}
      <div className="w-full bg-gray-200 dark:bg-gray-700">
        <div 
          className="h-2 bg-primary-500 transition-all duration-500"
          style={{ width: `${calculateProgress()}%` }}
        />
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-2">
            Let's Get You Started
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Step {currentStep} of {totalSteps}
          </p>
        </motion.div>

        {/* Step Content */}
        <motion.div
          key={currentStep}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3 }}
          className="max-w-2xl mx-auto"
        >
          {/* Step 1: Goals */}
          {currentStep === 1 && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Target className="w-5 h-5" />
                  What are your goals?
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {goals.map((goal) => {
                    const Icon = goal.icon;
                    return (
                      <button
                        key={goal.id}
                        onClick={() => handleGoalToggle(goal.id)}
                        className={`p-4 border-2 rounded-lg text-left transition-all ${
                          onboardingData.goals.includes(goal.id)
                            ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20'
                            : 'border-gray-200 dark:border-gray-700 hover:border-gray-300'
                        }`}
                      >
                        <div className="flex items-start gap-3">
                          <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                            onboardingData.goals.includes(goal.id)
                              ? 'bg-primary-500 text-white'
                              : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400'
                          }`}>
                            <Icon className="w-5 h-5" />
                          </div>
                          <div>
                            <h3 className="font-semibold text-gray-900 dark:text-gray-100">
                              {goal.name}
                            </h3>
                            <p className="text-sm text-gray-600 dark:text-gray-400">
                              {goal.description}
                            </p>
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    What motivates you most?
                  </label>
                  <textarea
                    value={onboardingData.motivation}
                    onChange={(e) => setOnboardingData(prev => ({ ...prev, motivation: e.target.value }))}
                    className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800"
                    rows={3}
                    placeholder="Tell us what drives you to learn English..."
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    When do you want to reach your goals?
                  </label>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                    {timeframes.map((timeframe) => (
                      <button
                        key={timeframe.id}
                        onClick={() => setOnboardingData(prev => ({ ...prev, timeframe: timeframe.id }))}
                        className={`p-3 border rounded-lg transition-all ${
                          onboardingData.timeframe === timeframe.id
                            ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20'
                            : 'border-gray-200 dark:border-gray-700 hover:border-gray-300'
                        }`}
                      >
                        <div className="text-sm font-medium text-gray-900 dark:text-gray-100">
                          {timeframe.name}
                        </div>
                        {timeframe.ambitious && (
                          <Badge variant="warning" size="xs" className="mt-1">
                            Ambitious
                          </Badge>
                        )}
                      </button>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Step 2: Self-Assessment */}
          {currentStep === 2 && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Brain className="w-5 h-5" />
                  Assess your current level
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    What's your current English level?
                  </label>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {levels.map((level) => (
                      <button
                        key={level.id}
                        onClick={() => setOnboardingData(prev => ({ ...prev, currentLevel: level.id }))}
                        className={`p-3 border rounded-lg text-left transition-all ${
                          onboardingData.currentLevel === level.id
                            ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20'
                            : 'border-gray-200 dark:border-gray-700 hover:border-gray-300'
                        }`}
                      >
                        <div className="font-medium text-gray-900 dark:text-gray-100">
                          {level.name}
                        </div>
                        <div className="text-sm text-gray-600 dark:text-gray-400">
                          {level.description}
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    What's your target level?
                  </label>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {levels.map((level) => (
                      <button
                        key={level.id}
                        onClick={() => setOnboardingData(prev => ({ ...prev, targetLevel: level.id }))}
                        className={`p-3 border rounded-lg text-left transition-all ${
                          onboardingData.targetLevel === level.id
                            ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20'
                            : 'border-gray-200 dark:border-gray-700 hover:border-gray-300'
                        }`}
                      >
                        <div className="font-medium text-gray-900 dark:text-gray-100">
                          {level.name}
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-4">
                    Rate your current skills (1-10)
                  </label>
                  <div className="space-y-4">
                    {Object.entries(onboardingData.skillScores).map(([skill, value]) => (
                      <div key={skill}>
                        <div className="flex justify-between items-center mb-2">
                          <span className="text-sm font-medium capitalize text-gray-700 dark:text-gray-300">
                            {skill}
                          </span>
                          <span className="text-sm text-gray-600 dark:text-gray-400">
                            {value}/10
                          </span>
                        </div>
                        <input
                          type="range"
                          min="1"
                          max="10"
                          value={value}
                          onChange={(e) => handleSkillChange(skill, parseInt(e.target.value))}
                          className="w-full"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Step 3: Time Commitment */}
          {currentStep === 3 && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Clock className="w-5 h-5" />
                  How much time can you commit?
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Daily study time (minutes)
                  </label>
                  <div className="flex items-center gap-4">
                    <input
                      type="range"
                      min="10"
                      max="120"
                      step="10"
                      value={onboardingData.dailyMinutes}
                      onChange={(e) => setOnboardingData(prev => ({ ...prev, dailyMinutes: parseInt(e.target.value) }))}
                      className="flex-1"
                    />
                    <div className="w-16 text-center">
                      <span className="text-2xl font-bold text-primary-600">
                        {onboardingData.dailyMinutes}
                      </span>
                      <span className="text-sm text-gray-600 dark:text-gray-400 block">min</span>
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Preferred study days
                  </label>
                  <div className="grid grid-cols-3 md:grid-cols-7 gap-2">
                    {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day, index) => (
                      <button
                        key={day}
                        onClick={() => {
                          const dayIndex = index + 1;
                          setOnboardingData(prev => ({
                            ...prev,
                            preferredDays: prev.preferredDays.includes(dayIndex)
                              ? prev.preferredDays.filter(d => d !== dayIndex)
                              : [...prev.preferredDays, dayIndex]
                          }));
                        }}
                        className={`p-2 border rounded-lg text-sm transition-all ${
                          onboardingData.preferredDays.includes(index + 1)
                            ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20'
                            : 'border-gray-200 dark:border-gray-700 hover:border-gray-300'
                        }`}
                      >
                        {day}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Preferred study time
                  </label>
                  <div className="grid grid-cols-3 gap-3">
                    {[
                      { id: 'morning', name: 'Morning (6AM-12PM)' },
                      { id: 'afternoon', name: 'Afternoon (12PM-6PM)' },
                      { id: 'evening', name: 'Evening (6PM-12AM)' }
                    ].map((time) => (
                      <button
                        key={time.id}
                        onClick={() => setOnboardingData(prev => ({ ...prev, preferredTime: time.id }))}
                        className={`p-3 border rounded-lg transition-all ${
                          onboardingData.preferredTime === time.id
                            ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20'
                            : 'border-gray-200 dark:border-gray-700 hover:border-gray-300'
                        }`}
                      >
                        <div className="text-sm font-medium text-gray-900 dark:text-gray-100">
                          {time.name}
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Step 4: Interests */}
          {currentStep === 4 && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Heart className="w-5 h-5" />
                  What interests you most?
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-4">
                    Select your interests
                  </label>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {interests.map((interest) => {
                      const Icon = interest.icon;
                      return (
                        <button
                          key={interest.id}
                          onClick={() => handleInterestToggle(interest.id)}
                          className={`p-4 border-2 rounded-lg text-left transition-all ${
                            onboardingData.interests.includes(interest.id)
                              ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20'
                              : 'border-gray-200 dark:border-gray-700 hover:border-gray-300'
                          }`}
                        >
                          <div className="flex items-center gap-3">
                            <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                              onboardingData.interests.includes(interest.id)
                                ? 'bg-primary-500 text-white'
                                : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400'
                            }`}>
                              <Icon className="w-5 h-5" />
                            </div>
                            <span className="font-medium text-gray-900 dark:text-gray-100">
                              {interest.name}
                            </span>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-4">
                    Select topics you'd like to learn about
                  </label>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                    {topics.map((topic) => (
                      <button
                        key={topic}
                        onClick={() => handleTopicToggle(topic)}
                        className={`p-3 border rounded-lg text-sm transition-all ${
                          onboardingData.topics.includes(topic)
                            ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20'
                            : 'border-gray-200 dark:border-gray-700 hover:border-gray-300'
                        }`}
                      >
                        {topic}
                      </button>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Step 5: Learning Style */}
          {currentStep === 5 && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Brain className="w-5 h-5" />
                  How do you learn best?
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-4">
                    Choose your primary learning style
                  </label>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {learningStyles.map((style) => (
                      <button
                        key={style.id}
                        onClick={() => setOnboardingData(prev => ({ ...prev, learningStyle: style.id }))}
                        className={`p-4 border-2 rounded-lg text-left transition-all ${
                          onboardingData.learningStyle === style.id
                            ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20'
                            : 'border-gray-200 dark:border-gray-700 hover:border-gray-300'
                        }`}
                      >
                        <div className="font-medium text-gray-900 dark:text-gray-100 mb-1">
                          {style.name}
                        </div>
                        <div className="text-sm text-gray-600 dark:text-gray-400">
                          {style.description}
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-4">
                    Additional preferences (select all that apply)
                  </label>
                  <div className="space-y-3">
                    {Object.entries(onboardingData.preferences).map(([key, value]) => (
                      <label key={key} className="flex items-center gap-3 p-3 border rounded-lg cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-800">
                        <input
                          type="checkbox"
                          checked={value}
                          onChange={(e) => setOnboardingData(prev => ({
                            ...prev,
                            preferences: {
                              ...prev.preferences,
                              [key]: e.target.checked
                            }
                          }))}
                          className="rounded border-gray-300"
                        />
                        <div>
                          <div className="font-medium text-gray-900 dark:text-gray-100 capitalize">
                            {key}
                          </div>
                          <div className="text-sm text-gray-600 dark:text-gray-400">
                            {key === 'visual' && 'Learn through images and videos'}
                            {key === 'auditory' && 'Learn through listening and speaking'}
                            {key === 'kinesthetic' && 'Learn through practice and movement'}
                            {key === 'reading' && 'Learn through text and writing'}
                          </div>
                        </div>
                      </label>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Navigation */}
          <div className="flex justify-between items-center mt-8">
            <Button
              variant="outline"
              onClick={handlePrevious}
              disabled={currentStep === 1}
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Previous
            </Button>

            <Button
              onClick={currentStep === totalSteps ? handleSubmit : handleNext}
              disabled={isSubmitting}
            >
              {currentStep === totalSteps ? (
                isSubmitting ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                    Completing...
                  </>
                ) : (
                  'Complete Setup'
                )
              ) : (
                <>
                  Next
                  <ArrowRight className="w-4 h-4 ml-2" />
                </>
              )}
            </Button>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default OnboardingPage;
