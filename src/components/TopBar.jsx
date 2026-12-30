import { Phone, Mail, Send } from 'lucide-react'
import { Link } from 'react-router-dom'
import { INSTITUTE_INFO } from '../data/navigation'

export default function TopBar() {
  return (
    <div className="bg-[#fff3b0] text-gift-brand-ink">
      <div className="container-gift grid h-[62px] grid-cols-[1fr_auto] items-center gap-3 md:h-[72px]">
        <div className="mx-auto flex w-full max-w-[620px] flex-col items-center text-center md:max-w-none">
          <div className="heading-serif whitespace-nowrap text-[clamp(14px,2.6vw,34px)] font-bold leading-tight text-[#4d73d8]">
            GIFT Autonomous Bhubaneswar
          </div>
          <div className="whitespace-nowrap text-[clamp(5px,0.72vw,8px)] font-bold leading-tight text-[#e0002b]">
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
