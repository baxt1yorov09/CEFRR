# Translation Page Documentation

## 🌐 Translation Tool Overview

The Translation page is a comprehensive language translation tool that allows users to translate between English and Uzbek (and other languages), save phrases, and improve their language skills.

## 🎯 Key Features

### ✅ Core Translation Features
- **Instant Translation**: Real-time translation with 500ms debounce
- **Multi-language Support**: English ↔ Uzbek, Russian, Turkish
- **Context-Aware Translation**: Smart translation based on context
- **Alternative Translations**: Multiple translation options
- **Character Limit**: 5000 characters per translation
- **Language Swap**: Quick language switching

### ✅ Advanced Features
- **Image OCR**: Extract and translate text from images
- **Document Translation**: Translate PDF, DOCX, TXT files
- **Text-to-Speech**: Audio pronunciation for translations
- **Copy to Clipboard**: One-click text copying
- **Save to Phrasebook**: Store useful phrases
- **Translation History**: Track all translations

### ✅ Phrasebook Management
- **Organized Collections**: Travel, Business, Daily, Academic
- **Search Functionality**: Quick phrase lookup
- **Favorites System**: Mark important phrases
- **Audio Practice**: Listen to phrase pronunciation
- **Export Options**: Download phrasebook data

### ✅ Sentence Builder
- **Word Categories**: Subject, Verb, Object, Time
- **Interactive Building**: Click-to-build sentences
- **Grammar Validation**: Real-time sentence checking
- **Suggestions**: Smart word recommendations
- **Practice Mode**: Learn sentence construction

## 🏗️ Component Structure

```
TranslationPage/
├── TranslationPage.jsx          # Main component
├── components/
│   ├── LanguageSelector.jsx    # Language dropdown
│   ├── TranslationBox.jsx      # Translation interface
│   ├── PhrasebookTab.jsx       # Phrasebook management
│   ├── HistoryTab.jsx          # Translation history
│   └── SentenceBuilder.jsx     # Sentence builder
├── modals/
│   ├── ImageOCRModal.jsx       # Image upload modal
│   └── DocumentModal.jsx       # Document translation modal
└── README.md                  # This documentation
```

## 🎨 Design Specifications

### Color Scheme
```css
Primary Blue: #3B82F6
Success Green: #22C55E
Background: #F9FAFB
Card White: #FFFFFF
Border Gray: #E5E7EB
Text Primary: #111827
Text Secondary: #6B7280
```

### Typography
```css
Heading: Plus Jakarta Sans, Bold, 32px
Subheading: Inter, Semibold, 20px
Body: Inter, Regular, 16px
Caption: Inter, Regular, 14px
```

### Spacing & Layout
```css
Card Padding: 24px
Section Gap: 32px
Input Height: 240px
Button Height: 44px
Border Radius: 12px (cards), 8px (buttons)
```

## 🔄 State Management

### Component State
```javascript
{
  activeTab: 'translate' | 'history' | 'phrasebook' | 'builder',
  sourceLanguage: 'en' | 'uz' | 'ru' | 'tr',
  targetLanguage: 'en' | 'uz' | 'ru' | 'tr',
  inputText: string,
  translatedText: string,
  isTranslating: boolean,
  alternativeTranslations: array,
  translationHistory: array,
  phrasebook: array,
  searchTerm: string,
  selectedCollection: string,
  showImageModal: boolean,
  showDocumentModal: boolean,
  copied: boolean,
  saved: boolean
}
```

## 📡 API Integration

### Translation API
```javascript
// Translate text
POST /api/v1/translation/translate/
{
  "text": "Hello world",
  "source": "en",
  "target": "uz"
}
Response: {
  "translation": "Salom dunyo",
  "alternatives": ["Assalomu dunyo"]
}

// Image OCR
POST /api/v1/translation/image-ocr/
FormData: { image: File }
Response: {
  "detected_text": "Hello world",
  "translation": "Salom dunyo"
}

// Save phrase
POST /api/v1/translation/save-phrase/
{
  "english": "Hello world",
  "uzbek": "Salom dunyo",
  "collection": "general"
}
```

## 🎯 User Interactions

### Translation Flow
1. User types or pastes text
2. Automatic translation after 500ms debounce
3. Display translation with alternatives
4. User can copy, listen, or save to phrasebook
5. Translation saved to history

### Phrasebook Management
1. Browse saved phrases by collection
2. Search phrases by keyword
3. Listen to pronunciation
4. Mark favorites
5. Practice with exercises

### Sentence Builder
1. User selects intent or topic
2. Choose words from categories
3. Build sentence interactively
4. Get real-time validation
5. Save correct sentences

## 🎭 Modal Interactions

### Image OCR Modal
- Drag & drop image upload
- File selection via button
- Image preview
- Text extraction and translation
- Error handling for unsupported formats

### Document Translation Modal
- File upload (PDF, DOCX, TXT)
- Language selection
- Progress tracking
- Download translated files
- Error handling

