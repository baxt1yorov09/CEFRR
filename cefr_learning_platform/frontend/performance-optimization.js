// Performance Optimization Utilities
// CEFR English Learning Platform

// Lazy loading for images
export const lazyLoadImage = (imgElement, src) => {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const img = entry.target;
        img.src = src;
        img.classList.remove('lazy');
        observer.unobserve(img);
      }
    });
  });

  imgElement.classList.add('lazy');
  observer.observe(imgElement);
};

// Debounce function for search and API calls
export const debounce = (func, wait) => {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
};

// Throttle function for scroll events
export const throttle = (func, limit) => {
  let inThrottle;
  return function() {
    const args = arguments;
    const context = this;
    if (!inThrottle) {
      func.apply(context, args);
      inThrottle = true;
      setTimeout(() => inThrottle = false, limit);
    }
  };
};

// Preload critical resources
export const preloadCriticalResources = () => {
  const criticalResources = [
    '/api/v1/user/profile',
    '/api/v1/lessons/recommended',
    '/api/v1/progress/stats'
  ];

  criticalResources.forEach(url => {
    const link = document.createElement('link');
    link.rel = 'preload';
    link.as = 'fetch';
    link.href = url;
    document.head.appendChild(link);
  });
};

// Service Worker registration for PWA
export const registerServiceWorker = () => {
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('/sw.js')
        .then(registration => {
          console.log('SW registered: ', registration);
        })
        .catch(registrationError => {
          console.log('SW registration failed: ', registrationError);
        });
    });
  }
};

// Cache API responses
export const cacheApiResponse = async (url, data) => {
  if ('caches' in window) {
    try {
      const cache = await caches.open('cefr-api-cache');
      const response = new Response(JSON.stringify(data), {
        headers: { 'Content-Type': 'application/json' }
      });
      await cache.put(url, response);
    } catch (error) {
      console.log('Cache API failed:', error);
    }
  }
};

// Get cached API response
export const getCachedApiResponse = async (url) => {
  if ('caches' in window) {
    try {
      const cache = await caches.open('cefr-api-cache');
      const response = await cache.match(url);
      if (response) {
        return await response.json();
      }
    } catch (error) {
      console.log('Cache retrieval failed:', error);
    }
  }
  return null;
};

// Performance monitoring
export const measurePerformance = (name, fn) => {
  return async (...args) => {
    const start = performance.now();
    const result = await fn(...args);
    const end = performance.now();
    console.log(`${name} took ${end - start} milliseconds`);
    return result;
  };
};

// Memory usage monitoring
export const monitorMemoryUsage = () => {
  if ('memory' in performance) {
    const memory = performance.memory;
    const used = (memory.usedJSHeapSize / 1048576).toFixed(2);
    const total = (memory.totalJSHeapSize / 1048576).toFixed(2);
    console.log(`Memory Usage: ${used}MB / ${total}MB`);
  }
};

// Optimize images for different screen sizes
export const getOptimizedImageUrl = (baseUrl, width, height) => {
  // This would integrate with your image CDN/service
  return `${baseUrl}?w=${width}&h=${height}&format=webp&quality=80`;
};

// Bundle size analyzer
export const analyzeBundleSize = () => {
  if (process.env.NODE_ENV === 'development') {
    const observer = new PerformanceObserver((list) => {
      list.getEntries().forEach((entry) => {
        if (entry.entryType === 'resource') {
          console.log(`${entry.name}: ${entry.transferSize} bytes`);
        }
      });
    });
    observer.observe({ entryTypes: ['resource'] });
  }
};

// Critical CSS inlining helper
export const inlineCriticalCSS = (css) => {
  const style = document.createElement('style');
  style.textContent = css;
  document.head.appendChild(style);
};

// Font loading optimization
export const optimizeFontLoading = () => {
  const fontDisplay = 'swap';
  const link = document.createElement('link');
  link.rel = 'preload';
  link.as = 'font';
  link.type = 'font/woff2';
  link.crossOrigin = 'anonymous';
  link.href = '/fonts/inter-v12-latin-regular.woff2';
  document.head.appendChild(link);
};

// Reduce motion for accessibility
export const reduceMotion = () => {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  return prefersReducedMotion.matches;
};

// Dark mode detection
export const detectDarkMode = () => {
  return window.matchMedia('(prefers-color-scheme: dark)').matches;
};

// Network status monitoring
export const monitorNetworkStatus = () => {
  const updateOnlineStatus = () => {
    const isOnline = navigator.onLine;
    document.body.classList.toggle('offline', !isOnline);
    
    // Show offline notification
    if (!isOnline) {
      console.log('You are offline. Some features may not work.');
    }
  };

  window.addEventListener('online', updateOnlineStatus);
  window.addEventListener('offline', updateOnlineStatus);
  
  return navigator.onLine;
};

// Virtual scrolling for large lists
export const createVirtualScroll = (container, itemHeight, renderItem) => {
  let scrollTop = 0;
  let containerHeight = 0;
  let items = [];
  
  const updateVisibleItems = () => {
    const startIndex = Math.floor(scrollTop / itemHeight);
    const endIndex = Math.min(
      startIndex + Math.ceil(containerHeight / itemHeight) + 1,
      items.length
    );
    
    // Render only visible items
    const fragment = document.createDocumentFragment();
    for (let i = startIndex; i < endIndex; i++) {
      const item = renderItem(items[i], i);
      item.style.position = 'absolute';
      item.style.top = `${i * itemHeight}px`;
      fragment.appendChild(item);
    }
    
    container.innerHTML = '';
    container.appendChild(fragment);
  };
  
  const scrollHandler = throttle(() => {
    scrollTop = container.scrollTop;
    updateVisibleItems();
  }, 16);
  
  container.addEventListener('scroll', scrollHandler);
  
  return {
    setItems: (newItems) => {
      items = newItems;
      containerHeight = container.clientHeight;
      updateVisibleItems();
    },
    destroy: () => {
      container.removeEventListener('scroll', scrollHandler);
    }
  };
};

// Image compression utility
export const compressImage = (file, quality = 0.8) => {
  return new Promise((resolve) => {
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    const img = new Image();
    
    img.onload = () => {
      canvas.width = img.width;
      canvas.height = img.height;
      ctx.drawImage(img, 0, 0);
      
      canvas.toBlob(resolve, 'image/jpeg', quality);
    };
    
    img.src = URL.createObjectURL(file);
  });
};

// Export all utilities
export default {
  lazyLoadImage,
  debounce,
  throttle,
  preloadCriticalResources,
  registerServiceWorker,
  cacheApiResponse,
  getCachedApiResponse,
  measurePerformance,
  monitorMemoryUsage,
  getOptimizedImageUrl,
  analyzeBundleSize,
  inlineCriticalCSS,
  optimizeFontLoading,
  reduceMotion,
  detectDarkMode,
  monitorNetworkStatus,
  createVirtualScroll,
  compressImage
};
