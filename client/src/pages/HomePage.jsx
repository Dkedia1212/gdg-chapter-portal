import { useEffect, useState } from 'react'

// Placeholder page. It only checks that the API is reachable.
// Replace it with the real app shell (issue #13).
export default function HomePage() {
  const [apiStatus, setApiStatus] = useState('checking...')

  useEffect(() => {
    fetch('/api/health')
      .then((res) => res.json())
      .then((data) => setApiStatus(data.status))
      .catch(() => setApiStatus('unreachable (is the server running?)'))
  }, [])

  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-4 bg-gray-50 p-8 text-center">
      <h1 className="text-3xl font-bold text-gray-900">GDG Chapter Portal</h1>
      <p className="text-gray-600">
        Starter project is running. Pick an issue from the board to begin.
      </p>
      <p className="text-sm text-gray-500">
        API status: <span className="font-mono">{apiStatus}</span>
      </p>
    </main>
  )
}
