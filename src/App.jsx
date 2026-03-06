import { useState, useEffect } from 'react'
import Landing from './Landing.jsx'
import Admin from './Admin.jsx'

export default function App() {
  const [page, setPage] = useState('landing')

  useEffect(() => {
    const checkHash = () => {
      setPage(window.location.hash === '#/admin' ? 'admin' : 'landing')
    }
    checkHash()
    window.addEventListener('hashchange', checkHash)
    return () => window.removeEventListener('hashchange', checkHash)
  }, [])

  if (page === 'admin') return <Admin />
  return <Landing />
}
