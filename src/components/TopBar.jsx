import { Phone, Mail, Send } from 'lucide-react'
import { Link } from 'react-router-dom'
import { INSTITUTE_INFO } from '../data/navigation'

export default function TopBar() {
  return (
    <div className="bg-[#fff3b0] text-gift-brand-ink">
      <div className="container-gift grid h-[70px] grid-cols-[1fr_auto] items-center gap-3 md:h-[86px]">
        <div className="text-center md:text-left">
          <div className="heading-serif text-[15px] font-bold leading-tight text-[#4d73d8] sm:text-xl md:ml-[22%] md:text-[31px]">
            GIFT Autonomous Bhubaneswar
          </div>
          <div className="text-[6px] font-bold leading-tight text-[#e0002b] sm:text-[9px] md:ml-[22%] md:text-[11px]">
            An Institution with A++ Grade by NAAC | Approved by UGC / AICTE / Govt. of Odisha
          </div>
        </div>
        <div className="hidden items-center gap-5 xl:flex">
          <a href={`tel:${INSTITUTE_INFO.phone}`} className="flex items-center gap-2 whitespace-nowrap text-sm font-bold"><Phone size={18} className="text-academic-navy"/> {INSTITUTE_INFO.phoneDisplay}</a>
          <a href={`mailto:${INSTITUTE_INFO.email}`} className="flex items-center gap-2 whitespace-nowrap text-sm font-bold"><Mail size={17} className="text-academic-navy"/> {INSTITUTE_INFO.email}</a>
          <Link to="/admission-inquiry" className="flex h-12 items-center gap-2 whitespace-nowrap rounded bg-[#177da8] px-7 text-sm font-bold text-white hover:bg-academic-navy">
            <Send size={16}/> Admission Enquiry Form
          </Link>
        </div>
        <Link to="/admission-inquiry" className="flex h-9 items-center gap-1 rounded bg-[#177da8] px-3 text-[9px] font-bold text-white md:hidden">
          <Send size={12}/> Enquiry
        </Link>
      </div>
    </div>
  )
}
