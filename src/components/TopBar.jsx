import { Phone, Mail, Send } from 'lucide-react'
import { Link } from 'react-router-dom'
import { INSTITUTE_INFO } from '../data/navigation'

export default function TopBar() {
  return (
    <div className="bg-[#FBECA5] text-[#312C66] text-[12px]">
      <div className="container-gift h-[58px] sm:h-[68px] md:h-[82px] flex items-center">
        <div className="hidden md:block w-[72px] shrink-0"/>
        <div className="flex-1 text-center">
          <Link to="/" className="block whitespace-nowrap text-[#4f74ff] font-heading text-[16px] sm:text-[21px] md:text-[34px] leading-[1.05] font-bold drop-shadow-sm">GIFT Autonomous Bhubaneswar</Link>
          <p className="mt-1 text-[7px] sm:text-[8px] md:text-[10px] leading-tight font-bold text-[#312C66]">An Institution with A++ Grade by NAAC | UGC / AICTE / Govt. of Odisha</p>
        </div>
        <div className="hidden lg:flex items-center gap-4 ml-5">
          <a href={`tel:${INSTITUTE_INFO.phone}`} className="flex items-center gap-1.5"><Phone size={13}/> {INSTITUTE_INFO.phoneDisplay}</a>
          <a href={`mailto:${INSTITUTE_INFO.email}`} className="flex items-center gap-1.5"><Mail size={13}/> {INSTITUTE_INFO.email}</a>
        </div>
        <Link to="/admission-inquiry" className="hidden xl:flex h-[54px] ml-5 items-center gap-2 px-5 rounded bg-[#2176a8] text-white font-bold hover:bg-academic-navy">
          <Send size={13}/> Admission Enquiry Form
        </Link>
      </div>
    </div>
  )
}
