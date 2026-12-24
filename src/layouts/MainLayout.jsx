import { Outlet, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import TopBar from '../components/TopBar'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import ScrollToTopButton from '../components/ScrollToTopButton'

export default function MainLayout() {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo({ top: 0, behavior: 'instant' }) }, [pathname])
  return (
    <div className="min-h-screen bg-white">
      <TopBar />
      <Navbar />
      <main><Outlet /></main>
      <Footer />
      <ScrollToTopButton />
    </div>
  )
}
