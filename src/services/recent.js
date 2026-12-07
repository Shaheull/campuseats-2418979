// Firestore code for the "recently viewed" feature (digit 9).
// Data model:  recent/{uid}  ->  { items: [ { id, name, price, vendorId }, ... ], updatedAt }
import { doc, onSnapshot, setDoc, serverTimestamp } from 'firebase/firestore'
import { db } from '../firebase.js'

// READ (live). Returns the unsubscribe function for useEffect cleanup.
export function subscribeToRecent(uid, onData, onError) {
  return onSnapshot(
    doc(db, 'recent', uid),                                   // ONE document per user
    (snap) => onData(snap.exists() ? (snap.data().items ?? []) : []),  // no doc yet = empty list
    onError,
  )
}

// WRITE. setDoc replaces the whole document with the new list (max 5 is decided by the hook).
export function saveRecent(uid, items) {
  return setDoc(doc(db, 'recent', uid), { items, updatedAt: serverTimestamp() })
}