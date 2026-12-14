import React from 'react'

export function SearchIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <circle cx="10.8" cy="10.8" r="6.3" />
      <path d="m15.4 15.4 4.1 4.1" />
    </svg>
  )
}

export function FilterIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <path d="M4 6h16M7 12h10m-7 6h4" />
      <circle cx="8" cy="6" r="1.5" />
      <circle cx="15" cy="12" r="1.5" />
      <circle cx="11" cy="18" r="1.5" />
    </svg>
  )
}

export function LeafIcon(props) {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" {...props}>
      <path d="M16.5 3.5c-6.1-.2-11 1.7-11 6.4 0 2.4 1.6 3.9 3.8 3.9 4.4 0 6.9-4.9 7.2-10.3Z" />
      <path d="M3.7 16.7c2.4-3.1 5.2-5.3 8.8-7.3" />
    </svg>
  )
}

export function HeartIcon({ filled = false, ...props }) {
  return (
    <svg viewBox="0 0 24 24" fill={filled ? 'currentColor' : 'none'} aria-hidden="true" {...props}>
      <path d="M20.1 8.7c0 4.2-8.1 10-8.1 10s-8.1-5.8-8.1-10a4.1 4.1 0 0 1 7.5-2.2l.6.9.6-.9a4.1 4.1 0 0 1 7.5 2.2Z" />
    </svg>
  )
}

export function ClockIcon(props) {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" {...props}>
      <circle cx="8" cy="8" r="6" />
      <path d="M8 4.5V8l2.2 1.3" />
    </svg>
  )
}

export function StarIcon(props) {
  return (
    <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M8 1.5l2 4.1 4.5.6-3.2 3.2.8 4.5L8 11.8l-4.1 2.1.8-4.5L1.5 6.2 6 5.6l2-4.1Z" />
    </svg>
  )
}

export function ArrowIcon(props) {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" {...props}>
      <path d="M3.5 10h12m-5-5 5 5-5 5" />
    </svg>
  )
}

export function ChevronLeftIcon(props) {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" {...props}>
      <path d="M12.5 4.5L7 10l5.5 5.5" />
    </svg>
  )
}

export function MenuIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <path d="M4 7h16M4 12h16M4 17h16" />
    </svg>
  )
}

export function CloseIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <path d="M6 6l12 12M18 6L6 18" />
    </svg>
  )
}

export function PlayIcon(props) {
  return (
    <svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M6.5 4.5v11l9-5.5-9-5.5Z" />
    </svg>
  )
}

export function MinusIcon(props) {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" {...props}>
      <path d="M4.5 10h11" />
    </svg>
  )
}

export function PlusIcon(props) {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" {...props}>
      <path d="M10 4.5v11M4.5 10h11" />
    </svg>
  )
}

export function CheckIcon(props) {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" {...props}>
      <path d="M4.5 10.5l3.5 3.5 7.5-8" />
    </svg>
  )
}
