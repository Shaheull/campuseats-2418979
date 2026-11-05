import { useVendors } from '../hooks/useVendors.js'
import VendorCard from '../components/VendorCard.jsx'
import { Loading, ErrorMessage } from '../components/Status.jsx'
import { useRecentItems } from '../hooks/useRecentItems.js'
import RecentItems from '../components/RecentItems.jsx'

function HomePage() {
  const { vendors, loading, error, reload } = useVendors()              // [HOOK] at the top
  const { items, clearRecent } = useRecentItems()

  // Order matters: loading, then error, then the data
  if (loading) return <Loading />
  if (error) return <ErrorMessage message={error} onRetry={reload} />

  return (
    <>
    <section>
      <h2 className="section-title">Choose a vendor</h2>
      <div className="vendor-grid">
        {vendors.map((vendor) => (
          <VendorCard key={vendor.id} vendor={vendor} />
        ))}
      </div>
    </section>
    <RecentItems items={items} onClear={clearRecent} />
    </>
  )
}
export default HomePage