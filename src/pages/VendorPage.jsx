import { Link, useParams } from 'react-router'
import { useVendors } from '../hooks/useVendors.js'
import MenuList from '../components/MenuList.jsx'
import { Loading, ErrorMessage } from '../components/Status.jsx'
import { useRecentItems } from '../hooks/useRecentItems.js'

function VendorPage() {
  const { id } = useParams()                                            // [HOOK] reads :id from the URL (a STRING)
  const { vendors, loading, error, reload } = useVendors()
  const { addRecent } = useRecentItems()

  if (loading) return <Loading />
  if (error) return <ErrorMessage message={error} onRetry={reload} />

  // [DERIVED] [WATCH] ids are strings in the URL. If your ids are numbers, compare String(i.id) === id
  const vendor = vendors.find((v) => v.id === id)

  if (!vendor) {
    return (
      <div className="card">
        <h2>Vendor not found</h2>
        <p><Link to="/">Back to vendors</Link></p>
      </div>
    )
  }

  return (
    <section>
      <h2 className="section-title">Menu: {vendor.name}</h2>
      <MenuList items={vendor.menu} onView={(item) => addRecent({ ...item, vendorId: vendor.id })} />
    </section>
  )
}
export default VendorPage