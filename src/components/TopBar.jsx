import { Phone, Mail, Send } from 'lucide-react'
import { Link } from 'react-router-dom'
import { INSTITUTE_INFO } from '../data/navigation'

export default function TopBar() {
  return (
    <div className="bg-[#fff5cc] text-gift-brand-ink">
      <div className="container-gift flex h-12 items-center justify-end gap-2 sm:gap-4">
        <div className="flex items-center gap-1 whitespace-nowrap text-[7px] sm:gap-1.5 sm:text-[11px] md:text-xs">
          <a href={`tel:${INSTITUTE_INFO.phone}`} className="flex items-center gap-1.5"><Phone size={12}/> {INSTITUTE_INFO.phone}</a>
          <a href={`mailto:${INSTITUTE_INFO.email}`} className="flex items-center gap-1.5"><Mail size={12}/> {INSTITUTE_INFO.email}</a>
        </div>
        <Link to="/admission-inquiry" className="flex h-7 shrink-0 items-center gap-1 rounded bg-[#1176a7] px-2 text-[7px] font-bold text-white hover:bg-academic-navy sm:h-8 sm:px-3 sm:text-[10px] md:text-xs">
          <Send size={11}/> Admission Enquiry Form
        </Link>
      </div>
    </div>
  )
}
