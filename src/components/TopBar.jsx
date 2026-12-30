import { Phone, Mail, Send } from 'lucide-react'
import { Link } from 'react-router-dom'
import { INSTITUTE_INFO } from '../data/navigation'

export default function TopBar() {
  return (
    <div className="sticky top-0 z-[52] bg-[#fff3b0] text-gift-brand-ink">
      <div className="container-gift grid min-h-[62px] grid-cols-1 items-center gap-1 py-2 md:min-h-[72px] md:grid-cols-[minmax(250px,1fr)_auto] md:py-1">
        <div className="mx-auto flex w-full flex-col items-center text-center md:ml-0">
          <div className="heading-serif whitespace-nowrap text-[clamp(12px,2.5vw,34px)] font-bold leading-tight text-[#4d73d8]">
            GIFT Autonomous Bhubaneswar
          </div>
          <div className="whitespace-nowrap text-[clamp(4.5px,0.68vw,8px)] font-bold leading-tight text-[#e0002b]">
            An Institution with A++ Grade by NAAC | Approved by UGC / AICTE / Govt. of Odisha
          </div>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-1.5 md:justify-end md:gap-3">
          <a href={`tel:${INSTITUTE_INFO.phone}`} className="flex items-center gap-1 whitespace-nowrap text-[clamp(8px,0.75vw,14px)] font-bold"><Phone size={12} className="text-academic-navy"/> {INSTITUTE_INFO.phoneDisplay}</a>
          <a href={`mailto:${INSTITUTE_INFO.email}`} className="flex items-center gap-1 whitespace-nowrap text-[clamp(8px,0.75vw,14px)] font-bold"><Mail size={12} className="text-academic-navy"/> {INSTITUTE_INFO.email}</a>
          <Link to="/admission-inquiry" className="flex h-8 items-center gap-1 whitespace-nowrap rounded bg-[#177da8] px-2.5 text-[clamp(8px,0.75vw,14px)] font-bold text-white hover:bg-academic-navy md:h-10 md:px-4">
            <Send size={12}/> Admission Enquiry Form
          </Link>
        </div>
      </div>
    </div>
  )
}
