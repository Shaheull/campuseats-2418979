function RecentlyViewed({ vendors, onSelect }) {
  if (vendors.length === 0) {
    return null
  }

  return (
    <section>
      <h2 className="section-title">Recently viewed</h2>
      <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
        {vendors.map((vendor) => (
          <button
            key={vendor.id}
            type="button"
            className="btn"
            onClick={() => onSelect(vendor.id)}
          >
            {vendor.name}
          </button>
        ))}
      </div>
    </section>
  )
}

export default RecentlyViewed