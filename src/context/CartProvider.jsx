import { CartContext } from './cart-context.js'
import { useLocalStorage } from '../hooks/useLocalStorage.js'

function CartProvider({ children }) {
  const [cart, setCart] = useLocalStorage('campuseats-cart', [])     // lines of { item, qty }

  // [DERIVED] with reduce: (running total, current line) => new total, starting at 0
  const count = cart.reduce((sum, line) => sum + line.qty, 0)
  const total = cart.reduce((sum, line) => sum + line.item.price * line.qty, 0)

  // ADD: if the line exists, qty + 1. Otherwise add a new line
  function addToCart(item) {
    setCart((prev) => {
      const exists = prev.some((line) => line.item.id === item.id)
      if (exists) {
        return prev.map((line) =>
          line.item.id === item.id ? { ...line, qty: line.qty + 1 } : line // copy + change one
        )
      }
      return [...prev, { item, qty: 1 }]
    })
  }

  // CHANGE QTY: delta is +1 or -1. qty 0 disappears via filter
  function changeQty(itemId, delta) {
    setCart((prev) =>
      prev
        .map((line) => (line.item.id === itemId ? { ...line, qty: line.qty + delta } : line))
        .filter((line) => line.qty > 0)
    )
  }

  function removeFromCart(itemId) {
    setCart((prev) => prev.filter((line) => line.item.id !== itemId))
  }

  function clearCart() {
    setCart([])
  }
  
  const valuecart = { cart, count, total, addToCart, changeQty, removeFromCart, clearCart }

  return <CartContext.Provider value={valuecart}>{children}</CartContext.Provider>
}

export default CartProvider