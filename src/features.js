// PERSONAL FEATURE (digit 9): pure functions for "recently viewed". No React, no Firebase,
// so they are easy to test (same idea as validateCheckout).

export const MAX_RECENT = 5

// Returns a NEW list: the item first, no duplicates, at most `max` items.
// The list passed in is never changed (no push, no sort in place).
export function addRecentItem(list, item, max = MAX_RECENT) {
  // keep only the fields we store in Firestore (setDoc rejects undefined values)
  const entry = { id: item.id, name: item.name, price: item.price, vendorId: item.vendorId }
  return [entry, ...list.filter((i) => i.id !== entry.id)].slice(0, max)
}