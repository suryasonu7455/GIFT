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
        <Link to="/admission-inquiry" className="group flex h-8 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-md bg-gradient-to-r from-[#1b8bb8] to-[#0d6f9e] px-2.5 text-[9px] font-extrabold tracking-wide text-white shadow-[0_3px_8px_rgba(13,111,158,0.3)] ring-1 ring-white/60 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_6px_14px_rgba(13,111,158,0.4)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-academic-navy sm:h-9 sm:px-3 sm:text-xs md:h-10 md:px-4 md:text-sm">
          <Send size={14} className="transition-transform group-hover:translate-x-0.5"/> Admission Enquiry Form
        </Link>
      </div>
    </div>
  )
}
