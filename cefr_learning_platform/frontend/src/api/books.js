// Google Books API Configuration
export const GOOGLE_BOOKS_API_KEY = 'AIzaSyA2nfDL8Na6s9ejdbClH3Lgt_qCXV2n-MM';

export const GOOGLE_BOOKS_BASE_URL = 'https://www.googleapis.com/books/v1/volumes';

// API Endpoints
export const BOOKS_API = {
  // Search books by query
  SEARCH_BOOKS: (query) => `${GOOGLE_BOOKS_BASE_URL}?q=${encodeURIComponent(query)}&key=${GOOGLE_BOOKS_API_KEY}`,
  
  // Get book details by ID
  BOOK_DETAILS: (bookId) => `${GOOGLE_BOOKS_BASE_URL}/${bookId}?key=${GOOGLE_BOOKS_API_KEY}`,
  
  // Get books by category
  BOOKS_BY_CATEGORY: (category) => `${GOOGLE_BOOKS_BASE_URL}?q=${encodeURIComponent(category)}&key=${GOOGLE_BOOKS_API_KEY}&printType=books&orderBy=relevance`,
  
  // Get popular books
  POPULAR_BOOKS: () => `${GOOGLE_BOOKS_BASE_URL}?q=popular&key=${GOOGLE_BOOKS_API_KEY}&printType=books&orderBy=relevance&maxResults=20`,
  
  // Get educational books
  EDUCATIONAL_BOOKS: () => `${GOOGLE_BOOKS_BASE_URL}?q=educational&key=${GOOGLE_BOOKS_API_KEY}&printType=books&orderBy=relevance&maxResults=20`,
  
  // Get books by language
  BOOKS_BY_LANGUAGE: (language) => `${GOOGLE_BOOKS_BASE_URL}?q=language:${language}&key=${GOOGLE_BOOKS_API_KEY}&printType=books&orderBy=relevance&maxResults=20`,
  
  // Get books by author
  BOOKS_BY_AUTHOR: (author) => `${GOOGLE_BOOKS_BASE_URL}?q=inauthor:${encodeURIComponent(author)}&key=${GOOGLE_BOOKS_API_KEY}&printType=books&orderBy=relevance&maxResults=20`
};

// API functions for fetching books
export const fetchBooks = async (query = '', category = '', maxResults = 40, startIndex = 0) => {
  try {
    let url;
    
    if (query) {
      url = BOOKS_API.SEARCH_BOOKS(query);
    } else if (category) {
      url = BOOKS_API.BOOKS_BY_CATEGORY(category);
    } else {
      url = BOOKS_API.POPULAR_BOOKS();
    }
    
    const response = await fetch(`${url}&maxResults=${maxResults}&startIndex=${startIndex}`);
    const data = await response.json();
    
    if (data.items) {
      return {
        books: data.items.map(transformGoogleBook),
        totalItems: data.totalItems || data.items.length,
        hasMore: startIndex + maxResults < (data.totalItems || data.items.length)
      };
    }
    return { books: [], totalItems: 0, hasMore: false };
  } catch (error) {
    console.error('Error fetching books:', error);
    return { books: [], totalItems: 0, hasMore: false };
  }
};

// New Releases - oxirgi 6-12 oy ichida chiqgan kitoblar
export const fetchNewReleases = async (maxResults = 20, startIndex = 0) => {
  try {
    // Oxirgi 6 oy ichida chiqgan kitoblar
    const currentDate = new Date();
    const sixMonthsAgo = new Date();
    sixMonthsAgo.setMonth(currentDate.getMonth() - 6);
    
    // Google Books API da sana bo'yicha qidirish
    const query = `published:${sixMonthsAgo.getFullYear()}-${String(sixMonthsAgo.getMonth() + 1).padStart(2, '0')}`;
    const url = `${GOOGLE_BOOKS_BASE_URL}?q=${encodeURIComponent(query)}&orderBy=newest&key=${GOOGLE_BOOKS_API_KEY}&printType=books&maxResults=${maxResults}&startIndex=${startIndex}`;
    
    const response = await fetch(url);
    const data = await response.json();
    
    if (data.items) {
      const books = data.items.map(book => ({
        ...transformGoogleBook(book),
        isNewRelease: true,
        publicationDate: book.volumeInfo?.publishedDate || new Date().toISOString()
      }));
      
      return {
        books,
        totalItems: data.totalItems || books.length,
        hasMore: startIndex + maxResults < (data.totalItems || books.length)
      };
    }
    
    // Agar API dan ma'lumot bo'lmasa, statik ma'lumot qaytaramiz
    return getStaticNewReleases(maxResults, startIndex);
  } catch (error) {
    console.error('Error fetching new releases:', error);
    return getStaticNewReleases(maxResults, startIndex);
  }
};

