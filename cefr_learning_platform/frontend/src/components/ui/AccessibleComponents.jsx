import React, { useRef, useEffect, useState } from 'react'
import { ChevronDown, ChevronRight, Check, X } from 'lucide-react'

// Accessible Dropdown Component
export const AccessibleDropdown = ({ 
  trigger, 
  children, 
  className = '',
  ...props 
}) => {
  const [isOpen, setIsOpen] = useState(false)
  const [focusedIndex, setFocusedIndex] = useState(-1)
  const dropdownRef = useRef(null)
  const triggerRef = useRef(null)
  const itemsRef = useRef([])

  const items = React.Children.toArray(children)

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (!isOpen) return

      switch (event.key) {
        case 'ArrowDown':
          event.preventDefault()
          setFocusedIndex((prev) => 
            prev < items.length - 1 ? prev + 1 : prev
          )
          break
        case 'ArrowUp':
          event.preventDefault()
          setFocusedIndex((prev) => 
            prev > 0 ? prev - 1 : items.length - 1
          )
          break
        case 'Enter':
        case ' ':
          event.preventDefault()
          if (focusedIndex >= 0 && items[focusedIndex]) {
            const item = items[focusedIndex]
            if (item.props.onClick) {
              item.props.onClick()
            }
          }
          break
        case 'Escape':
          event.preventDefault()
          setIsOpen(false)
          triggerRef.current?.focus()
          break
      }
    }

    const dropdownElement = dropdownRef.current
    if (dropdownElement) {
      dropdownElement.addEventListener('keydown', handleKeyDown)
    }

    return () => {
      if (dropdownElement) {
        dropdownElement.removeEventListener('keydown', handleKeyDown)
      }
    }
  }, [isOpen, focusedIndex, items])

  const handleClickOutside = (event) => {
    if (
      dropdownRef.current &&
      !dropdownRef.current.contains(event.target) &&
      !triggerRef.current.contains(event.target)
    ) {
      setIsOpen(false)
    }
  }

  useEffect(() => {
    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside)
    }
    
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [isOpen])

  const handleTriggerClick = () => {
    setIsOpen(!isOpen)
    if (!isOpen) {
      setTimeout(() => {
        setFocusedIndex(0)
      }, 100)
    }
  }

  const handleTriggerKeyDown = (event) => {
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp' || event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      setIsOpen(true)
      setTimeout(() => {
        setFocusedIndex(0)
      }, 100)
    }
  }

  const handleItemKeyDown = (index, event) => {
    switch (event.key) {
      case 'ArrowDown':
        event.preventDefault()
        setFocusedIndex((prev) => 
          prev < items.length - 1 ? prev + 1 : prev
        )
        break
      case 'ArrowUp':
        event.preventDefault()
        setFocusedIndex((prev) => 
          prev > 0 ? prev - 1 : items.length - 1
        )
        break
      case 'Enter':
      case ' ':
        event.preventDefault()
        const item = items[index]
        if (item.props.onClick) {
          item.props.onClick()
        }
        break
      case 'Escape':
        event.preventDefault()
        setIsOpen(false)
        triggerRef.current?.focus()
        break
    }
  }

  return (
    <div className={`relative ${className}`} {...props}>
      {/* Trigger */}
      <button
        ref={triggerRef}
        onClick={handleTriggerClick}
        onKeyDown={handleTriggerKeyDown}
        aria-expanded={isOpen}
        aria-haspopup="listbox"
        className="flex items-center justify-between w-full px-4 py-2 text-left bg-white border border-gray-300 rounded-lg shadow-sm hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-primary-500"
      >
        {trigger}
        <ChevronDown
          className={`w-4 h-4 transition-transform duration-200 ${
            isOpen ? 'transform rotate-180' : ''
          }`}
          aria-hidden="true"
        />
      </button>

      {/* Dropdown Menu */}
      {isOpen && (
        <div
          ref={dropdownRef}
          role="listbox"
          className="absolute z-10 w-full mt-1 bg-white border border-gray-300 rounded-lg shadow-lg"
        >
          <div className="py-1">
            {React.Children.map(children, (child, index) => {
              const isActive = index === focusedIndex
              return React.cloneElement(child, {
                key: child.key,
                ref: (el) => {
                  if (el) {
                    itemsRef.current[index] = el
                  }
                },
                role: 'option',
                'aria-selected': isActive,
                className: `px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 cursor-pointer ${
                  isActive ? 'bg-primary-100 text-primary-700' : ''
                }`,
                onKeyDown: (e) => handleItemKeyDown(index, e),
                tabIndex: isActive ? 0 : -1
              })
            })}
          </div>
        </div>
      )}
    </div>
  )
}

