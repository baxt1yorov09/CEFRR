import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Settings, User, Bell, Shield, Globe, Moon, Sun, Volume2, Eye, Download, Trash2, Save, CheckCircle, AlertCircle } from 'lucide-react'
import { toast } from 'react-hot-toast'

const SettingsPage = () => {
  const [settings, setSettings] = useState({
    // General Settings
    language: 'english',
    timezone: 'America/New_York',
    dateFormat: 'MM/DD/YYYY',
    timeFormat: '12h',
    theme: 'light',
    fontSize: 'medium',
    
    // Learning Preferences
    dailyGoal: 30,
    reminderTime: '09:00',
    reminderDays: ['monday', 'tuesday', 'wednesday', 'thursday', 'friday'],
    autoPlayAudio: false,
    showTranslations: true,
    difficultyLevel: 'adaptive',
    
    // Privacy Settings
    showProfile: true,
    showProgress: true,
    showActivity: true,
    allowDataCollection: true,
    shareProgressWithTeachers: true,
    
    // Notifications
    emailNotifications: {
      dailyProgress: true,
      weeklyReport: true,
      achievements: true,
      reminders: true,
      marketing: false
    },
    pushNotifications: {
      dailyProgress: true,
      weeklyReport: true,
      achievements: true,
      reminders: true,
      marketing: false
    },
    
    // Audio Settings
    volume: 80,
    speechRate: 1.0,
    voiceType: 'female',
    backgroundMusicVolume: 30,
    
    // Display Settings
    showSubtitles: true,
    subtitleLanguage: 'english',
    showProgressBars: true,
    showTimer: true,
    showKeyboardShortcuts: true
  })
  
  const [isLoading, setIsLoading] = useState(true)
  const [isSaving, setIsSaving] = useState(false)
  const [activeTab, setActiveTab] = useState('general')

  useEffect(() => {
    fetchSettings()
  }, [])

  const fetchSettings = async () => {
    setIsLoading(true)
    try {
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      // In a real app, this would fetch from API
      const mockSettings = {
        language: 'english',
        timezone: 'America/New_York',
        dateFormat: 'MM/DD/YYYY',
        timeFormat: '12h',
        theme: 'light',
        fontSize: 'medium',
        dailyGoal: 30,
        reminderTime: '09:00',
        reminderDays: ['monday', 'tuesday', 'wednesday', 'thursday', 'friday'],
        autoPlayAudio: false,
        showTranslations: true,
        difficultyLevel: 'adaptive',
        showProfile: true,
        showProgress: true,
        showActivity: true,
        allowDataCollection: true,
        shareProgressWithTeachers: true,
        emailNotifications: {
          dailyProgress: true,
          weeklyReport: true,
          achievements: true,
          reminders: true,
          marketing: false
        },
        pushNotifications: {
          dailyProgress: true,
          weeklyReport: true,
          achievements: true,
          reminders: true,
          marketing: false
        },
        volume: 80,
        speechRate: 1.0,
        voiceType: 'female',
        backgroundMusicVolume: 30,
        showSubtitles: true,
        subtitleLanguage: 'english',
        showProgressBars: true,
        showTimer: true,
        showKeyboardShortcuts: true
      }
      
      setSettings(mockSettings)
    } catch (error) {
      toast.error('Failed to load settings')
    } finally {
      setIsLoading(false)
    }
  }

  const handleSettingChange = (category, setting, value) => {
    setSettings(prev => ({
      ...prev,
      [category]: typeof prev[category] === 'object' 
        ? { ...prev[category], [setting]: value }
        : value
    }))
  }

  const handleSaveSettings = async () => {
    setIsSaving(true)
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000))
      
      toast.success('Settings saved successfully!')
    } catch (error) {
      toast.error('Failed to save settings')
    } finally {
      setIsSaving(false)
    }
  }

  const handleResetSettings = async () => {
    if (!confirm('Are you sure you want to reset all settings to default?')) return
    
    try {
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      // Reset to default values
      const defaultSettings = {
        language: 'english',
        timezone: 'America/New_York',
        dateFormat: 'MM/DD/YYYY',
        timeFormat: '12h',
        theme: 'light',
        fontSize: 'medium',
        dailyGoal: 30,
        reminderTime: '09:00',
        reminderDays: ['monday', 'tuesday', 'wednesday', 'thursday', 'friday'],
        autoPlayAudio: false,
        showTranslations: true,
        difficultyLevel: 'adaptive',
        showProfile: true,
        showProgress: true,
        showActivity: true,
        allowDataCollection: true,
        shareProgressWithTeachers: true,
        emailNotifications: {
          dailyProgress: true,
          weeklyReport: true,
          achievements: true,
          reminders: true,
          marketing: false
        },
        pushNotifications: {
          dailyProgress: true,
          weeklyReport: true,
          achievements: true,
          reminders: true,
          marketing: false
        },
        volume: 80,
        speechRate: 1.0,
        voiceType: 'female',
        backgroundMusicVolume: 30,
        showSubtitles: true,
        subtitleLanguage: 'english',
        showProgressBars: true,
        showTimer: true,
        showKeyboardShortcuts: true
      }
      
      setSettings(defaultSettings)
      toast.success('Settings reset to default!')
    } catch (error) {
      toast.error('Failed to reset settings')
    }
  }

  const handleExportData = async () => {
    try {
      // Simulate data export
      await new Promise(resolve => setTimeout(resolve, 2000))
      
      // Create a mock data file
      const userData = {
        profile: {
          name: 'John Doe',
          email: 'john.doe@example.com',
          level: 'B2',
          xp: 3450
        },
        progress: {
          lessonsCompleted: 45,
          vocabularyMastered: 234,
          studyTime: 156
        },
        settings: settings
      }
      
      const dataStr = JSON.stringify(userData, null, 2)
      const dataBlob = new Blob([dataStr], { type: 'application/json' })
      const url = URL.createObjectURL(dataBlob)
      const link = document.createElement('a')
      link.href = url
      link.download = 'my-learning-data.json'
      link.click()
      
      toast.success('Data exported successfully!')
    } catch (error) {
      toast.error('Failed to export data')
    }
  }

  const handleDeleteAccount = async () => {
    if (!confirm('Are you sure you want to delete your account? This action cannot be undone.')) return
    
    if (!confirm('This will permanently delete all your data. Are you absolutely sure?')) return
    
    try {
      await new Promise(resolve => setTimeout(resolve, 2000))
      toast.success('Account deletion request submitted. You will receive an email confirmation.')
    } catch (error) {
      toast.error('Failed to submit deletion request')
    }
  }

  const tabs = [
    { id: 'general', name: 'General', icon: Settings },
    { id: 'learning', name: 'Learning', icon: User },
    { id: 'notifications', name: 'Notifications', icon: Bell },
    { id: 'privacy', name: 'Privacy', icon: Shield },
    { id: 'audio', name: 'Audio', icon: Volume2 },
    { id: 'display', name: 'Display', icon: Eye },
    { id: 'advanced', name: 'Advanced', icon: Settings }
  ]

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Settings</h1>
            <p className="text-gray-600 mt-1">Manage your account and learning preferences</p>
          </div>
          <div className="flex space-x-3">
            <button
              onClick={handleResetSettings}
              className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
            >
              Reset to Default
            </button>
            <button
              onClick={handleSaveSettings}
              disabled={isSaving}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSaving ? 'Saving...' : 'Save Changes'}
            </button>
          </div>
        </div>

        <div className="flex space-x-8">
          {/* Sidebar */}
          <div className="w-64 flex-shrink-0">
            <nav className="space-y-1">
              {tabs.map((tab) => {
                const Icon = tab.icon
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-left transition-colors ${
                      activeTab === tab.id
                        ? 'bg-blue-50 text-blue-700 border-r-2 border-blue-700'
                        : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    <span className="font-medium">{tab.name}</span>
                  </button>
                )
              })}
            </nav>
          </div>

          {/* Content */}
          <div className="flex-1">
            <div className="bg-white rounded-xl shadow-sm p-6">
              {/* General Settings */}
              {activeTab === 'general' && (
                <div className="space-y-6">
                  <h2 className="text-xl font-bold text-gray-900 mb-6">General Settings</h2>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Language</label>
                      <select
                        value={settings.language}
                        onChange={(e) => handleSettingChange(null, 'language', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      >
                        <option value="english">English</option>
                        <option value="spanish">Español</option>
                        <option value="french">Français</option>
                        <option value="german">Deutsch</option>
                        <option value="chinese">中文</option>
                        <option value="japanese">日本語</option>
                      </select>
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Timezone</label>
                      <select
                        value={settings.timezone}
                        onChange={(e) => handleSettingChange(null, 'timezone', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      >
                        <option value="America/New_York">America/New_York</option>
                        <option value="Europe/London">Europe/London</option>
                        <option value="Asia/Tokyo">Asia/Tokyo</option>
                        <option value="Australia/Sydney">Australia/Sydney</option>
                      </select>
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Date Format</label>
                      <select
                        value={settings.dateFormat}
                        onChange={(e) => handleSettingChange(null, 'dateFormat', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      >
                        <option value="MM/DD/YYYY">MM/DD/YYYY</option>
                        <option value="DD/MM/YYYY">DD/MM/YYYY</option>
                        <option value="YYYY-MM-DD">YYYY-MM-DD</option>
                      </select>
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Time Format</label>
                      <select
                        value={settings.timeFormat}
                        onChange={(e) => handleSettingChange(null, 'timeFormat', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      >
                        <option value="12h">12-hour</option>
                        <option value="24h">24-hour</option>
                      </select>
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Theme</label>
                      <div className="flex space-x-4">
                        <label className="flex items-center">
                          <input
                            type="radio"
                            value="light"
                            checked={settings.theme === 'light'}
                            onChange={(e) => handleSettingChange(null, 'theme', e.target.value)}
                            className="mr-2"
                          />
                          <Sun className="w-4 h-4 mr-2" />
                          <span>Light</span>
                        </label>
                        <label className="flex items-center">
                          <input
                            type="radio"
                            value="dark"
                            checked={settings.theme === 'dark'}
                            onChange={(e) => handleSettingChange(null, 'theme', e.target.value)}
                            className="mr-2"
                          />
                          <Moon className="w-4 h-4 mr-2" />
                          <span>Dark</span>
                        </label>
                      </div>
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Font Size</label>
                      <select
                        value={settings.fontSize}
                        onChange={(e) => handleSettingChange(null, 'fontSize', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      >
                        <option value="small">Small</option>
                        <option value="medium">Medium</option>
                        <option value="large">Large</option>
                        <option value="extra-large">Extra Large</option>
                      </select>
                    </div>
                  </div>
                </div>
              )}

              {/* Learning Settings */}
              {activeTab === 'learning' && (
                <div className="space-y-6">
                  <h2 className="text-xl font-bold text-gray-900 mb-6">Learning Preferences</h2>
                  
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Daily Goal (minutes)</label>
                      <input
                        type="number"
                        value={settings.dailyGoal}
                        onChange={(e) => handleSettingChange(null, 'dailyGoal', parseInt(e.target.value))}
                        min="5"
                        max="120"
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Reminder Time</label>
                      <input
                        type="time"
                        value={settings.reminderTime}
                        onChange={(e) => handleSettingChange(null, 'reminderTime', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Reminder Days</label>
                      <div className="flex space-x-4">
                        {['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'].map((day) => (
                          <label key={day} className="flex items-center">
                            <input
                              type="checkbox"
                              checked={settings.reminderDays.includes(day)}
                              onChange={(e) => {
                                if (e.target.checked) {
                                  handleSettingChange(null, 'reminderDays', [...settings.reminderDays, day])
                                } else {
                                  handleSettingChange(null, 'reminderDays', settings.reminderDays.filter(d => d !== day))
                                }
                              }}
                              className="mr-2"
                            />
                            <span className="capitalize">{day}</span>
                          </label>
                        ))}
                      </div>
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Difficulty Level</label>
                      <select
                        value={settings.difficultyLevel}
                        onChange={(e) => handleSettingChange(null, 'difficultyLevel', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      >
                        <option value="beginner">Beginner</option>
                        <option value="intermediate">Intermediate</option>
                        <option value="advanced">Advanced</option>
                        <option value="adaptive">Adaptive</option>
                      </select>
                    </div>
                    
                    <div className="space-y-3">
                      <label className="flex items-center">
                        <input
                          type="checkbox"
                          checked={settings.autoPlayAudio}
                          onChange={(e) => handleSettingChange(null, 'autoPlayAudio', e.target.checked)}
                          className="mr-2"
                        />
                        <span className="text-sm font-medium text-gray-700">Auto-play audio</span>
                      </label>
                      
                      <label className="flex items-center">
                        <input
                          type="checkbox"
                          checked={settings.showTranslations}
                          onChange={(e) => handleSettingChange(null, 'showTranslations', e.target.checked)}
                          className="mr-2"
                        />
                        <span className="text-sm font-medium text-gray-700">Show translations</span>
                      </label>
                    </div>
                  </div>
                </div>
              )}

              {/* Notifications */}
              {activeTab === 'notifications' && (
                <div className="space-y-6">
                  <h2 className="text-xl font-bold text-gray-900 mb-6">Notification Preferences</h2>
                  
                  <div className="space-y-6">
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-4">Email Notifications</h3>
                      <div className="space-y-3">
                        {Object.entries(settings.emailNotifications).map(([key, value]) => (
                          <label key={key} className="flex items-center justify-between">
                            <span className="text-sm font-medium text-gray-700 capitalize">
                              {key.replace(/([A-Z])/g, ' $1').trim()}
                            </span>
                            <input
                              type="checkbox"
                              checked={value}
                              onChange={(e) => handleSettingChange('emailNotifications', key, e.target.checked)}
                              className="mr-2"
                            />
                          </label>
                        ))}
                      </div>
                    </div>
                    
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-4">Push Notifications</h3>
                      <div className="space-y-3">
                        {Object.entries(settings.pushNotifications).map(([key, value]) => (
                          <label key={key} className="flex items-center justify-between">
                            <span className="text-sm font-medium text-gray-700 capitalize">
                              {key.replace(/([A-Z])/g, ' $1').trim()}
                            </span>
                            <input
                              type="checkbox"
                              checked={value}
                              onChange={(e) => handleSettingChange('pushNotifications', key, e.target.checked)}
                              className="mr-2"
                            />
                          </label>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Privacy */}
              {activeTab === 'privacy' && (
                <div className="space-y-6">
                  <h2 className="text-xl font-bold text-gray-900 mb-6">Privacy Settings</h2>
                  
                  <div className="space-y-4">
                    <label className="flex items-center justify-between">
                      <span className="text-sm font-medium text-gray-700">Show profile publicly</span>
                      <input
                        type="checkbox"
                        checked={settings.showProfile}
                        onChange={(e) => handleSettingChange(null, 'showProfile', e.target.checked)}
                        className="mr-2"
                      />
                    </label>
                    
                    <label className="flex items-center justify-between">
                      <span className="text-sm font-medium text-gray-700">Show progress publicly</span>
                      <input
                        type="checkbox"
                        checked={settings.showProgress}
                        onChange={(e) => handleSettingChange(null, 'showProgress', e.target.checked)}
                        className="mr-2"
                      />
                    </label>
                    
                    <label className="flex items-center justify-between">
                      <span className="text-sm font-medium text-gray-700">Show activity publicly</span>
                      <input
                        type="checkbox"
                        checked={settings.showActivity}
                        onChange={(e) => handleSettingChange(null, 'showActivity', e.target.checked)}
                        className="mr-2"
                      />
                    </label>
                    
                    <label className="flex items-center justify-between">
                      <span className="text-sm font-medium text-gray-700">Allow data collection</span>
                      <input
                        type="checkbox"
                        checked={settings.allowDataCollection}
                        onChange={(e) => handleSettingChange(null, 'allowDataCollection', e.target.checked)}
                        className="mr-2"
                      />
                    </label>
                    
                    <label className="flex items-center justify-between">
                      <span className="text-sm font-medium text-gray-700">Share progress with teachers</span>
                      <input
                        type="checkbox"
                        checked={settings.shareProgressWithTeachers}
                        onChange={(e) => handleSettingChange(null, 'shareProgressWithTeachers', e.target.checked)}
                        className="mr-2"
                      />
                    </label>
                  </div>
                </div>
              )}

              {/* Audio */}
              {activeTab === 'audio' && (
                <div className="space-y-6">
                  <h2 className="text-xl font-bold text-gray-900 mb-6">Audio Settings</h2>
                  
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Master Volume</label>
                      <input
                        type="range"
                        min="0"
                        max="100"
                        value={settings.volume}
                        onChange={(e) => handleSettingChange(null, 'volume', parseInt(e.target.value))}
                        className="w-full"
                      />
                      <div className="text-sm text-gray-500">{settings.volume}%</div>
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Speech Rate</label>
                      <input
                        type="range"
                        min="0.5"
                        max="2.0"
                        step="0.1"
                        value={settings.speechRate}
                        onChange={(e) => handleSettingChange(null, 'speechRate', parseFloat(e.target.value))}
                        className="w-full"
                      />
                      <div className="text-sm text-gray-500">{settings.speechRate}x</div>
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Voice Type</label>
                      <select
                        value={settings.voiceType}
                        onChange={(e) => handleSettingChange(null, 'voiceType', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      >
                        <option value="female">Female</option>
                        <option value="male">Male</option>
                        <option value="neutral">Neutral</option>
                      </select>
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Background Music Volume</label>
                      <input
                        type="range"
                        min="0"
                        max="100"
                        value={settings.backgroundMusicVolume}
                        onChange={(e) => handleSettingChange(null, 'backgroundMusicVolume', parseInt(e.target.value))}
                        className="w-full"
                      />
                      <div className="text-sm text-gray-500">{settings.backgroundMusicVolume}%</div>
                    </div>
                  </div>
                </div>
              )}

              {/* Display */}
              {activeTab === 'display' && (
                <div className="space-y-6">
                  <h2 className="text-xl font-bold text-gray-900 mb-6">Display Settings</h2>
                  
                  <div className="space-y-4">
                    <label className="flex items-center justify-between">
                      <span className="text-sm font-medium text-gray-700">Show subtitles</span>
                      <input
                        type="checkbox"
                        checked={settings.showSubtitles}
                        onChange={(e) => handleSettingChange(null, 'showSubtitles', e.target.checked)}
                        className="mr-2"
                      />
                    </label>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Subtitle Language</label>
                      <select
                        value={settings.subtitleLanguage}
                        onChange={(e) => handleSettingChange(null, 'subtitleLanguage', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      >
                        <option value="english">English</option>
                        <option value="spanish">Spanish</option>
                        <option value="french">French</option>
                        <option value="german">German</option>
                        <option value="chinese">Chinese</option>
                      </select>
                    </div>
                    
                    <label className="flex items-center justify-between">
                      <span className="text-sm font-medium text-gray-700">Show progress bars</span>
                      <input
                        type="checkbox"
                        checked={settings.showProgressBars}
                        onChange={(e) => handleSettingChange(null, 'showProgressBars', e.target.checked)}
                        className="mr-2"
                      />
                    </label>
                    
                    <label className="flex items-center justify-between">
                      <span className="text-sm font-medium text-gray-700">Show timer</span>
                      <input
                        type="checkbox"
                        checked={settings.showTimer}
                        onChange={(e) => handleSettingChange(null, 'showTimer', e.target.checked)}
                        className="mr-2"
                      />
                    </label>
                    
                    <label className="flex items-center justify-between">
                      <span className="text-sm font-medium text-gray-700">Show keyboard shortcuts</span>
                      <input
                        type="checkbox"
                        checked={settings.showKeyboardShortcuts}
                        onChange={(e) => handleSettingChange(null, 'showKeyboardShortcuts', e.target.checked)}
                        className="mr-2"
                      />
                    </label>
                  </div>
                </div>
              )}

              {/* Advanced */}
              {activeTab === 'advanced' && (
                <div className="space-y-6">
                  <h2 className="text-xl font-bold text-gray-900 mb-6">Advanced Settings</h2>
                  
                  <div className="space-y-6">
                    <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                      <div className="flex items-start">
                        <AlertCircle className="w-5 h-5 text-yellow-600 mt-0.5 mr-2" />
                        <div className="text-sm text-yellow-800">
                          <p className="font-medium mb-1">Danger Zone</p>
                          <p>These actions cannot be undone. Please be careful.</p>
                        </div>
                      </div>
                    </div>
                    
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <h3 className="font-medium text-gray-900">Export Your Data</h3>
                          <p className="text-sm text-gray-500">Download all your learning data</p>
                        </div>
                        <button
                          onClick={handleExportData}
                          className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 flex items-center"
                        >
                          <Download className="w-4 h-4 mr-2" />
                          Export Data
                        </button>
                      </div>
                      
                      <div className="flex items-center justify-between">
                        <div>
                          <h3 className="font-medium text-gray-900">Delete Account</h3>
                          <p className="text-sm text-gray-500">Permanently delete your account and all data</p>
                        </div>
                        <button
                          onClick={handleDeleteAccount}
                          className="px-4 py-2 border border-red-300 text-red-700 rounded-lg hover:bg-red-50 flex items-center"
                        >
                          <Trash2 className="w-4 h-4 mr-2" />
                          Delete Account
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default SettingsPage
