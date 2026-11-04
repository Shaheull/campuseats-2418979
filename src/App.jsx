import { useEffect, useState } from 'react'
import Header from './components/Header.jsx'
import VendorCard from './components/VendorCard.jsx'
import MenuList from './components/MenuList.jsx'
import CartPage from './components/CartPage.jsx'
import RecentlyViewed from './components/RecentlyViewed.jsx'
import RecentItems from './components/RecentItems.jsx'
import Footer from './components/Footer.jsx'
import { Loading, ErrorMessage } from './components/Status.jsx'

function App() {
  // fetched data
  const [vendors, setVendors] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [reloadKey, setReloadKey] = useState(0)

  // UI state
  const [view, setView] = useState('menu') // 'menu' | 'cart' | 'done'
  const [selectedVendorId, setSelectedVendorId] = useState(null)
  const [cart, setCart] = useState([])      // lines of { item, qty }
  const [lastOrder, setLastOrder] = useState(null)

  // personal feature (digit 9)
  const [recentIds, setRecentIds] = useState([])      // viewed vendors (Week 2)
  const [recentItems, setRecentItems] = useState([])  // viewed menu items (Week 3)

  useEffect(() => {
    const controller = new AbortController()

    fetch('/api/vendors.json', { signal: controller.signal })
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`)
        return res.json()
      })
      .then((data) => {
        setVendors(data)
        setSelectedVendorId((prev) => prev ?? data[0]?.id ?? null)
      })
      .catch((err) => {
        if (err.name !== 'AbortError') setError(err.message)
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false)
      })

    return () => controller.abort()
  }, [reloadKey])

  function handleRetry() {
    setError(null)
    setLoading(true)
    setReloadKey((k) => k + 1)
  }

  // derived values (never stored in state)
  const selectedVendor = vendors.find((v) => v.id === selectedVendorId)
  const recentVendors = recentIds.map((id) => vendors.find((v) => v.id === id)).filter(Boolean)
  const cartCount = cart.reduce((sum, line) => sum + line.qty, 0)
  const cartTotal = cart.reduce((sum, line) => sum + line.item.price * line.qty, 0)

  function handleSelectVendor(id) {
    setSelectedVendorId(id)
    setRecentIds((prev) => [id, ...prev.filter((x) => x !== id)].slice(0, 3))
  }

  function handleAddToCart(item) {
    setCart((prev) => {
      const exists = prev.some((line) => line.item.id === item.id)
      if (exists) {
        return prev.map((line) =>
          line.item.id === item.id ? { ...line, qty: line.qty + 1 } : line
        )
      }
      return [...prev, { item, qty: 1 }]
    })
  }

  function handleChangeQty(itemId, delta) {
    setCart((prev) =>
      prev
        .map((line) => (line.item.id === itemId ? { ...line, qty: line.qty + delta } : line))
        .filter((line) => line.qty > 0)
    )
  }

  function handleRemove(itemId) {
    setCart((prev) => prev.filter((line) => line.item.id !== itemId))
  }

  function handlePlaceOrder(details) {
    setLastOrder({ ...details, total: cartTotal })
    setCart([])
    setView('done')
  }

  function handleViewItem(item) {
    setRecentItems((prev) => [item, ...prev.filter((i) => i.id !== item.id)].slice(0, 5))
  }

  let content
  if (view === 'cart') {
    content = (
      <CartPage cart={cart} onChangeQty={handleChangeQty}
        onRemove={handleRemove} onPlaceOrder={handlePlaceOrder} />
    )
  } else if (view === 'done') {
    content = (
      <div className="card">
        <h2>Order placed</h2>
        <p>Thank you, {lastOrder.name}!</p>
        <p>Pickup at {lastOrder.pickupTime} · Mahallah {lastOrder.mahallah}</p>
        <p>Total: RM {lastOrder.total.toFixed(2)}</p>
        <button type="button" className="btn" onClick={() => setView('menu')}>
          Back to vendors
        </button>
      </div>
    )
  } else if (loading) {
    content = <Loading />
  } else if (error) {
    content = <ErrorMessage message={error} onRetry={handleRetry} />
  } else {
    content = (
      <>
        <section>
          <h2 className="section-title">Choose a vendor</h2>
          <div className="vendor-grid">
            {vendors.map((vendor) => (
              <VendorCard
                key={vendor.id}
                vendor={vendor}
                isSelected={vendor.id === selectedVendorId}
                onSelect={handleSelectVendor}
              />
            ))}
          </div>
        </section>

        <RecentlyViewed vendors={recentVendors} onSelect={handleSelectVendor} />

        {selectedVendor && (
          <section>
            <h2 className="section-title">Menu: {selectedVendor.name}</h2>
            <MenuList items={selectedVendor.menu}
              onAdd={handleAddToCart} onView={handleViewItem} />
          </section>
        )}

        <RecentItems items={recentItems} onClear={() => setRecentItems([])} />
      </>
    )
  }

  return (
    <>
      <Header cartCount={cartCount}
        onShowMenu={() => setView('menu')} onShowCart={() => setView('cart')} />
      <main className="container">{content}</main>
      <Footer />
    </>
  )
}
export default App