// Accessible Modal Component
export const AccessibleModal = ({ 
  isOpen, 
  onClose, 
  title, 
  children, 
  className = '',
  closeOnOverlayClick = true,
  ...props 
}) => {
  const modalRef = useRef(null)
  const previousFocusRef = useRef(null)
  const focusableElementsRef = useRef([])

  useEffect(() => {
    if (isOpen) {
      previousFocusRef.current = document.activeElement
      modalRef.current?.focus()
      
      // Get all focusable elements
      const focusableElements = modalRef.current?.querySelectorAll(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
      )
      focusableElementsRef.current = Array.from(focusableElements || [])
      
      const handleKeyDown = (event) => {
        if (event.key === 'Escape') {
          onClose()
        }
      }
      
      modalRef.current?.addEventListener('keydown', handleKeyDown)
      
      return () => {
        modalRef.current?.removeEventListener('keydown', handleKeyDown)
        if (previousFocusRef.current) {
          previousFocusRef.current.focus()
        }
      }
    }
  }, [isOpen, onClose])

  const handleOverlayClick = (event) => {
    if (closeOnOverlayClick && event.target === modalRef.current) {
      onClose()
    }
  }

  const handleModalClick = (event) => {
    event.stopPropagation()
  }

  return isOpen ? (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Overlay */}
      <div
        className="absolute inset-0 bg-black bg-opacity-50"
        onClick={handleOverlayClick}
        aria-hidden="true"
      />
      
      {/* Modal */}
      <div
        ref={modalRef}
        className="relative bg-white rounded-lg shadow-xl max-w-md w-full max-h-[90vh] overflow-y-auto"
        onClick={handleModalClick}
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
      >
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h2 id="modal-title" className="text-xl font-semibold text-gray-900">
            {title}
          </h2>
          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-primary-500"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        
        {/* Content */}
        <div className="p-6">
          {children}
        </div>
      </div>
    </div>
  ) : null
}