## 🔧 Technical Implementation

### Debounced Translation
```javascript
useEffect(() => {
  if (debounceTimer.current) {
    clearTimeout(debounceTimer.current);
  }
  
  if (inputText.trim()) {
    debounceTimer.current = setTimeout(() => {
      handleTranslate();
    }, 500);
  }
}, [inputText, sourceLanguage, targetLanguage]);
```

### Text-to-Speech
```javascript
const playAudio = (text) => {
  if ('speechSynthesis' in window) {
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = sourceLanguage === 'en' ? 'en-US' : 'uz-UZ';
    speechSynthesis.speak(utterance);
  }
};
```

### Clipboard API
```javascript
const copyToClipboard = async (text) => {
  try {
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  } catch (error) {
    console.error('Copy failed:', error);
  }
};
```

## 📱 Responsive Design

### Mobile (< 768px)
- Single column layout
- Stacked translation boxes
- Collapsible sidebar
- Touch-optimized buttons
- Mobile keyboard support

### Tablet (768px - 1024px)
- Two-column layout
- Optimized spacing
- Touch-friendly controls
- Adaptive font sizes

### Desktop (> 1024px)
- Full feature layout
- Three-column design
- Hover states
- Keyboard shortcuts
- Advanced features

## 🚀 Performance Optimizations

### Code Splitting
- Lazy loading of modals
- Dynamic imports for heavy components
- Optimized bundle size

### State Management
- Efficient state updates
- Memoized expensive calculations
- Optimized re-renders

### API Optimization
- Request debouncing
- Response caching
- Error boundary handling
- Loading states

## 🔍 Error Handling

### Translation Errors
- Network connectivity issues
- API rate limiting
- Invalid language pairs
- Character limit exceeded
- Service unavailable

### File Upload Errors
- Unsupported file formats
- File size limits
- Corrupted files
- Permission denied

### User Feedback
- Toast notifications
- Inline error messages
- Loading indicators
- Success confirmations

## 🧪 Testing

### Unit Tests
- Component rendering
- State management
- API integration
- Utility functions

### Integration Tests
- User workflows
- API interactions
- Modal behavior
- Responsive design

### E2E Tests
- Complete translation flow
- Phrasebook management
- File upload/download
- Cross-browser compatibility

## 📊 Analytics Tracking

### User Actions
- Translation requests
- Language preferences
- Feature usage
- Time spent on page
- Error rates

### Performance Metrics
- Translation speed
- API response times
- Page load times
- Interaction delays
- Memory usage

## 🔜 Accessibility

### WCAG 2.1 Compliance
- Semantic HTML structure
- ARIA labels and roles
- Keyboard navigation
- Screen reader support
- Color contrast ratios
- Focus management

### Keyboard Shortcuts
- Ctrl+Enter: Send message
- Ctrl+C: Copy text
- Ctrl+V: Paste text
- Escape: Close modals
- Tab: Navigate elements

## 🌍 Internationalization

### Supported Languages
- English (en)
- Uzbek (uz)
- Russian (ru)
- Turkish (tr)

### Localization
- Language detection
- RTL support planning
- Currency formatting
- Date/time formatting
- Number formatting

## 🔐 Security Considerations

### Data Protection
- Input sanitization
- XSS prevention
- CSRF protection
- Rate limiting
- Data encryption

### Privacy
- No data persistence in localStorage
- Secure API communication
- User consent for data usage
- GDPR compliance
- Data retention policies

## 🚀 Future Enhancements

### Planned Features
- Real-time collaborative translation
- Voice translation input
- Handwriting recognition
- Advanced AI translation
- Offline translation mode
- Translation accuracy scoring
- Cultural context awareness
- Professional translation services

### Technical Improvements
- WebSocket for real-time updates
- Service Worker for offline support
- WebAssembly for performance
- Progressive Web App (PWA)
- Cloud synchronization
- Advanced analytics dashboard

## 📚 Dependencies

### Core Dependencies
- React 18+
- React Router 6+
- Lucide React Icons
- Tailwind CSS

### External Services
- Translation API
- Text-to-Speech API
- OCR Service
- File Storage Service

## 🛠️ Development Setup

### Prerequisites
- Node.js 16+
- npm or yarn
- Modern web browser

### Installation
```bash
npm install
npm start
```

### Development Server
```bash
npm run dev
```

### Build Production
```bash
npm run build
```

## 📞 Support & Troubleshooting

### Common Issues
1. **Translation not working**: Check API connectivity
2. **File upload failing**: Verify file format and size
3. **Audio not playing**: Check browser compatibility
4. **Slow performance**: Check network connection
5. **Mobile issues**: Test on actual devices

### Debug Mode
- Enable console logging
- Check network requests
- Verify API responses
- Monitor component state

### Support Channels
- GitHub Issues
- Documentation
- Community Forums
- Email support
