import { Link } from 'react-router'

function RecentItems({ items, onClear }) {
  if (items.length === 0) return null

  return (
    <section>
      <h2 className="section-title">Recently viewed items</h2>
      <ul>
        {items.map((item) => (
          <li key={item.id}>
            <Link to={`/vendor/${item.vendorId}`}>{item.name}</Link> · RM {item.price.toFixed(2)}
          </li>
        ))}
      </ul>
      <button type="button" className="btn" style={{ width: 'auto' }} onClick={onClear}>
        Clear
      </button>
    </section>
  )
}
export default RecentItems