import React, { useState, useEffect, useRef } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { Book, ArrowLeft, Clock, Target, Award, Volume2, Settings, ChevronLeft, ChevronRight, Bookmark, RotateCcw, Search } from 'lucide-react'
import { toast } from 'react-hot-toast'

const BookReaderPage = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  
  const [book, setBook] = useState(null)
  const [currentPage, setCurrentPage] = useState(1)
  const [totalPages, setTotalPages] = useState(0)
  const [readingStartTime, setReadingStartTime] = useState(null)
  const [readingTime, setReadingTime] = useState(0)
  const [isCompleted, setIsCompleted] = useState(false)
  const [fontSize, setFontSize] = useState('base')
  const [showVocabulary, setShowVocabulary] = useState(false)
  const [selectedWord, setSelectedWord] = useState(null)
  const [bookmarks, setBookmarks] = useState([])
  const [searchTerm, setSearchTerm] = useState('')
  const [searchResults, setSearchResults] = useState([])
  const [showSearch, setShowSearch] = useState(false)
  const [showSettings, setShowSettings] = useState(false)
  
  const readerRef = useRef(null)

  useEffect(() => {
    fetchBook()
  }, [id])

  useEffect(() => {
    let interval
    if (readingStartTime) {
      interval = setInterval(() => {
        setReadingTime(Math.floor((Date.now() - readingStartTime) / 1000))
      }, 1000)
    }
    return () => clearInterval(interval)
  }, [readingStartTime])

  useEffect(() => {
    if (book && !readingStartTime) {
      setReadingStartTime(Date.now())
    }
  }, [book, readingStartTime])

  const fetchBook = async () => {
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      const mockBook = {
        id: parseInt(id) || 1,
        title: 'The Alchemist',
        author: 'Paulo Coelho',
        level: 'B1',
        category: 'Fiction',
        totalPages: 208,
        currentProgress: 0,
        content: [
          {
            page: 1,
            content: `The Alchemist
            
            Part One
            
            The boy's name was Santiago. Dusk was falling as the boy arrived with his herd at an abandoned church. The roof had fallen in long ago, and an enormous sycamore had grown on the spot where the sacristy had once stood.
            
            He decided to spend the night there. He swept aside the dust and covered the floor with his sheep. From where he stood, he could see the holly trees that dotted the fields, and the white sand of the desert beyond. He thought about the merchant's daughter.
            
            She lived in a small village that was a four-day journey away. He had been reading books for more than a year, and he had learned that the merchant's daughter was waiting for him to return. He was excited about meeting her again.
            
            Santiago was a shepherd, and he loved his sheep. He knew the names of all of them, and he knew their personalities. Some were curious, some were lazy, and some were brave. He felt that his sheep understood him better than most people did.
            
            As he sat there, watching the sunset, he thought about his dreams. He had the same dream every night for a week. In the dream, a child told him to go to the Egyptian pyramids. He didn't know what it meant, but he felt that it was important.
            
            The next morning, he woke up early. He gathered his sheep and continued his journey. He was determined to find out what his dream meant. He knew that it would change his life forever.`,
            vocabulary: [
              { word: 'shepherd', definition: 'A person who tends and rears sheep', context: 'Santiago was a shepherd' },
              { word: 'sacristy', definition: 'A room in a church where sacred vessels and vestments are kept', context: 'where the sacristy had once stood' },
              { word: 'sycamore', definition: 'A type of tree with broad leaves', context: 'enormous sycamore had grown' }
            ]
          },
          {
            page: 2,
            content: `He arrived in the village after four days of travel. The marketplace was busy with merchants selling their goods. Santiago sold his wool and went to the merchant's shop.
            
            The merchant's daughter was there. She smiled when she saw him. "I've been waiting for you," she said.
            
            Santiago felt his heart race. "I have something for you," he said, and gave her a small wooden bird he had carved.
            
            "It's beautiful," she said. "Thank you."
            
            They talked for a while, and Santiago told her about his dream. "A child told me to go to the pyramids," he said.
            
            The merchant's daughter looked thoughtful. "Dreams are important," she said. "You should follow yours."
            
            Santiago felt encouraged. He decided that he would go to the pyramids. He sold his sheep and bought a ticket to Africa.
            
            The journey was long and difficult. He faced many challenges, but he never gave up. He knew that he was following his destiny.
            
            When he arrived in Egypt, he saw the pyramids for the first time. They were magnificent, rising from the desert like mountains of stone. He felt that he was finally where he was meant to be.
            
            But as he stood there, he realized something important. The treasure wasn't in the pyramids. It was in the journey itself. He had learned so much along the way, and he had become a different person.
            
            Santiago smiled. He understood now that the alchemist was right. The real treasure was the wisdom he had gained on his journey.`,
            vocabulary: [
              { word: 'marketplace', definition: 'An open area where people buy and sell goods', context: 'The marketplace was busy' },
              { word: 'magnificent', definition: 'Extremely beautiful, elaborate, or impressive', context: 'They were magnificent' },
              { word: 'destiny', definition: 'The events that will necessarily happen to a particular person or thing in the future', context: 'following his destiny' }
            ]
          }
        ],
        settings: {
          fontSize: 'base',
          theme: 'light',
          lineHeight: 'relaxed',
          fontFamily: 'serif'
        }
      }
      
      setBook(mockBook)
      setTotalPages(mockBook.totalPages)
    } catch (error) {
      toast.error('Failed to load book')
    }
  }

  const handleWordClick = (word) => {
    setSelectedWord(word)
    setShowVocabulary(true)
  }

  const goToPage = (page) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page)
    }
  }

  const nextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1)
    }
  }

  const previousPage = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1)
    }
  }

  const addBookmark = () => {
    const bookmark = {
      page: currentPage,
      timestamp: Date.now(),
      note: ''
    }
    setBookmarks([...bookmarks, bookmark])
    toast.success('Bookmark added')
  }

  const searchInBook = () => {
    if (!searchTerm.trim()) {
      setSearchResults([])
      return
    }

    const results = []
    book.content.forEach((page, index) => {
      if (page.content.toLowerCase().includes(searchTerm.toLowerCase())) {
        results.push({
          page: page.page,
          content: page.content.substring(0, 200) + '...',
          pageIndex: index
        })
      }
    })
    
    setSearchResults(results)
    toast.info(`Found ${results.length} results`)
  }

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  const getCurrentPageContent = () => {
    if (!book) return ''
    const page = book.content.find(p => p.page === currentPage)
    return page ? page.content : ''
  }

  const getLevelColor = (level) => {
    const colors = {
      'A1': 'bg-green-100 text-green-800',
      'A2': 'bg-blue-100 text-blue-800',
      'B1': 'bg-yellow-100 text-yellow-800',
      'B2': 'bg-orange-100 text-orange-800',
      'C1': 'bg-red-100 text-red-800',
      'C2': 'bg-purple-100 text-purple-800'
    }
    return colors[level] || 'bg-gray-100 text-gray-800'
  }

  if (!book) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  const pageContent = getCurrentPageContent()

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <button
                onClick={() => navigate('/books')}
                className="flex items-center text-gray-600 hover:text-gray-900"
              >
                <ArrowLeft className="w-4 h-4 mr-1" />
                Back to Library
              </button>
              <div className="flex items-center space-x-2">
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${getLevelColor(book.level)}`}>
                  {book.level}
                </span>
                <span className="text-sm text-gray-500">{book.category}</span>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="text-sm text-gray-600">
                <Clock className="w-4 h-4 inline mr-1" />
                {formatTime(readingTime)}
              </div>
              <div className="text-sm text-gray-600">
                Page {currentPage} of {totalPages}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Reading Interface */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Main Reading Area */}
          <div className="lg:col-span-3">
            <div className="bg-white rounded-xl shadow-sm">
              {/* Book Title Bar */}
              <div className="border-b px-6 py-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h1 className="text-xl font-bold text-gray-900">{book.title}</h1>
                    <p className="text-sm text-gray-600">by {book.author}</p>
                  </div>
                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => setShowSearch(!showSearch)}
                      className="p-2 text-gray-600 hover:text-gray-900"
                    >
                      <Search className="w-4 h-4" />
                    </button>
                    <button
                      onClick={addBookmark}
                      className="p-2 text-gray-600 hover:text-gray-900"
                    >
                      <Bookmark className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => setShowSettings(!showSettings)}
                      className="p-2 text-gray-600 hover:text-gray-900"
                    >
                      <Settings className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Search Bar */}
              {showSearch && (
                <div className="border-b px-6 py-4 bg-gray-50">
                  <div className="flex space-x-2">
                    <input
                      type="text"
                      placeholder="Search in book..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && searchInBook()}
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                    <button
                      onClick={searchInBook}
                      className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                    >
                      Search
                    </button>
                  </div>
                  
                  {searchResults.length > 0 && (
                    <div className="mt-4 space-y-2 max-h-40 overflow-y-auto">
                      {searchResults.map((result, index) => (
                        <div
                          key={index}
                          className="bg-white p-2 border rounded cursor-pointer hover:border-blue-300"
                          onClick={() => goToPage(result.page)}
                        >
                          <div className="text-sm font-medium text-gray-900">Page {result.page}</div>
                          <div className="text-xs text-gray-600 truncate">{result.content}</div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* Settings Panel */}
              {showSettings && (
                <div className="border-b px-6 py-4 bg-gray-50">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Font Size</label>
                      <select
                        value={fontSize}
                        onChange={(e) => setFontSize(e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm"
                      >
                        <option value="sm">Small</option>
                        <option value="base">Normal</option>
                        <option value="lg">Large</option>
                        <option value="xl">Extra Large</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Theme</label>
                      <select className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm">
                        <option value="light">Light</option>
                        <option value="dark">Dark</option>
                        <option value="sepia">Sepia</option>
                      </select>
                    </div>
                  </div>
                </div>
              )}

              {/* Reading Content */}
              <div className="p-8">
                <div
                  ref={readerRef}
                  className={`prose prose-lg max-w-none leading-relaxed text-${fontSize} cursor-text`}
                  style={{ minHeight: '500px' }}
                >
                  {pageContent.split('\n').map((paragraph, index) => (
                    <p key={index} className="mb-4 text-gray-800">
                      {paragraph.split(' ').map((word, wordIndex) => (
                        <span
                          key={wordIndex}
                          onClick={() => handleWordClick(word)}
                          className="hover:bg-yellow-200 px-1 rounded cursor-pointer transition-colors"
                        >
                          {word}{' '}
                        </span>
                      ))}
                    </p>
                  ))}
                </div>
              </div>

              {/* Navigation Controls */}
              <div className="border-t px-6 py-4">
                <div className="flex items-center justify-between">
                  <button
                    onClick={previousPage}
                    disabled={currentPage === 1}
                    className="flex items-center px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <ChevronLeft className="w-4 h-4 mr-1" />
                    Previous
                  </button>
                  
                  <div className="text-sm text-gray-600">
                    Page {currentPage} of {totalPages}
                  </div>
                  
                  <button
                    onClick={nextPage}
                    disabled={currentPage === totalPages}
                    className="flex items-center px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Next
                    <ChevronRight className="w-4 h-4 ml-1" />
                  </button>
                </div>

                {/* Progress Bar */}
                <div className="mt-4">
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-blue-600 h-2 rounded-full transition-all"
                      style={{ width: `${(currentPage / totalPages) * 100}%` }}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Reading Stats */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Reading Stats</h3>
              <div className="space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Reading Time</span>
                  <span className="font-medium text-gray-900">{formatTime(readingTime)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Progress</span>
                  <span className="font-medium text-gray-900">{Math.round((currentPage / totalPages) * 100)}%</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Bookmarks</span>
                  <span className="font-medium text-gray-900">{bookmarks.length}</span>
                </div>
              </div>
            </div>

            {/* Bookmarks */}
            {bookmarks.length > 0 && (
              <div className="bg-white rounded-xl shadow-sm p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Bookmarks</h3>
                <div className="space-y-2">
                  {bookmarks.map((bookmark, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between p-2 border rounded hover:border-blue-300 cursor-pointer"
                      onClick={() => goToPage(bookmark.page)}
                    >
                      <span className="text-sm text-gray-900">Page {bookmark.page}</span>
                      <ChevronRight className="w-4 h-4 text-gray-400" />
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Quick Actions */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
              <div className="space-y-3">
                <button className="w-full flex items-center px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50">
                  <Target className="w-4 h-4 mr-2" />
                  Take Quiz
                </button>
                <button className="w-full flex items-center px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50">
                  <Book className="w-4 h-4 mr-2" />
                  View Notes
                </button>
                <button className="w-full flex items-center px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50">
                  <RotateCcw className="w-4 h-4 mr-2" />
                  Reset Progress
                </button>
              </div>
            </div>

            {/* Reading Tips */}
            <div className="bg-blue-50 rounded-xl p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Reading Tips</h3>
              <ul className="text-sm text-gray-700 space-y-2">
                <li>• Click on words for definitions</li>
                <li>• Take regular breaks to rest your eyes</li>
                <li>• Make notes on important passages</li>
                <li>• Review vocabulary after reading</li>
                <li>• Set daily reading goals</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Word Detail Modal */}
      {selectedWord && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl p-6 max-w-md w-full">
            <div className="flex justify-between items-start mb-4">
              <h3 className="text-xl font-bold text-gray-900">{selectedWord.word}</h3>
              <button
                onClick={() => setSelectedWord(null)}
                className="text-gray-400 hover:text-gray-600"
              >
                ×
              </button>
            </div>
            <p className="text-gray-700 mb-3">{selectedWord.definition}</p>
            <div className="bg-gray-50 rounded-lg p-3">
              <p className="text-sm text-gray-600 italic">{selectedWord.context}</p>
            </div>
            <div className="mt-4 flex justify-end space-x-3">
              <button
                onClick={() => setSelectedWord(null)}
                className="px-4 py-2 text-gray-600 hover:text-gray-800"
              >
                Close
              </button>
              <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
                Add to Vocabulary
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default BookReaderPage
