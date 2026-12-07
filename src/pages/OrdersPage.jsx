import { useMyOrders } from '../hooks/useMyOrders.js'
import OrderStatus from '../components/OrderStatus.jsx'
import OrderActions from '../components/OrderActions.jsx'

function OrdersPage() {
  const { orders } = useMyOrders()

  if (orders.length === 0) {
    return <p className="muted">No orders yet.</p>
  }

  <ul className="order-list">
    {orders.map((order) => (
      <li key={order.id} className="card">
      <p className="cart-name">{order.vendorName} · pickup {order.pickupTime}</p>
      <p className="muted">{order.items.map((i) => `${i.qty}× ${i.name}`).join(',')}</p>
      <p className="muted">Placed {order.createdAt ? order.createdAt.toDate().toLocaleString('en-MY') : 'just now'}</p>
      <p className="price">RM {order.total.toFixed(2)}</p>
      <OrderStatus status={order.status} />
      </li>
    ))}
  </ul>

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
            {order.items?.map((line, idx) => (
              <li key={line.item?.id ?? line.id ?? idx}>
                {line.item?.name ?? line.name ?? 'Item'} × {line.qty ?? 1}
              </li>
            ))}
          </ul>
          <p><strong>Total: RM {order.total.toFixed(2)}</strong></p>
          <OrderStatus status={order.status} />
          {order.status === 'Received' && <OrderActions order={order} />}
        </article>
      ))}
    </section>
  )
}
export default OrdersPage