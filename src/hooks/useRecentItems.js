import { useLocalStorage } from './useLocalStorage.js'

export function useRecentItems() {
  const [items, setItems] = useLocalStorage('campuseats-recent-items', [])

  function addRecent(item) {
    setItems((prev) => [item, ...prev.filter((i) => i.id !== item.id)].slice(0, 5))
  }

  function clearRecent() {
    setItems([])
  }

  return { items, addRecent, clearRecent }
}