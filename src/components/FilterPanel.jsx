import React from 'react'
import { createPortal } from 'react-dom'
import { CloseIcon, FilterIcon } from './Icons.jsx'

export const initialFilters = {
  category: '',
  cuisine: '',
  diet: '',
  maxTime: '',
  difficulty: '',
  ingredients: '',
}

const advancedControls = [
  {
    name: 'cuisine',
    label: 'Cuisine',
    options: [
      'American',
      'Asian',
      'British',
      'Chinese',
      'French',
      'Indian',
      'Italian',
      'Japanese',
      'Mediterranean',
      'Mexican',
      'Thai',
    ],
  },
  {
    name: 'diet',
    label: 'Diet',
    options: ['Gluten-free', 'Vegan', 'Vegetarian'],
  },
  {
    name: 'maxTime',
    label: 'Cooking time',
    options: [
      ['15', 'Under 15 min'],
      ['30', 'Under 30 min'],
      ['45', 'Under 45 min'],
      ['60', 'Under 60 min'],
    ],
  },
  {
    name: 'difficulty',
    label: 'Difficulty',
    options: ['Easy', 'Medium'],
  },
]

function FilterFields({ filters, onChange, availableCuisines }) {
  return (
    <div className="filter-fields">
      {advancedControls.map(({ name, label, options }) => {
        const resolvedOptions =
          name === 'cuisine' && availableCuisines?.length ? availableCuisines : options

        return (
          <label className="filter-control" key={name}>
            <span>{label}</span>
            <select
              className={filters[name] ? 'has-value' : ''}
              value={filters[name]}
              onChange={(event) => onChange(name, event.target.value)}
              aria-label={label}
            >
              <option value="">{`Any ${label.toLowerCase()}`}</option>
              {resolvedOptions.map((option) => {
                const [value, text] = Array.isArray(option) ? option : [option, option]
                return (
                  <option value={value} key={value}>
                    {text}
                  </option>
                )
              })}
            </select>
          </label>
        )
      })}
      <label className="filter-control filter-control-wide">
        <span>In your fridge</span>
        <input
          type="text"
          className={filters.ingredients ? 'has-value' : ''}
          placeholder="e.g. chicken, garlic"
          aria-label="Filter by ingredients in your fridge"
          value={filters.ingredients || ''}
          onChange={(event) => onChange('ingredients', event.target.value)}
        />
      </label>
    </div>
  )
}

export default function FilterPanel({
  filters,
  onChange,
  onApply,
  availableCuisines,
  children,
}) {
  const [isMobile, setIsMobile] = React.useState(
    () => typeof window !== 'undefined' && window.matchMedia('(max-width: 767px)').matches,
  )
  const [desktopExpanded, setDesktopExpanded] = React.useState(false)
  const [mobileOpen, setMobileOpen] = React.useState(false)
  const [draftFilters, setDraftFilters] = React.useState(filters)
  const triggerRef = React.useRef(null)
  const closeButtonRef = React.useRef(null)
  const sheetRef = React.useRef(null)

  const activeAdvancedCount = ['cuisine', 'diet', 'maxTime', 'difficulty', 'ingredients'].filter(
    (key) => Boolean(filters[key]?.trim?.() || filters[key]),
  ).length

  React.useEffect(() => {
    const mediaQuery = window.matchMedia('(max-width: 767px)')
    const handleViewportChange = (event) => {
      setIsMobile(event.matches)
      if (!event.matches) setMobileOpen(false)
    }

    setIsMobile(mediaQuery.matches)
    mediaQuery.addEventListener('change', handleViewportChange)
    return () => mediaQuery.removeEventListener('change', handleViewportChange)
  }, [])

  React.useEffect(() => {
    if (!mobileOpen) return undefined

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeButtonRef.current?.focus()

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        event.preventDefault()
        setMobileOpen(false)
        return
      }

      if (event.key !== 'Tab') return
      const focusableElements = sheetRef.current?.querySelectorAll(
        'button:not([disabled]), select:not([disabled]), input:not([disabled]), textarea:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])',
      )
      if (!focusableElements?.length) return

      const firstElement = focusableElements[0]
      const lastElement = focusableElements[focusableElements.length - 1]
      if (event.shiftKey && document.activeElement === firstElement) {
        event.preventDefault()
        lastElement.focus()
      } else if (!event.shiftKey && document.activeElement === lastElement) {
        event.preventDefault()
        firstElement.focus()
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', handleKeyDown)
      triggerRef.current?.focus()
    }
  }, [mobileOpen])

  function openMobileSheet() {
    setDraftFilters(filters)
    setMobileOpen(true)
  }

  function closeMobileSheet() {
    setMobileOpen(false)
  }

  function updateDraft(name, value) {
    setDraftFilters((currentFilters) => ({ ...currentFilters, [name]: value }))
  }

  function applyDraft() {
    onApply(draftFilters)
    setMobileOpen(false)
  }

  return (
    <div className="filter-toolbar">
      <div className="search-filter-row">
        {children}
        <button
          ref={triggerRef}
          className="filter-toggle"
          type="button"
          aria-expanded={isMobile ? mobileOpen : desktopExpanded}
          aria-controls={isMobile ? (mobileOpen ? 'filter-sheet' : undefined) : 'recipe-filters'}
          aria-label={`Filters, ${activeAdvancedCount} active`}
          onClick={() => {
            if (isMobile) {
              if (!mobileOpen) openMobileSheet()
            } else {
              setDesktopExpanded((expanded) => !expanded)
            }
          }}
        >
          <FilterIcon className="filter-toggle-icon" />
          <span>Filters</span>
          {activeAdvancedCount > 0 && (
            <span className="filter-count" aria-hidden="true">
              {activeAdvancedCount}
            </span>
          )}
        </button>
      </div>

      <div
        className={`filter-panel${desktopExpanded ? '' : ' is-collapsed'}`}
        id="recipe-filters"
        role="group"
        aria-label="Filter recipes"
      >
        <FilterFields
          filters={filters}
          onChange={onChange}
          availableCuisines={availableCuisines}
        />
      </div>

      {mobileOpen &&
        createPortal(
          <div
            className="filter-sheet-backdrop"
            onClick={(event) => {
              if (event.target === event.currentTarget) closeMobileSheet()
            }}
          >
            <div
              className="filter-sheet"
              id="filter-sheet"
              role="dialog"
              aria-modal="true"
              aria-labelledby="filter-sheet-title"
              ref={sheetRef}
            >
              <div className="filter-sheet-header">
                <h3 id="filter-sheet-title">Filters</h3>
                <button
                  ref={closeButtonRef}
                  className="filter-sheet-close"
                  type="button"
                  aria-label="Close filters"
                  onClick={closeMobileSheet}
                >
                  <CloseIcon />
                </button>
              </div>
              <div className="filter-sheet-content">
                <FilterFields
                  filters={draftFilters}
                  onChange={updateDraft}
                  availableCuisines={availableCuisines}
                />
              </div>
              <div className="filter-sheet-actions">
                <button
                  className="filter-sheet-reset"
                  type="button"
                  onClick={() =>
                    setDraftFilters((prev) => ({
                      ...initialFilters,
                      category: prev.category,
                    }))
                  }
                >
                  Reset
                </button>
                <button className="filter-sheet-apply" type="button" onClick={applyDraft}>
                  Apply Filters
                </button>
              </div>
            </div>
          </div>,
          document.body,
        )}
    </div>
  )
}
