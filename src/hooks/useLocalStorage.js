// Same shape as useState, but saved in localStorage AND safe when the key changes.
// key === null means "do not read or save" (used for guests).
import { useEffect, useState } from 'react'

// read one key; fall back to initialValue if missing, broken or key is null
function read(key, initialValue) {
  if (key === null) return initialValue
  try {
    const saved = localStorage.getItem(key)
    return saved !== null ? JSON.parse(saved) : initialValue   // text -> value
  } catch {
    return initialValue
  }
}

export function useLocalStorage(key, initialValue) {
  // [STATE] remember WHICH key the value belongs to, together with the value
  const [state, setState] = useState(() => ({ key, value: read(key, initialValue) }))

  // The key changed (user logged in or out): load that key's value instead.
  // Setting state during render is allowed for this "reset when a prop changes" case.
  if (state.key !== key) {
    setState({ key, value: read(key, initialValue) })
  }

  // [HANDLER] same usage as useState: setValue(x) or setValue((prev) => ...)
  function setValue(update) {
    setState((prev) => ({
      key: prev.key,
      value: typeof update === 'function' ? update(prev.value) : update,
    }))
  }

  // [HOOK] save under the key the value belongs to (never copy A's data into B's key)
  useEffect(() => {
    if (state.key === null) return            // guest: do not save
    try {
      localStorage.setItem(state.key, JSON.stringify(state.value)) // value -> text
    } catch {
      // storage full or blocked: ignore
    }
  }, [state])

  const value = state.key === key ? state.value : read(key, initialValue)
  return [value, setValue]
}