import { Phone, Mail, Send } from 'lucide-react'
import { Link } from 'react-router-dom'
import { INSTITUTE_INFO } from '../data/navigation'

export default function TopBar() {
  return (
    <div className="bg-gift-brand-yellow text-gift-brand-ink text-[12px]">
      <div className="container-gift relative flex h-[110px] justify-center pt-3 sm:h-[116px] md:h-[124px] min-[1200px]:h-[130px] min-[1200px]:justify-start min-[1200px]:pt-0">
        <div className="text-center min-[1200px]:absolute min-[1200px]:left-[135px] min-[1200px]:top-[17px] min-[1200px]:w-[620px]">
          <Link to="/" className="block whitespace-nowrap font-heading text-[16px] font-bold leading-[1.05] text-gift-brand-blue drop-shadow-sm sm:text-[21px] md:text-[26px] min-[1200px]:text-[38px]">GIFT Autonomous Bhubaneswar</Link>
          <p className="mt-1 text-[7px] font-bold leading-tight text-gift-brand-ink sm:text-[8px] md:text-[9px] min-[1200px]:text-[11px]">An Institution with A++ Grade by NAAC | UGC | Approved by UGC / AICTE / Govt. of Odisha</p>
        </div>
        <div className="absolute left-1/2 top-[48px] flex -translate-x-1/2 items-center gap-3 whitespace-nowrap text-[10px] sm:top-[53px] md:top-[66px] md:text-xs min-[1200px]:left-auto min-[1200px]:right-0 min-[1200px]:top-[39px] min-[1200px]:ml-0 min-[1200px]:translate-x-0">
          <a href={`tel:${INSTITUTE_INFO.phone}`} className="flex items-center gap-1.5"><Phone size={12}/> {INSTITUTE_INFO.phoneDisplay}</a>
          <a href={`mailto:${INSTITUTE_INFO.email}`} className="flex items-center gap-1.5"><Mail size={12}/> {INSTITUTE_INFO.email}</a>
        </div>
        <Link to="/admission-inquiry" className="absolute left-1/2 top-[74px] flex h-[28px] -translate-x-1/2 items-center gap-2 rounded bg-gift-brand-cta px-4 text-[10px] font-bold text-white hover:bg-academic-navy md:top-[88px] md:h-[30px] md:text-xs min-[1200px]:left-auto min-[1200px]:right-0 min-[1200px]:top-[59px] min-[1200px]:h-[59px] min-[1200px]:translate-x-0 min-[1200px]:px-6 min-[1200px]:text-sm">
          <Send size={13}/> Admission Enquiry Form
        </Link>
      </div>
    </div>
  )
}
