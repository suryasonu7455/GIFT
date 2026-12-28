import { Link } from 'react-router-dom'
import { MapPin, Phone, Mail, Facebook, Instagram, Youtube, Linkedin } from 'lucide-react'
import { INSTITUTE_INFO } from '../data/navigation'
import campusRoadMap from '../assets/gift-engineering-college-road-map.webp'

const socialLinks = [
  { label: 'Facebook', href: 'https://www.facebook.com/gift.edu.in', Icon: Facebook },
  { label: 'Instagram', href: 'https://www.instagram.com/gift_bbsr_timeline/', Icon: Instagram },
  { label: 'YouTube', href: 'https://www.youtube.com/channel/UCWOcEPamRSok5TZHdGX6JnQ', Icon: Youtube },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/company/gandhi-institute-for-technology', Icon: Linkedin },
]

export default function Footer() {
  return (
    <footer className="bg-[#1a1a1a] text-slate-200">
      <div className="container-gift py-12 grid md:grid-cols-2 lg:grid-cols-4 gap-10">
        <div>
          <h3 className="heading-serif text-xl text-white mb-5">GIFT Autonomous</h3>
          <p className="text-sm leading-6 text-slate-300">Gandhi Institute for Technology (GIFT), a leading autonomous engineering institution in Odisha.</p>
          <a href="https://www.google.com/maps/dir/?api=1&destination=GIFT+Autonomous,+Bhubaneswar" target="_blank" rel="noreferrer" className="mt-5 block" aria-label="Open directions to GIFT Autonomous">
            <img src={campusRoadMap} alt="Road map and distances to GIFT Autonomous College from Bhubaneswar railway station, airport and bus stand" className="w-full max-w-[320px] aspect-[713/466] object-contain bg-white" loading="lazy"/>
            <span className="mt-2 inline-flex items-center gap-1 text-xs font-bold text-academic-amber">Campus directions <MapPin size={13}/></span>
          </a>
          <div className="flex gap-3 mt-5">
            {socialLinks.map(({ label, href, Icon }) => <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={label} title={label} className="w-9 h-9 rounded-full border border-white/20 flex items-center justify-center hover:bg-academic-amber hover:text-academic-navy"><Icon size={16}/></a>)}
          </div>
        </div>
        <div>
          <h3 className="heading-serif text-xl text-white mb-5">Quick Links</h3>
          <div className="grid grid-cols-2 gap-2 text-sm">
            <Link to="/about-the-institute" className="hover:text-academic-amber">About Institute</Link>
            <Link to="/admission-inquiry" className="hover:text-academic-amber">Admissions</Link>
            <Link to="/placement" className="hover:text-academic-amber">Placements</Link>
            <Link to="/infrastructure" className="hover:text-academic-amber">Infrastructure</Link>
            <Link to="/in-campus-hostels" className="hover:text-academic-amber">Hostels</Link>
            <Link to="/awards-achievements" className="hover:text-academic-amber">Awards</Link>
          </div>
        </div>
        <div>
          <h3 className="heading-serif text-xl text-white mb-5">Campus Address</h3>
          <div className="flex gap-3 text-sm leading-6"><MapPin className="text-academic-amber shrink-0" size={18}/><span>{INSTITUTE_INFO.campusAddress}</span></div>
          <div className="flex gap-3 text-sm mt-3"><Phone className="text-academic-amber shrink-0" size={18}/><span>{INSTITUTE_INFO.phoneDisplay}</span></div>
          <div className="flex gap-3 text-sm mt-3"><Mail className="text-academic-amber shrink-0" size={18}/><span>{INSTITUTE_INFO.email}</span></div>
        </div>
        <div>
          <h3 className="heading-serif text-xl text-white mb-5">City Office</h3>
          <div className="flex gap-3 text-sm leading-6"><MapPin className="text-academic-amber shrink-0" size={18}/><span>{INSTITUTE_INFO.cityOfficeAddress}</span></div>
          <p className="mt-5 text-sm">Admission Help Desk<br/><b className="text-academic-amber">{INSTITUTE_INFO.phoneDisplay}</b></p>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-gift h-14 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-400">
          <span>{INSTITUTE_INFO.copyright}</span>
          <span>Privacy Policy · Terms</span>
        </div>
      </div>
    </footer>
  )
}