// Accessible Tooltip Component
export const AccessibleTooltip = ({ 
  content, 
  children, 
  className = '',
  placement = 'top',
  ...props 
}) => {
  const [isVisible, setIsVisible] = useState(false)
  const triggerRef = useRef(null)
  const tooltipRef = useRef(null)

  const showTooltip = () => {
    setIsVisible(true)
  }

  const hideTooltip = () => {
    setIsVisible(false)
  }

  const handleMouseEnter = () => {
    showTooltip()
  }

  const handleMouseLeave = () => {
    hideTooltip()
  }

  const handleFocus = () => {
    showTooltip()
  }

  const handleBlur = () => {
    hideTooltip()
  }

  const handleKeyDown = (event) => {
    if (event.key === 'Escape') {
      hideTooltip()
    }
  }

  useEffect(() => {
    const trigger = triggerRef.current
    if (trigger) {
      trigger.addEventListener('mouseenter', handleMouseEnter)
      trigger.addEventListener('mouseleave', handleMouseLeave)
      trigger.addEventListener('focus', handleFocus)
      trigger.addEventListener('blur', handleBlur)
      trigger.addEventListener('keydown', handleKeyDown)
    }

    return () => {
      if (trigger) {
        trigger.removeEventListener('mouseenter', handleMouseEnter)
        trigger.removeEventListener('mouseleave', handleMouseLeave)
        trigger.removeEventListener('focus', handleFocus)
        trigger.removeEventListener('blur', handleBlur)
        trigger.removeEventListener('keydown', handleKeyDown)
      }
    }
  }, [])

  const getPositionClasses = () => {
    switch (placement) {
      case 'top':
        return 'bottom-full left-1/2 transform -translate-x-1/2 mb-2'
      case 'bottom':
        return 'top-full left-1/2 transform -translate-x-1/2 mt-2'
      case 'left':
        return 'right-full top-1/2 transform -translate-y-1/2 mr-2'
      case 'right':
        return 'left-full top-1/2 transform -translate-y-1/2 ml-2'
      default:
        return 'bottom-full left-1/2 transform -translate-x-1/2 mb-2'
    }
  }

  return (
    <div className={`relative inline-block ${className}`} {...props}>
      {/* Trigger */}
      <div
        ref={triggerRef}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        onFocus={handleFocus}
        onBlur={handleBlur}
        onKeyDown={handleKeyDown}
        className="cursor-help"
        aria-describedby={`tooltip-${Math.random().toString(36).substr(2, 9)}`}
      >
        {children}
      </div>
      
      {/* Tooltip */}
      {isVisible && (
        <div
          ref={tooltipRef}
          role="tooltip"
          id={`tooltip-${Math.random().toString(36).substr(2, 9)}`}
          className={`absolute z-50 px-3 py-2 text-sm text-white bg-gray-900 rounded-lg shadow-lg ${getPositionClasses()}`}
        >
          {content}
        </div>
      )}
    </div>
  )
}

// Accessible Button Component
export const AccessibleButton = ({ 
  children, 
  disabled = false, 
  loading = false, 
  variant = 'primary',
  size = 'medium',
  className = '',
  onClick,
  ...props 
}) => {
  const buttonRef = useRef(null)

  const getVariantClasses = () => {
    const baseClasses = 'inline-flex items-center justify-center font-medium rounded-lg transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2'
    
    const variants = {
      primary: 'bg-primary-500 text-white hover:bg-primary-600 focus:ring-primary-500',
      secondary: 'bg-gray-200 text-gray-900 hover:bg-gray-300 focus:ring-gray-500',
      danger: 'bg-red-500 text-white hover:bg-red-600 focus:ring-red-500',
      success: 'bg-green-500 text-white hover:bg-green-600 focus:ring-green-500',
      ghost: 'bg-transparent text-gray-700 hover:bg-gray-100 focus:ring-gray-500',
    }
    
    const sizes = {
      small: 'px-3 py-1.5 text-sm',
      medium: 'px-4 py-2 text-base',
      large: 'px-6 py-3 text-lg',
    }
    
    return `${baseClasses} ${variants[variant]} ${sizes[size]}`
  }

  const handleClick = (event) => {
    if (disabled || loading) return
    onClick?.(event)
  }

  const handleKeyDown = (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      handleClick(event)
    }
  }

  return (
    <button
      ref={buttonRef}
      type="button"
      disabled={disabled}
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      className={`${getVariantClasses()} ${disabled ? 'opacity-50 cursor-not-allowed' : ''} ${className}`}
      aria-disabled={disabled}
      aria-busy={loading}
      {...props}
    >
      {loading && (
        <div className="animate-spin rounded-full h-4 w-4 border-2 border-current border-t-transparent mr-2" />
      )}
      {children}
    </button>
  )
}

