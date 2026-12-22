import { BrowserRouter, Routes, Route, useLocation, Navigate } from 'react-router-dom'
import { useEffect } from 'react'
import MainLayout from './layouts/MainLayout'
import Home from './pages/Home'
import AboutInstitute from './pages/AboutInstitute'
import AdmissionInquiry from './pages/AdmissionInquiry'
import FeesStructure from './pages/FeesStructure'
import OnlineFeePayment from './pages/OnlineFeePayment'
import Placement from './pages/Placement'
import PlacementAssistance from './pages/PlacementAssistance'
import SelfDevelopmentPlacement from './pages/SelfDevelopmentPlacement'
import AwardsAchievements from './pages/AwardsAchievements'
import Infrastructure from './pages/Infrastructure'
import Hostels from './pages/Hostels'

function ScrollManager() {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo({ top: 0, behavior: 'instant' }) }, [pathname])
  return null
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollManager />
      <Routes>
        <Route element={<MainLayout />}>
          <Route index element={<Home />} />
          <Route path="about-the-institute" element={<AboutInstitute />} />
          <Route path="about-institute" element={<Navigate to="/about-the-institute" replace />} />
          <Route path="admission-inquiry" element={<AdmissionInquiry />} />
          <Route path="fees-structure" element={<FeesStructure />} />
          <Route path="online-fee-payment" element={<OnlineFeePayment />} />
          <Route path="placement" element={<Placement />} />
          <Route path="placement-assistance" element={<PlacementAssistance />} />
          <Route path="self-development-placement" element={<SelfDevelopmentPlacement />} />
          <Route path="awards-achievements" element={<AwardsAchievements />} />
          <Route path="infrastructure" element={<Infrastructure />} />
          <Route path="in-campus-hostels" element={<Hostels />} />
          <Route path="hostels" element={<Navigate to="/in-campus-hostels" replace />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
