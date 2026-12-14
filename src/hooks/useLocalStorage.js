import { useEffect, useState } from 'react'

export function useLocalStorage(key, initialValue) {
  const [storedValue, setStoredValue] = useState(() => {
    try {
      const item = window.localStorage.getItem(key)
      if (item === null) {
        return typeof initialValue === 'function' ? initialValue() : initialValue
      }
      return JSON.parse(item)
    } catch {
      return typeof initialValue === 'function' ? initialValue() : initialValue
    }
  })

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(storedValue))
    } catch {
      // Ignore storage quota or private-mode errors
    }
  }, [key, storedValue])

  return [storedValue, setStoredValue]
}