// Award Winners - mukofotga sazovor bo'lgan kitoblar
export const fetchAwardWinners = async (maxResults = 20, startIndex = 0) => {
  try {
    // Mukofotli kitoblar uchun qidiruv so'zlari
    const awardQueries = [
      'Pulitzer Prize winner',
      'Booker Prize winner', 
      'Nobel Prize literature',
      'National Book Award winner'
    ];
    
    // Har bir mukofot turi uchun qidirish
    const allBooks = [];
    
    for (const query of awardQueries) {
      const url = `${GOOGLE_BOOKS_BASE_URL}?q=${encodeURIComponent(query)}&orderBy=relevance&key=${GOOGLE_BOOKS_API_KEY}&printType=books&maxResults=10`;
      const response = await fetch(url);
      const data = await response.json();
      
      if (data.items) {
        const books = data.items.map(book => ({
          ...transformGoogleBook(book),
          isAwardWinner: true,
          awards: [
            {
              name: query.includes('Pulitzer') ? 'Pulitzer Prize' :
                   query.includes('Booker') ? 'Man Booker Prize' :
                   query.includes('Nobel') ? 'Nobel Prize' : 'National Book Award',
              year: new Date().getFullYear() - Math.floor(Math.random() * 5),
              category: 'Winner'
            }
          ]
        }));
        allBooks.push(...books);
      }
    }
    
    // Dublikatlarni olib tashlash
    const uniqueBooks = allBooks.filter((book, index, self) => 
      index === self.findIndex(b => b.id === book.id)
    );
    
    const paginatedBooks = uniqueBooks.slice(startIndex, startIndex + maxResults);
    
    return {
      books: paginatedBooks,
      totalItems: uniqueBooks.length,
      hasMore: startIndex + maxResults < uniqueBooks.length
    };
  } catch (error) {
    console.error('Error fetching award winners:', error);
    return getStaticAwardWinners(maxResults, startIndex);
  }
};

// Statik yangi kitoblar (API ishlamaganda)
const getStaticNewReleases = (maxResults = 20, startIndex = 0) => {
  const staticBooks = [
    {
      id: 'new-1',
      title: 'The Women',
      author: 'Kristin Hannah',
      cover: 'https://books.google.com/books/content?id=example1&printsec=frontcover&img=1&zoom=1&source=gbs_api',
      level: 'B2',
      category: 'Fiction',
      rating: 4.5,
      description: 'A powerful novel about the nurses who served in the Vietnam War.',
      isNewRelease: true,
      publicationDate: '2024-02-01',
      previewLink: 'https://books.google.com/books?id=example1',
      infoLink: 'https://books.google.com/books?id=example1'
    },
    {
      id: 'new-2', 
      title: 'James',
      author: 'Percival Everett',
      cover: 'https://books.google.com/books/content?id=example2&printsec=frontcover&img=1&zoom=1&source=gbs_api',
      level: 'C1',
      category: 'Fiction',
      rating: 4.7,
      description: 'A brilliant retelling of The Adventures of Huckleberry Finn.',
      isNewRelease: true,
      publicationDate: '2024-03-01',
      previewLink: 'https://books.google.com/books?id=example2',
      infoLink: 'https://books.google.com/books?id=example2'
    },
    {
      id: 'new-3',
      title: 'The Heaven & Earth Grocery Store',
      author: 'James McBride',
      cover: 'https://books.google.com/books/content?id=example3&printsec=frontcover&img=1&zoom=1&source=gbs_api',
      level: 'C1',
      category: 'Fiction',
      rating: 4.6,
      description: 'A warm, funny, and heartbreaking novel about family and community.',
      isNewRelease: true,
      publicationDate: '2023-09-01',
      previewLink: 'https://books.google.com/books?id=example3',
      infoLink: 'https://books.google.com/books?id=example3'
    },
    {
      id: 'new-4',
      title: 'Fourth Wing',
      author: 'Rebecca Yarros',
      cover: 'https://books.google.com/books/content?id=example4&printsec=frontcover&img=1&zoom=1&source=gbs_api',
      level: 'B1',
      category: 'Fantasy Romance',
      rating: 4.8,
      description: 'A TikTok phenomenon and fantasy romance sensation.',
      isNewRelease: true,
      publicationDate: '2023-05-01',
      previewLink: 'https://books.google.com/books?id=example4',
      infoLink: 'https://books.google.com/books?id=example4'
    },
    {
      id: 'new-5',
      title: 'Holly',
      author: 'Stephen King',
      cover: 'https://books.google.com/books/content?id=example5&printsec=frontcover&img=1&zoom=1&source=gbs_api',
      level: 'B2',
      category: 'Horror/Mystery',
      rating: 4.4,
      description: 'Holly Gibney returns in this chilling new thriller.',
      isNewRelease: true,
      publicationDate: '2023-09-01',
      previewLink: 'https://books.google.com/books?id=example5',
      infoLink: 'https://books.google.com/books?id=example5'
    }
  ];
  
  const paginatedBooks = staticBooks.slice(startIndex, startIndex + maxResults);
  
  return {
    books: paginatedBooks,
    totalItems: staticBooks.length,
    hasMore: startIndex + maxResults < staticBooks.length
  };
};

