import React, { useState, useEffect, useRef, useMemo } from 'react'

// Performance optimization hooks and utilities

// Lazy loading component for heavy components
export const useLazyLoad = (importFunc, dependencies = []) => {
  const [component, setComponent] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    importFunc().then((module) => {
      setComponent(() => module.default)
      setLoading(false)
    })
  }, dependencies)

  return { component: component, loading }
}

// Virtual scrolling hook for long lists
export const useVirtualScroll = (items, itemHeight, containerHeight) => {
  const [scrollTop, setScrollTop] = useState(0)
  const [containerRef, setContainerRef] = useState(null)

  const visibleItems = useMemo(() => {
    if (!containerRef) return []
    
    const startIndex = Math.floor(scrollTop / itemHeight)
    const endIndex = Math.min(
      startIndex + Math.ceil(containerHeight / itemHeight) + 1,
      items.length - 1
    )
    
    return items.slice(startIndex, endIndex + 1).map((item, index) => ({
      ...item,
      index: startIndex + index,
      top: (startIndex + index) * itemHeight
    }))
  }, [items, itemHeight, containerHeight, scrollTop])

  const handleScroll = (e) => {
    setScrollTop(e.target.scrollTop)
  }

  return {
    visibleItems,
    containerRef: (ref) => {
      setContainerRef(ref.current)
      if (ref) {
        ref.addEventListener('scroll', handleScroll)
      }
    }
  }
}

// Image lazy loading with intersection observer
export const useLazyImage = (src, placeholder = '/placeholder.jpg') => {
  const [imageSrc, setImageSrc] = useState(placeholder)
  const [imageRef, setImageRef] = useState(null)
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const img = new Image()
            img.onload = () => {
              setImageSrc(src)
              setIsLoaded(true)
            }
            img.src = src
          }
        })
      },
      { threshold: 0.1 }
    )

    if (imageRef) {
      observer.observe(imageRef)
    }

    return () => {
      if (imageRef) {
        observer.unobserve(imageRef)
      }
    }
  }, [src])

  return { imageSrc, imageRef, isLoaded }
}

// Debounce hook for search and API calls
export const useDebounce = (value, delay) => {
  const [debouncedValue, setDebouncedValue] = useState(value)

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value)
    }, delay)

    return () => clearTimeout(handler)
  }, [value, delay])

  return debouncedValue
}

// Infinite scroll hook
export const useInfiniteScroll = (fetchFunction, dependencies = []) => {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(false)
  const [hasMore, setHasMore] = useState(true)
  const [page, setPage] = useState(1)

  const loadMore = async () => {
    if (loading || !hasMore) return

    setLoading(true)
    try {
      const newItems = await fetchFunction(page)
      setItems(prev => [...prev, ...newItems])
      setPage(prev => prev + 1)
      setHasMore(newItems.length > 0)
    } catch (error) {
      console.error('Error loading more items:', error)
    } finally {
      setLoading(false)
    }
  }

  return { items, loading, hasMore, loadMore, page }
}

// Performance monitoring hook
export const usePerformanceMonitor = () => {
  const [metrics, setMetrics] = useState({
    renderTime: 0,
    componentMountTime: 0,
    interactionTime: 0
  })

  const measurePerformance = (name) => {
    const startTime = performance.now()
    
    return {
      end: () => {
        const endTime = performance.now()
        const duration = endTime - startTime
        
        setMetrics(prev => ({
          ...prev,
          [name]: duration
        }))
        
        return duration
      }
    }
  }

  return { metrics, measurePerformance }
}

// Memoized image component with lazy loading
export const OptimizedImage = ({ 
  src, 
  alt, 
  className, 
  placeholder = '/placeholder.jpg',
  loading = 'lazy',
  ...props 
}) => {
  const { imageSrc, imageRef, isLoaded } = useLazyImage(src, placeholder)

  return (
    <div
      ref={imageRef}
      className={`relative overflow-hidden ${className}`}
      {...props}
    >
      <img
        src={imageSrc}
        alt={alt}
        loading={loading}
        className={`w-full h-full object-cover transition-opacity duration-300 ${
          isLoaded ? 'opacity-100' : 'opacity-0'
        }`}
      />
      {!isLoaded && (
        <div className="absolute inset-0 bg-gray-200 animate-pulse" />
      )}
    </div>
  )
}

// Virtual list component for large datasets
export const VirtualList = ({ 
  items, 
  itemHeight = 50, 
  containerHeight = 400,
  renderItem,
  className = '',
  ...props 
}) => {
  const { visibleItems, containerRef } = useVirtualScroll(
    items,
    itemHeight,
    containerHeight
  )

  return (
    <div
      ref={containerRef}
      className={`overflow-auto ${className}`}
      style={{ height: containerHeight }}
      {...props}
    >
      <div style={{ height: items.length * itemHeight, position: 'relative' }}>
        {visibleItems.map((item) => (
          <div
            key={item.id || item.index}
            style={{
              position: 'absolute',
              top: item.top,
              left: 0,
              right: 0,
              height: itemHeight
            }}
          >
            {renderItem(item)}
          </div>
        ))}
      </div>
    </div>
  )
}

