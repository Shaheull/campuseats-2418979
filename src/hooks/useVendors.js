import { useEffect, useState } from 'react'

export function useVendors() {
  // [STATE] the 3 states of any fetch
  const [vendors, setVendors] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [reloadKey, setReloadKey] = useState(0)

  // [HOOK] side effect. Runs after render
  useEffect(() => {
    const controller = new AbortController()                    // lets us cancel the request

    fetch('/api/vendors.json', { signal: controller.signal })
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`)      // [WATCH] fetch does not throw on 404
        return res.json()
      })
      .then(setVendors)                                         // same as .then((d) => setData(d))
      .catch((err) => {
        if (err.name !== 'AbortError') setError(err.message)    // ignore our own cancel
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false)
      })

    return () => controller.abort()                             // CLEANUP: runs when component goes away
  }, [reloadKey])                                               // re-run if url or reloadKey changes

  // [HANDLER] "Try again" button
  function reload() {
    setError(null)
    setLoading(true)
    setReloadKey((k) => k + 1)
  }

  return { vendors, loading, error, reload }
}