import { useCart } from '../hooks/useCart.js'

function OrdersPage() {
  const { orders } = useCart()

  if (orders.length === 0) {
    return <p className="muted">No orders yet.</p>
  }

  return (
    <section>
      <h2 className="section-title">My orders</h2>
      {orders.map((order) => (
        <article key={order.id} className="card" style={{ marginBottom: '1rem' }}>
          <h3>Order #{order.id}</h3>
          <p className="muted">
            Placed {new Date(order.placedAt).toLocaleString()} · Pickup {order.pickupTime} ·
            Mahallah {order.mahallah}
          </p>
          <ul>
            {order.items.map((line) => (
              <li key={line.item.id}>{line.qty} × {line.item.name}</li>
            ))}
          </ul>
          <p><strong>Total: RM {order.total.toFixed(2)}</strong></p>
        </article>
      ))}
    </section>
  )
}
export default OrdersPage