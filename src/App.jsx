import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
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
import VisionMission from './pages/VisionMission'
import PrincipalsMessage from './pages/PrincipalsMessage'
import Organogram from './pages/Organogram'
import Programmes from './pages/Programmes'
import MBA from './pages/MBA'
import ProgrammeDetail from './pages/ProgrammeDetail'
import Phd from './pages/Phd'
import Publications from './pages/Publications'
import Patents from './pages/Patents'
import ResearchPolicy from './pages/ResearchPolicy'
import GrievanceCell from './pages/GrievanceCell'
import AntiRaggingCell from './pages/AntiRaggingCell'
import MandatoryDisclosure from './pages/MandatoryDisclosure'
import Iqac from './pages/Iqac'
import Nirf from './pages/Nirf'
import AcademicCalendar from './pages/AcademicCalendar'
import AcademicRegulations from './pages/AcademicRegulations'
import Syllabus from './pages/Syllabus'
import AdmissionScholarship from './pages/AdmissionScholarship'
import CanteenCafeteria from './pages/CanteenCafeteria'
import GymnasiumSports from './pages/GymnasiumSports'
import Notices from './pages/Notices'
import Alumni from './pages/Alumni'
import Conference from './pages/Conference'
import Faq from './pages/Faq'
import CareerGuidance from './pages/CareerGuidance'
import ReferencePage from './pages/ReferencePage'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<MainLayout />}>
          <Route index element={<Home />} />
          <Route path="about-the-institute" element={<AboutInstitute />} />
          <Route path="about-institute" element={<Navigate to="/about-the-institute" replace />} />
          <Route path="vision-and-mission" element={<VisionMission />} />
          <Route path="principals-message" element={<PrincipalsMessage />} />
          <Route path="institution-organogram" element={<Organogram />} />
          <Route path="programmes" element={<Programmes />} />
          <Route path="programmes/:programmeId" element={<ProgrammeDetail />} />
          <Route path="mba" element={<MBA />} />
          <Route path="phd" element={<Phd />} />
          <Route path="publications" element={<Publications />} />
          <Route path="patents" element={<Patents />} />
          <Route path="research-policy" element={<ResearchPolicy />} />
          <Route path="placement" element={<Placement />} />
          <Route path="placement-assistance" element={<PlacementAssistance />} />
          <Route path="self-development-placement" element={<SelfDevelopmentPlacement />} />
          <Route path="career-guidance" element={<CareerGuidance />} />
          <Route path="notices" element={<Notices />} />
          <Route path="admission-inquiry" element={<AdmissionInquiry />} />
          <Route path="admission-scholarship" element={<AdmissionScholarship />} />
          <Route path="fees-structure" element={<FeesStructure />} />
          <Route path="online-fee-payment" element={<OnlineFeePayment />} />
          <Route path="infrastructure" element={<Infrastructure />} />
          <Route path="in-campus-hostels" element={<Hostels />} />
          <Route path="hostels" element={<Navigate to="/in-campus-hostels" replace />} />
          <Route path="canteen-and-cafetaria" element={<CanteenCafeteria />} />
          <Route path="gymnasium-and-sports" element={<GymnasiumSports />} />
          <Route path="grievances-redressal-cell" element={<GrievanceCell />} />
          <Route path="anti-ragging-cell" element={<AntiRaggingCell />} />
          <Route path="mandatory-disclosure" element={<MandatoryDisclosure />} />
          <Route path="academic-calendar" element={<AcademicCalendar />} />
          <Route path="academic-regulations" element={<AcademicRegulations />} />
          <Route path="syllabus" element={<Syllabus />} />
          <Route path="alumni" element={<Alumni />} />
          <Route path="iqac" element={<Iqac />} />
          <Route path="nirf" element={<Nirf />} />
          <Route path="faq" element={<Faq />} />
          <Route path="agtsd-2026" element={<Conference />} />
          <Route path="awards-achievements" element={<AwardsAchievements />} />
          <Route path=":pageSlug" element={<ReferencePage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
