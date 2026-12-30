import { Outlet, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import TopBar from '../components/TopBar'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import FloatingActions from '../components/FloatingActions'
import VirtualTourButton from '../components/VirtualTourButton'

export default function MainLayout() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (hash) {
      const frame = window.requestAnimationFrame(() => {
        document.getElementById(decodeURIComponent(hash.slice(1)))?.scrollIntoView()
      })
      return () => window.cancelAnimationFrame(frame)
    }
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname, hash])
  return (
    <div className="min-h-screen bg-white">
      <TopBar />
      <Navbar />
      <main><Outlet /></main>
      <Footer />
      <FloatingActions />
      <VirtualTourButton />
    </div>
  )
}
