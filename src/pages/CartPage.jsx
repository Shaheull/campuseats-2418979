import { Link, useNavigate } from 'react-router'
import CartItem from '../components/CartItem.jsx'
import CheckoutForm from '../components/CheckoutForm.jsx'
import { useCart } from '../hooks/useCart.js'
import { useState } from 'react'
import { useAuth } from '../hooks/useAuth.js'
import { placeOrders } from '../services/orders.js'

function CartPage() {
  const { cart, count, total, changeQty, removeFromCart, clearCart } = useCart()
  const { user } = useAuth()
  const [error, setError] = useState('')
  const navigate = useNavigate()

  async function handlePlaceOrder(details) {
  setError('')
  try {
  await placeOrders(user, cart, details)
    clearCart()
    navigate('/orders')
  } catch (err) {
  setError(`Could not place the order: ${err.message}`)
  }
  }

  if (cart.length === 0) {
    return (
      <p className="muted">
        Your cart is empty. <Link to="/">Pick something from a menu first.</Link>
      </p>
    )
  }

  return (
    <div className="cart-layout">
      <div className="card">
        <ul className="cart-list">
          {cart.map((line) => (
            <CartItem key={line.item.id} line={line} />
          ))}
        </ul>
        <p className="cart-total">Total: RM {total.toFixed(2)}</p>
      </div>
      <CheckoutForm onPlaceOrder={handlePlaceOrder} />
    </div>
  )
}
export default CartPage