import { useEffect, useState } from 'react'
import { ArrowUp, CreditCard, Facebook, Instagram, Linkedin, MessageCircle, Twitter, View, Youtube } from 'lucide-react'
import { floatingLinks } from '../data/floatingLinks'

const icons = {
  payment: CreditCard,
  whatsapp: MessageCircle,
  facebook: Facebook,
  twitter: Twitter,
  youtube: Youtube,
  linkedin: Linkedin,
  instagram: Instagram,
  tour: View,
}

export default function FloatingActions() {
  const [showBackToTop, setShowBackToTop] = useState(false)

  useEffect(() => {
    const updateVisibility = () => setShowBackToTop(window.scrollY > 300)
    updateVisibility()
    window.addEventListener('scroll', updateVisibility, { passive: true })
    return () => window.removeEventListener('scroll', updateVisibility)
  }, [])

  return (
    <>
      <nav className="fixed right-0 top-1/2 -translate-y-1/2 z-50 flex flex-col items-end gap-1" aria-label="Quick links">
        {floatingLinks.map(({ label, href, icon, colorClass }) => {
          const Icon = icons[icon]
          const isTour = icon === 'tour'

          return (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              title={label}
              className={`group flex h-10 w-10 items-center overflow-hidden rounded-l-md text-white transition-all duration-300 ease-out hover:w-44 hover:pl-3 focus-visible:w-44 focus-visible:pl-3 ${colorClass}`}
            >
              <span className={`flex h-10 w-10 shrink-0 items-center justify-center ${isTour ? 'flex-col gap-0 group-hover:flex-row group-hover:gap-1' : ''}`}>
                <Icon size={isTour ? 15 : 19} aria-hidden="true"/>
                {isTour && <span className="text-[9px] font-bold leading-none">360°</span>}
              </span>
              <span className="max-w-0 overflow-hidden whitespace-nowrap opacity-0 transition-all duration-300 ease-out group-hover:mr-2 group-hover:max-w-[120px] group-hover:opacity-100 group-focus-visible:mr-2 group-focus-visible:max-w-[120px] group-focus-visible:opacity-100">
                {label}
              </span>
            </a>
          )
        })}
      </nav>
      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label="Back to top"
        title="Back to top"
        className={`fixed bottom-6 right-5 z-50 flex h-11 w-11 items-center justify-center rounded-full bg-[#f5b800] text-[#0b2545] shadow-lg transition-all duration-300 ease-out ${showBackToTop ? 'translate-y-0 opacity-100 pointer-events-auto' : 'translate-y-6 opacity-0 pointer-events-none'}`}
      >
        <ArrowUp size={21} aria-hidden="true"/>
      </button>
    </>
  )
}
