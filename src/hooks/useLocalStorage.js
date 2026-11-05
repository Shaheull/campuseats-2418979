import { useEffect, useState } from 'react'

export function useLocalStorage(key, initialValue) {
  // [STATE] function form = runs only once on first render
  const [value, setValue] = useState(() => {
    try {
      const saved = localStorage.getItem(key)                     // read what was saved
      return saved !== null ? JSON.parse(saved) : initialValue    // text to real value
    } catch {
      return initialValue                                         // bad data: fall back
    }
  })

  // [HOOK] save every time the value changes
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value))            // value to text
    } catch {
      // storage full or blocked: ignore, the app still works
    }
  }, [key, value])

  return [value, setValue]                                        // SAME shape as useState
}