// Accessible Form Input Component
export const AccessibleInput = ({ 
  label, 
  error, 
  helperText, 
  required = false, 
  className = '',
  ...props 
}) => {
  const inputId = `input-${Math.random().toString(36).substr(2, 9)}`
  const [focused, setFocused] = useState(false)

  const handleFocus = () => setFocused(true)
  const handleBlur = () => setFocused(false)

  const getClasses = () => {
    const baseClasses = 'block w-full px-3 py-2 border rounded-lg text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent'
    
    if (error) {
      return `${baseClasses} border-error-500 focus:ring-error-500`
    }
    
    if (focused) {
      return `${baseClasses} border-primary-500 focus:ring-primary-500`
    }
    
    return baseClasses
  }

  return (
    <div className="mb-4">
      {label && (
        <label 
          htmlFor={inputId}
          className={`block text-sm font-medium text-gray-700 mb-1 ${required ? 'text-red-500' : ''}`}
        >
          {label}
          {required && <span className="text-red-500 ml-1">*</span>}
        </label>
      )}
      
      <input
        id={inputId}
        type="text"
        onFocus={handleFocus}
        onBlur={handleBlur}
        className={getClasses()}
        aria-invalid={!!error}
        aria-describedby={helperText ? `${inputId}-helper` : undefined}
        {...props}
      />
      
      {helperText && (
        <p 
          id={`${inputId}-helper`}
          className={`mt-1 text-sm ${error ? 'text-red-500' : 'text-gray-500'}`}
        >
          {helperText}
        </p>
      )}
      
      {error && (
        <p className="mt-1 text-sm text-red-500" role="alert">
          {error}
        </p>
      )}
    </div>
  )
}

// Skip Link Component for accessibility
export const SkipLink = ({ 
  href, 
  children, 
  className = '' 
}) => {
  return (
    <a
      href={href}
      className={`sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 bg-primary-600 text-white px-4 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 ${className}`}
    >
      {children}
    </a>
  )
}

// Focus Management Hook
export const useFocusManagement = () => {
  const previousFocusRef = useRef(null)

  const saveFocus = () => {
    previousFocusRef.current = document.activeElement
  }

  const restoreFocus = () => {
    if (previousFocusRef.current) {
      previousFocusRef.current.focus()
    }
  }

  const trapFocus = (element) => {
    const focusableElements = element.querySelectorAll(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    )
    
    const firstElement = focusableElements[0]
    const lastElement = focusableElements[focusableElements.length - 1]
    
    const handleTabKey = (event) => {
      if (event.key === 'Tab') {
        if (event.shiftKey) {
          if (document.activeElement === firstElement) {
            lastElement.focus()
            event.preventDefault()
          }
        } else {
          if (document.activeElement === lastElement) {
            firstElement.focus()
            event.preventDefault()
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

  return { saveFocus, restoreFocus, trapFocus }
}

// Screen Reader Announcements
export const useScreenReader = () => {
  const announce = (message, priority = 'polite') => {
    const announcement = document.createElement('div')
    announcement.setAttribute('aria-live', priority)
    announcement.setAttribute('aria-atomic', 'true')
    announcement.className = 'sr-only'
    announcement.textContent = message
    document.body.appendChild(announcement)
    
    setTimeout(() => {
      document.body.removeChild(announcement)
    }, 1000)
  }

  return { announce }
}

// Keyboard Navigation Hook
export const useKeyboardNavigation = (items, onSelect) => {
  const [selectedIndex, setSelectedIndex] = useState(-1)

  const handleKeyDown = (event) => {
    switch (event.key) {
      case 'ArrowDown':
        event.preventDefault()
        setSelectedIndex((prev) => (prev + 1) % items.length)
        break
      case 'ArrowUp':
        event.preventDefault()
        setSelectedIndex((prev) => (prev - 1 + items.length) % items.length)
        break
      case 'Enter':
        event.preventDefault()
        if (selectedIndex >= 0 && items[selectedIndex]) {
          onSelect(items[selectedIndex])
        }
        break
      case 'Home':
        event.preventDefault()
        setSelectedIndex(0)
        break
      case 'End':
        event.preventDefault()
        setSelectedIndex(items.length - 1)
        break
    }
  }

  useEffect(() => {
    document.addEventListener('keydown', handleKeyDown)
    
    return () => {
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [])

  return { selectedIndex, setSelectedIndex }
}