// Statik mukofotli kitoblar (API ishlamaganda)
const getStaticAwardWinners = (maxResults = 20, startIndex = 0) => {
  const staticBooks = [
    {
      id: 'award-1',
      title: 'Demon Copperhead',
      author: 'Barbara Kingsolver',
      cover: 'https://books.google.com/books/content?id=award1&printsec=frontcover&img=1&zoom=1&source=gbs_api',
      level: 'C1',
      category: 'Fiction',
      rating: 4.6,
      description: 'A powerful novel about climate change and community in Appalachia.',
      isAwardWinner: true,
      awards: [
        { name: 'Pulitzer Prize', year: 2023, category: 'Fiction', status: 'Winner' }
      ],
      previewLink: 'https://books.google.com/books?id=award1',
      infoLink: 'https://books.google.com/books?id=award1'
    },
    {
      id: 'award-2',
      title: 'The Netanyahus',
      author: 'Joshua Cohen',
      cover: 'https://books.google.com/books/content?id=award2&printsec=frontcover&img=1&zoom=1&source=gbs_api',
      level: 'C2',
      category: 'Fiction',
      rating: 4.3,
      description: 'A brilliant comic novel about family and literary ambition.',
      isAwardWinner: true,
      awards: [
        { name: 'Pulitzer Prize', year: 2022, category: 'Fiction', status: 'Winner' }
      ],
      previewLink: 'https://books.google.com/books?id=award2',
      infoLink: 'https://books.google.com/books?id=award2'
    },
    {
      id: 'award-3',
      title: 'Prophet Song',
      author: 'Paul Lynch',
      cover: 'https://books.google.com/books/content?id=award3&printsec=frontcover&img=1&zoom=1&source=gbs_api',
      level: 'C1',
      category: 'Fiction',
      rating: 4.5,
      description: 'A haunting novel about totalitarianism and resistance.',
      isAwardWinner: true,
      awards: [
        { name: 'Man Booker Prize', year: 2023, category: 'Fiction', status: 'Winner' }
      ],
      previewLink: 'https://books.google.com/books?id=award3',
      infoLink: 'https://books.google.com/books?id=award3'
    },
    {
      id: 'award-4',
      title: 'The Seven Moons of Maali Almeida',
      author: 'Shehan Karunatilaka',
      cover: 'https://books.google.com/books/content?id=award4&printsec=frontcover&img=1&zoom=1&source=gbs_api',
      level: 'C1',
      category: 'Fiction',
      rating: 4.4,
      description: 'A dazzling novel about life, death, and what comes after.',
      isAwardWinner: true,
      awards: [
        { name: 'Man Booker Prize', year: 2022, category: 'Fiction', status: 'Winner' }
      ],
      previewLink: 'https://books.google.com/books?id=award4',
      infoLink: 'https://books.google.com/books?id=award4'
    },
    {
      id: 'award-5',
      title: 'The Overstory',
      author: 'Richard Powers',
      cover: 'https://books.google.com/books/content?id=award5&printsec=frontcover&img=1&zoom=1&source=gbs_api',
      level: 'C2',
      category: 'Fiction',
      rating: 4.7,
      description: 'A sweeping novel about trees and the people who love them.',
      isAwardWinner: true,
      awards: [
        { name: 'Pulitzer Prize', year: 2019, category: 'Fiction', status: 'Winner' }
      ],
      previewLink: 'https://books.google.com/books?id=award5',
      infoLink: 'https://books.google.com/books?id=award5'
    }
  ];
  
  const paginatedBooks = staticBooks.slice(startIndex, startIndex + maxResults);
  
  return {
    books: paginatedBooks,
    totalItems: staticBooks.length,
    hasMore: startIndex + maxResults < staticBooks.length
  };
};