// Optimized pagination component
export const OptimizedPagination = ({
  currentPage,
  totalPages,
  onPageChange,
  maxVisiblePages = 5,
  className = '',
  ...props
}) => {
  const [visiblePages, setVisiblePages] = useState([])

  useEffect(() => {
    const pages = []
    const halfVisible = Math.floor(maxVisiblePages / 2)
    
    let startPage = Math.max(1, currentPage - halfVisible)
    let endPage = Math.min(totalPages, currentPage + halfVisible)
    
    if (currentPage <= halfVisible) {
      endPage = Math.min(totalPages, maxVisiblePages)
    }
    
    if (currentPage > totalPages - halfVisible) {
      startPage = Math.max(1, totalPages - maxVisiblePages + 1)
    }
    
    for (let i = startPage; i <= endPage; i++) {
      pages.push(i)
    }
    
    setVisiblePages(pages)
  }, [currentPage, totalPages, maxVisiblePages])

  return (
    <div className={`flex items-center justify-center space-x-2 ${className}`} {...props}>
      {/* Previous button */}
      <button
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        className="px-3 py-1 rounded-lg bg-gray-200 hover:bg-gray-300 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        Previous
      </button>
      
      {/* Page numbers */}
      {visiblePages.map((page) => (
        <button
          key={page}
          onClick={() => onPageChange(page)}
          className={`px-3 py-1 rounded-lg ${
            page === currentPage
              ? 'bg-primary-500 text-white'
              : 'bg-gray-200 hover:bg-gray-300'
          }`}
        >
          {page}
        </button>
      ))}
      
      {/* Next button */}
      <button
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        className="px-3 py-1 rounded-lg bg-gray-200 hover:bg-gray-300 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        Next
      </button>
    </div>
  )
}

// Skeleton loading component
export const Skeleton = ({ 
  className = '', 
  width = 'w-full', 
  height = 'h-4',
  ...props 
}) => {
  return (
    <div
      className={`animate-pulse rounded-lg bg-gray-300 ${width} ${height} ${className}`}
      {...props}
    />
  )
}

// Optimized card component with lazy loading
export const OptimizedCard = ({ 
  children, 
  className = '',
  loading = false,
  ...props 
}) => {
  if (loading) {
    return (
      <div className={`bg-white rounded-lg shadow-sm p-4 ${className}`} {...props}>
        <Skeleton className="h-4 w-3/4 mb-2" />
        <Skeleton className="h-3 w-full mb-2" />
        <Skeleton className="h-3 w-2/3" />
      </div>
    )
  }

  return (
    <div className={`bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow duration-200 ${className}`} {...props}>
      {children}
    </div>
  )
}

// Performance-optimized search component
export const OptimizedSearch = ({ 
  onSearch, 
  placeholder = 'Search...',
  className = '',
  debounceMs = 300,
  ...props 
}) => {
  const [query, setQuery] = useState('')
  const debouncedQuery = useDebounce(query, debounceMs)

  useEffect(() => {
    if (debouncedQuery) {
      onSearch(debouncedQuery)
    }
  }, [debouncedQuery, onSearch])

  return (
    <div className={`relative ${className}`} {...props}>
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder={placeholder}
        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
      />
      <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
        <svg
          className="w-5 h-5 text-gray-400"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
          />
        </svg>
      </div>
    </div>
  )
}

// Accessibility utilities
export const useA11y = () => {
  const announceToScreenReader = (message) => {
    const announcement = document.createElement('div')
    announcement.setAttribute('aria-live', 'polite')
    announcement.setAttribute('aria-atomic', 'true')
    announcement.className = 'sr-only'
    announcement.textContent = message
    document.body.appendChild(announcement)
    
    setTimeout(() => {
      document.body.removeChild(announcement)
    }, 1000)
  }

  const focusTrap = (element) => {
    const focusableElements = element.querySelectorAll(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    )
    
    const firstElement = focusableElements[0]
    const lastElement = focusableElements[focusableElements.length - 1]
    
    const handleTabKey = (e) => {
      if (e.key === 'Tab') {
        if (e.shiftKey) {
          if (document.activeElement === firstElement) {
            lastElement.focus()
            e.preventDefault()
          }
        } else {
          if (document.activeElement === lastElement) {
            firstElement.focus()
            e.preventDefault()
          }
        }
      }
    }
    
    element.addEventListener('keydown', handleTabKey)
    firstElement?.focus()
    
    return () => {
      element.removeEventListener('keydown', handleTabKey)
    }
  }

  return { announceToScreenReader, focusTrap }
}

// Keyboard navigation hook
export const useKeyboardNavigation = (items, onSelect) => {
  const [selectedIndex, setSelectedIndex] = useState(-1)
  const [isOpen, setIsOpen] = useState(false)

  const handleKeyDown = (e) => {
    if (!isOpen) return

    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault()
        setSelectedIndex((prev) => (prev + 1) % items.length)
        break
      case 'ArrowUp':
        e.preventDefault()
        setSelectedIndex((prev) => (prev - 1 + items.length) % items.length)
        break
      case 'Enter':
        e.preventDefault()
        if (selectedIndex >= 0 && items[selectedIndex]) {
          onSelect(items[selectedIndex])
        }
        break
      case 'Escape':
        e.preventDefault()
        setIsOpen(false)
        setSelectedIndex(-1)
        break
    }
  }

  useEffect(() => {
    if (isOpen) {
      document.addEventListener('keydown', handleKeyDown)
    }
    
    return () => {
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [isOpen, items, selectedIndex, handleKeyDown])

  return {
    selectedIndex,
    setSelectedIndex,
    isOpen,
    setIsOpen,
    handleKeyDown
  }
}
