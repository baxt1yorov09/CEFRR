import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, 
  Languages, 
  RefreshCw, 
  Volume2, 
  Copy, 
  Star, 
  Camera, 
  FileText, 
  Trash2, 
  Search, 
  Plus, 
  Filter, 
  History, 
  BookOpen, 
  Mic, 
  Image as ImageIcon,
  Download,
  Check
} from 'lucide-react';
import { translationService } from '../../api/services/translationService';

const TranslationPage = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('translate');
  const [sourceLanguage, setSourceLanguage] = useState('en');
  const [targetLanguage, setTargetLanguage] = useState('uz');
  const [inputText, setInputText] = useState('');
  const [translatedText, setTranslatedText] = useState('');
  const [isTranslating, setIsTranslating] = useState(false);
  const [alternativeTranslations, setAlternativeTranslations] = useState([]);
  const [translationHistory, setTranslationHistory] = useState([]);
  const [phrasebook, setPhrasebook] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCollection, setSelectedCollection] = useState('all');
  const [showImageModal, setShowImageModal] = useState(false);
  const [showDocumentModal, setShowDocumentModal] = useState(false);
  const [copied, setCopied] = useState(false);
  const [saved, setSaved] = useState(false);
  
  const fileInputRef = useRef(null);
  const imageInputRef = useRef(null);
  const debounceTimer = useRef(null);

  const languages = [
    { code: 'en', name: 'English', flag: '🇬🇧' },
    { code: 'uz', name: 'Uzbek', flag: '🇺🇿' },
    { code: 'ru', name: 'Russian', flag: '🇷🇺' },
    { code: 'tr', name: 'Turkish', flag: '🇹🇷' },
  ];

  const collections = [
    { id: 'all', name: 'All', count: 0 },
    { id: 'travel', name: 'Travel', count: 0 },
    { id: 'business', name: 'Business', count: 0 },
    { id: 'daily', name: 'Daily', count: 0 },
    { id: 'academic', name: 'Academic', count: 0 },
  ];

  useEffect(() => {
    fetchTranslationHistory();
    fetchPhrasebook();
  }, []);

  useEffect(() => {
    // Debounced translation
    if (debounceTimer.current) {
      clearTimeout(debounceTimer.current);
    }
    
    if (inputText.trim()) {
      debounceTimer.current = setTimeout(() => {
        handleTranslate();
      }, 500);
    } else {
      setTranslatedText('');
      setAlternativeTranslations([]);
    }
  }, [inputText, sourceLanguage, targetLanguage]);

  const handleTranslate = async () => {
    if (!inputText.trim()) return;

    setIsTranslating(true);
    try {
      const response = await translationService.translate({
        text: inputText,
        source: sourceLanguage,
        target: targetLanguage
      });
      
      setTranslatedText(response.data.translation);
      setAlternativeTranslations(response.data.alternatives || []);
    } catch (error) {
      console.error('Translation error:', error);
      // Fallback to mock translation for demo
      setTranslatedText(`[${targetLanguage.toUpperCase()}] ${inputText}`);
    } finally {
      setIsTranslating(false);
    }
  };

  const swapLanguages = () => {
    setSourceLanguage(targetLanguage);
    setTargetLanguage(sourceLanguage);
    setInputText(translatedText);
    setTranslatedText(inputText);
  };

  const copyToClipboard = async (text) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      console.error('Copy failed:', error);
    }
  };

  const saveToPhrasebook = async () => {
    try {
      await translationService.savePhrase({
        english: sourceLanguage === 'en' ? inputText : translatedText,
        uzbek: sourceLanguage === 'uz' ? inputText : translatedText,
        collection: 'general'
      });
      
      setSaved(true);
      setTimeout(() => setSaved(false), 2000);
      fetchPhrasebook();
    } catch (error) {
      console.error('Save failed:', error);
    }
  };

  const fetchTranslationHistory = async () => {
    try {
      const response = await translationService.getHistory();
      setTranslationHistory(response.data.history || []);
    } catch (error) {
      console.error('History fetch error:', error);
    }
  };

  const fetchPhrasebook = async () => {
    try {
      const response = await translationService.getPhrasebook();
      setPhrasebook(response.data.phrases || []);
    } catch (error) {
      console.error('Phrasebook fetch error:', error);
    }
  };

  const handleImageUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      // Handle image OCR
      console.log('Image uploaded:', file);
      setShowImageModal(true);
    }
  };

  const handleDocumentUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      // Handle document translation
      console.log('Document uploaded:', file);
      setShowDocumentModal(true);
    }
  };

  const playAudio = (text) => {
    // Text-to-speech implementation
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = sourceLanguage === 'en' ? 'en-US' : 'uz-UZ';
      speechSynthesis.speak(utterance);
    }
  };

  const clearInput = () => {
    setInputText('');
    setTranslatedText('');
    setAlternativeTranslations([]);
  };

  const filteredPhrasebook = phrasebook.filter(phrase =>
    phrase.english.toLowerCase().includes(searchTerm.toLowerCase()) ||
    phrase.uzbek.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <div className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <button
                onClick={() => navigate('/dashboard')}
                className="mr-4 p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <ArrowLeft className="w-5 h-5" />
              </button>
              <div>
                <h1 className="text-3xl font-bold text-gray-900">🌐 Translation Tool</h1>
                <p className="mt-2 text-gray-600">Translate between English and Uzbek</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex space-x-8">
            {[
              { id: 'translate', label: '🔤 Translate', icon: Languages },
              { id: 'history', label: '📖 History', icon: History },
              { id: 'phrasebook', label: '⭐ Phrasebook', icon: BookOpen },
              { id: 'builder', label: '🔨 Sentence Builder', icon: Plus },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center px-1 py-4 border-b-2 font-medium text-sm transition-colors ${
                  activeTab === tab.id
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                <tab.icon className="w-4 h-4 mr-2" />
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Translate Tab */}
        {activeTab === 'translate' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Language Selector */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-xl shadow-lg p-6">
                <div className="flex items-center justify-center space-x-4">
                  <select
                    value={sourceLanguage}
                    onChange={(e) => setSourceLanguage(e.target.value)}
                    className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    {languages.map((lang) => (
                      <option key={lang.code} value={lang.code}>
                        {lang.flag} {lang.name}
                      </option>
                    ))}
                  </select>

                  <button
                    onClick={swapLanguages}
                    className="p-3 bg-blue-100 text-blue-600 rounded-lg hover:bg-blue-200 transition-colors"
                  >
                    <RefreshCw className="w-5 h-5" />
                  </button>

                  <select
                    value={targetLanguage}
                    onChange={(e) => setTargetLanguage(e.target.value)}
                    className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    {languages.map((lang) => (
                      <option key={lang.code} value={lang.code}>
                        {lang.flag} {lang.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            {/* Input Area */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  {languages.find(l => l.code === sourceLanguage)?.flag} {languages.find(l => l.code === sourceLanguage)?.name}
                </label>
                <textarea
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  placeholder="Type or paste text here..."
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                  rows={12}
                  maxLength={5000}
                />
                
                <div className="flex items-center justify-between mt-2">
                  <span className="text-sm text-gray-500">
                    {inputText.length}/5000 characters
                  </span>
                  
                  <div className="flex items-center space-x-2">
                    <input
                      ref={imageInputRef}
                      type="file"
                      accept="image/*"
                      onChange={handleImageUpload}
                      className="hidden"
                    />
                    <button
                      onClick={() => imageInputRef.current?.click()}
                      className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
                      title="Upload image"
                    >
                      <Camera className="w-5 h-5" />
                    </button>

                    <input
                      ref={fileInputRef}
                      type="file"
                      accept=".pdf,.docx,.txt"
                      onChange={handleDocumentUpload}
                      className="hidden"
                    />
                    <button
                      onClick={() => fileInputRef.current?.click()}
                      className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
                      title="Upload document"
                    >
                      <FileText className="w-5 h-5" />
                    </button>

                    <button
                      onClick={clearInput}
                      className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
                      title="Clear"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Output Area */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  {languages.find(l => l.code === targetLanguage)?.flag} {languages.find(l => l.code === targetLanguage)?.name}
                </label>
                
                {isTranslating ? (
                  <div className="flex items-center justify-center h-64">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
                    <span className="ml-3 text-gray-600">Translating...</span>
                  </div>
                ) : (
                  <div className="min-h-[200px] p-4 bg-gray-50 rounded-lg">
                    <p className="text-gray-900 whitespace-pre-wrap">
                      {translatedText || 'Translation will appear here...'}
                    </p>
                  </div>
                )}
              </div>

              {translatedText && (
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => copyToClipboard(translatedText)}
                      className="flex items-center px-3 py-2 text-sm bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
                    >
                      {copied ? <Check className="w-4 h-4 mr-1" /> : <Copy className="w-4 h-4 mr-1" />}
                      {copied ? 'Copied!' : 'Copy'}
                    </button>
                    
                    <button
                      onClick={() => playAudio(translatedText)}
                      className="flex items-center px-3 py-2 text-sm bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
                    >
                      <Volume2 className="w-4 h-4 mr-1" />
                      Listen
                    </button>
                    
                    <button
                      onClick={saveToPhrasebook}
                      className="flex items-center px-3 py-2 text-sm bg-yellow-100 text-yellow-700 rounded-lg hover:bg-yellow-200 transition-colors"
                    >
                      {saved ? <Check className="w-4 h-4 mr-1" /> : <Star className="w-4 h-4 mr-1" />}
                      {saved ? 'Saved!' : 'Save'}
                    </button>
                  </div>
                </div>
              )}

              {alternativeTranslations.length > 0 && (
                <div className="mt-4">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Alternative translations:
                  </label>
                  <div className="space-y-2">
                    {alternativeTranslations.map((alt, index) => (
                      <button
                        key={index}
                        onClick={() => setTranslatedText(alt)}
                        className="w-full text-left p-3 bg-blue-50 text-blue-700 rounded-lg hover:bg-blue-100 transition-colors"
                      >
                        {alt}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* History Tab */}
        {activeTab === 'history' && (
          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-gray-900">📖 Translation History</h2>
              <div className="flex items-center space-x-2">
                <button className="px-3 py-1 text-sm bg-blue-100 text-blue-700 rounded-lg">All</button>
                <button className="px-3 py-1 text-sm text-gray-100 text-gray-700 rounded-lg">Today</button>
                <button className="px-3 py-1 text-sm text-gray-100 text-gray-700 rounded-lg">This Week</button>
              </div>
            </div>

            {translationHistory.length === 0 ? (
              <div className="text-center py-12">
                <History className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">No translation history</h3>
                <p className="text-gray-600">Your translations will appear here</p>
              </div>
            ) : (
              <div className="space-y-4">
                {translationHistory.map((item, index) => (
                  <div key={index} className="border-l-4 border-blue-500 pl-4 py-3">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm text-gray-500">
                        {new Date(item.timestamp).toLocaleString()}
                      </span>
                      <div className="flex items-center space-x-2">
                        <button className="text-blue-600 hover:text-blue-800">
                          🔄 Translate Again
                        </button>
                        <button className="text-yellow-600 hover:text-yellow-800">
                          ⭐ Save
                        </button>
                      </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <span className="text-sm text-gray-500">🇬🇧 English:</span>
                        <p className="text-gray-900">{item.source_text}</p>
                      </div>
                      <div>
                        <span className="text-sm text-gray-500">🇺🇿 Uzbek:</span>
                        <p className="text-gray-900">{item.target_text}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Phrasebook Tab */}
        {activeTab === 'phrasebook' && (
          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-gray-900">⭐ My Phrasebook</h2>
              <div className="flex items-center space-x-4">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                  <input
                    type="text"
                    placeholder="Search phrases..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                <button className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                  <Plus className="w-4 h-4 mr-2" />
                  New Collection
                </button>
              </div>
            </div>

            <div className="flex items-center space-x-2 mb-6">
              {collections.map((collection) => (
                <button
                  key={collection.id}
                  onClick={() => setSelectedCollection(collection.id)}
                  className={`px-3 py-1 rounded-full text-sm transition-colors ${
                    selectedCollection === collection.id
                      ? 'bg-blue-100 text-blue-700'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {collection.name} ({collection.count})
                </button>
              ))}
            </div>

            {filteredPhrasebook.length === 0 ? (
              <div className="text-center py-12">
                <BookOpen className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">Your phrasebook is empty</h3>
                <p className="text-gray-600">Save useful phrases for quick access</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredPhrasebook.map((phrase, index) => (
                  <div key={index} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded-full">
                        {phrase.collection || 'General'}
                      </span>
                      <button className="text-yellow-500 hover:text-yellow-600">
                        {phrase.isFavorite ? '⭐' : '☆'}
                      </button>
                    </div>
                    
                    <div className="space-y-2">
                      <div>
                        <span className="text-xs text-gray-500">🇬🇧</span>
                        <p className="text-sm font-medium text-gray-900">{phrase.english}</p>
                      </div>
                      <div>
                        <span className="text-xs text-gray-500">🇺🇿</span>
                        <p className="text-sm text-gray-700">{phrase.uzbek}</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-between mt-3">
                      <button
                        onClick={() => playAudio(phrase.english)}
                        className="text-gray-500 hover:text-gray-700"
                      >
                        <Volume2 className="w-4 h-4" />
                      </button>
                      <button className="text-blue-600 hover:text-blue-800 text-sm">
                        ✍️ Practice
                      </button>
                      <button className="text-red-500 hover:text-red-700">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Sentence Builder Tab */}
        {activeTab === 'builder' && (
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-6">🔨 Sentence Builder</h2>
            
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  What do you want to say?
                </label>
                <input
                  type="text"
                  placeholder="e.g., I want to go to the market tomorrow"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Choose words:
                </label>
                
                <div className="space-y-4">
                  <div>
                    <span className="text-sm font-medium text-gray-600">Subject:</span>
                    <div className="flex flex-wrap gap-2 mt-1">
                      {['I', 'You', 'He', 'She', 'We', 'They'].map((word) => (
                    <button
                      key={word}
                      className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full hover:bg-blue-200 transition-colors"
                    >
                      {word}
                    </button>
                  ))}
                </div>
              </div>

                  <div>
                    <span className="text-sm font-medium text-gray-600">Verb:</span>
                    <div className="flex flex-wrap gap-2 mt-1">
                      {['want', 'need', 'go', 'come', 'like', 'have'].map((word) => (
                    <button
                      key={word}
                      className="px-3 py-1 bg-green-100 text-green-700 rounded-full hover:bg-green-200 transition-colors"
                    >
                      {word}
                    </button>
                  ))}
                </div>
              </div>

                  <div>
                    <span className="text-sm font-medium text-gray-600">Object:</span>
                    <div className="flex flex-wrap gap-2 mt-1">
                      {['to market', 'home', 'school', 'work', 'the store'].map((word) => (
                    <button
                      key={word}
                      className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full hover:bg-purple-200 transition-colors"
                    >
                      {word}
                    </button>
                  ))}
                </div>
              </div>
                </div>
              </div>

              <div className="border-t pt-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Your sentence:
                </label>
                <div className="min-h-[60px] p-4 bg-gray-50 rounded-lg border-2 border-dashed border-gray-300">
                  <p className="text-gray-500">Click words above to build your sentence...</p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Image OCR Modal */}
      {showImageModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 max-w-md w-full mx-4">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold">📷 Translate from Image</h3>
              <button
                onClick={() => setShowImageModal(false)}
                className="text-gray-500 hover:text-gray-700"
              >
                ×
              </button>
            </div>
            
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
              <ImageIcon className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600 mb-4">Drag & drop an image or click to choose</p>
              <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
                Choose File
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Document Translation Modal */}
      {showDocumentModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 max-w-md w-full mx-4">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold">📄 Translate Document</h3>
              <button
                onClick={() => setShowDocumentModal(false)}
                className="text-gray-500 hover:text-gray-700"
              >
                ×
              </button>
            </div>
            
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
              <FileText className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600 mb-4">Upload PDF, DOCX, or TXT file</p>
              <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
                Choose File
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default TranslationPage;
