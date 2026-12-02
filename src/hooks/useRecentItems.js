// PERSONAL FEATURE (digit 9, Week 5): recently viewed items PER USER.
// Key ends in the user's uid: ce-recent-<uid>. Guests: nothing is read or saved.
import { useLocalStorage } from './useLocalStorage.js'
import { useAuth } from './useAuth.js'

const keyFor = (uid) => 'ce-recent-' + uid

// Called from Header's handleLogout: removes that user's saved list.
export function clearRecentItems(uid) {
  localStorage.removeItem(keyFor(uid))
}

export function useRecentItems() {
  const { user } = useAuth()
  // guest (or Firebase still loading) -> null key -> nothing saved
  const [items, setItems] = useLocalStorage(user ? keyFor(user.uid) : null, [])

  // newest first, no duplicates, max 5
  function addRecent(item) {
    if (!user) return                                    // guests are not tracked
    setItems((prev) => [item, ...prev.filter((i) => i.id !== item.id)].slice(0, 5))
  }

  function clearRecent() {
    setItems([])                                         // the Clear button
  }

  return { items, addRecent, clearRecent }
}