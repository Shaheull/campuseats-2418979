import { useState } from 'react'
import vendors from './data/vendors.js'
import Header from './components/Header.jsx' 
import VendorCard from './components/VendorCard.jsx'
import MenuList from './components/MenuList.jsx'
import Footer from './components/Footer.jsx'
import RecentlyViewed from './components/RecentlyViewed.jsx'


function App() {
 const [cart, setCart] = useState([])
 const [selectedVendorId, setSelectedVendorId] = useState(vendors[0].id)
 const [recentIds, setRecentIds] = useState([vendors[0].id])
 const selectedVendor = vendors.find((v) => v.id === selectedVendorId)
 const recentVendors = recentIds.map((id) => vendors.find((v) => v.id === id))

 function handleAddToCart(item) {
 setCart((prevCart) => [...prevCart, item]) // a NEW array, never cart.push()
 }

 function handleSelectVendor(id) {
    setSelectedVendorId(id)
    setRecentIds((prev) => [id, ...prev.filter((x) => x !== id)].slice(0, 3))
  }

 return (
 <>
 <Header cartCount={cart.length} />
 <main className="container">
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
 <section>
 <h2 className="section-title">Menu: {selectedVendor.name}</h2>
 <MenuList items={selectedVendor.menu} onAdd={handleAddToCart} />
 </section>
 </main>
 <Footer />
 </>
 )
}
export default App