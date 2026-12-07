// PERSONAL FEATURE (digit 9, Week 6): recently viewed items stored in Firestore at recent/{uid}.
// Newest first, no duplicates, max 5. Live with onSnapshot, so two browsers show the same list.
import { useEffect, useState } from 'react'
import { useAuth } from './useAuth.js'
import { subscribeToRecent, saveRecent } from '../services/recent.js'

export function useRecentItems() {
  const { user } = useAuth()
  const uid = user?.uid                                  // undefined for guests
  // remember WHOSE list this is, so A's list is never shown to B (or a guest)
  const [data, setData] = useState({ uid: null, items: [] })
  const [error, setError] = useState(null)

  // READ: subscribe in useEffect, unsubscribe in the cleanup
  useEffect(() => {
    if (!uid) return                                     // guests: no listener
    const unsubscribe = subscribeToRecent(
      uid,
      (items) => setData({ uid, items }),
      (err) => setError(err.message),
    )
    return unsubscribe
  }, [uid])

  // DERIVED: only show the list if it belongs to the current user
  const items = data.uid === uid ? data.items : []

  // WRITE (event handler): compute the new list, save it. No setItems here:
  // the listener above brings the saved list back by itself.
  function addRecent(item) {
    if (!uid) return                                     // guests are not tracked
    if (items[0]?.id === item.id) return                 // already the newest: skip the write
    const entry = { id: item.id, name: item.name, price: item.price, vendorId: item.vendorId }
    const next = [entry, ...items.filter((i) => i.id !== entry.id)].slice(0, 5)
    saveRecent(uid, next).catch((err) => setError(err.message))
  }

  function clearRecent() {
    if (!uid) return
    saveRecent(uid, []).catch((err) => setError(err.message))
  }

  return { items, error, addRecent, clearRecent }
}