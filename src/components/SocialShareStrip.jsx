import { CreditCard, Facebook, Globe, Instagram, Linkedin, MessageCircle, Twitter, Youtube } from 'lucide-react'
import { homeSocialLinks } from '../data/homeData'

const icons = {
  payment: CreditCard,
  whatsapp: MessageCircle,
  facebook: Facebook,
  twitter: Twitter,
  youtube: Youtube,
  linkedin: Linkedin,
  instagram: Instagram,
  tour: Globe,
}

export default function SocialShareStrip() {
  return (
    <nav className="fixed right-0 top-1/2 -translate-y-1/2 z-40 hidden flex-col lg:flex" aria-label="Social and payment links">
      {homeSocialLinks.map(({ label, href, icon, color }) => {
        const Icon = icons[icon]
        const external = href.startsWith('http')
        return (
          <a
            key={label}
            href={href}
            target={external ? '_blank' : undefined}
            rel={external ? 'noreferrer' : undefined}
            aria-label={label}
            title={label}
            className="flex h-9 w-9 items-center justify-center text-white transition-opacity hover:opacity-80"
            style={{ backgroundColor: color }}
          >
            <Icon size={17}/>
          </a>
        )
      })}
    </nav>
  )
}