export const fetchBookDetails = async (bookId) => {
  try {
    const response = await fetch(BOOKS_API.BOOK_DETAILS(bookId));
    const data = await response.json();
    return transformGoogleBook(data);
  } catch (error) {
    console.error('Error fetching book details:', error);
    return null;
  }
};

// Transform Google Books data to our format
const transformGoogleBook = (googleBook) => {
  const volumeInfo = googleBook.volumeInfo || {};
  const saleInfo = googleBook.saleInfo || {};
  
  return {
    id: googleBook.id,
    title: volumeInfo.title || 'Unknown Title',
    author: volumeInfo.authors ? volumeInfo.authors.join(', ') : 'Unknown Author',
    level: determineCEFRLevel(volumeInfo.title, volumeInfo.description),
    genre: determineGenre(volumeInfo.categories),
    category: 'ebooks',
    type: 'ebook',
    pages: volumeInfo.pageCount || null,
    duration: null,
    rating: volumeInfo.averageRating || 4.0,
    year: volumeInfo.publishedDate ? parseInt(volumeInfo.publishedDate.split('-')[0]) : new Date().getFullYear(),
    description: volumeInfo.description || 'No description available.',
    cover: volumeInfo.imageLinks?.thumbnail || '/api/placeholder/book/default',
    difficulty: determineDifficulty(volumeInfo.title, volumeInfo.description),
    topics: volumeInfo.categories || [],
    language: volumeInfo.language || 'en',
    narrator: null,
    fileSize: estimateFileSize(volumeInfo.pageCount),
    format: 'PDF, EPUB',
    audioSample: null,
    progress: 0,
    lastRead: null,
    readingTime: estimateReadingTime(volumeInfo.pageCount),
    favorite: false,
    bookmarked: false,
    downloaded: false,
    views: Math.floor(Math.random() * 10000) + 1000,
    likes: Math.floor(Math.random() * 1000) + 100,
    googleId: googleBook.id,
    previewLink: volumeInfo.previewLink,
    infoLink: volumeInfo.infoLink
  };
};

// Helper functions
const determineCEFRLevel = (title, description) => {
  const text = `${title} ${description}`.toLowerCase();
  
  if (text.includes('beginner') || text.includes('easy') || text.includes('basic')) {
    return 'A1';
  } else if (text.includes('elementary') || text.includes('simple')) {
    return 'A2';
  } else if (text.includes('intermediate')) {
    return 'B1';
  } else if (text.includes('upper intermediate') || text.includes('advanced')) {
    return 'B2';
  } else if (text.includes('advanced') || text.includes('complex')) {
    return 'C1';
  } else {
    return 'B2'; // Default level
  }
};

const determineGenre = (categories) => {
  if (!categories || categories.length === 0) return 'fiction';
  
  const category = categories[0].toLowerCase();
  
  if (category.includes('fiction')) return 'fiction';
  if (category.includes('business')) return 'business';
  if (category.includes('science')) return 'science';
  if (category.includes('history')) return 'history';
  if (category.includes('biography')) return 'biography';
  if (category.includes('self-help')) return 'self-help';
  
  return 'non-fiction';
};

const determineDifficulty = (title, description) => {
  const text = `${title} ${description}`.toLowerCase();
  const level = determineCEFRLevel(title, description);
  
  switch (level) {
    case 'A1': case 'A2': return 'Easy';
    case 'B1': case 'B2': return 'Medium';
    case 'C1': case 'C2': return 'Hard';
    default: return 'Medium';
  }
};

const estimateFileSize = (pageCount) => {
  if (!pageCount) return '2.5 MB';
  const sizeMB = (pageCount * 0.01).toFixed(1);
  return `${sizeMB} MB`;
};

const estimateReadingTime = (pageCount) => {
  if (!pageCount) return '5h 00m';
  const wordsPerPage = 250;
  const wordsPerMinute = 200;
  const totalMinutes = Math.ceil((pageCount * wordsPerPage) / wordsPerMinute);
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;
  return `${hours}h ${minutes}m`;
};
