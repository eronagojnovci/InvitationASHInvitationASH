import { useEffect } from 'react'
import Home from './pages/Home'
import { inviteMeta } from './inviteConfig'

export default function App() {
  useEffect(() => {
    document.title = inviteMeta.title
    const desc = document.querySelector('meta[name="description"]')
    if (desc) desc.setAttribute('content', inviteMeta.description)
  }, [])

  return <Home />
}
