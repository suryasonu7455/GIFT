import { useEffect, useState } from 'react'
import { ChevronLeft, ChevronRight, CreditCard, Facebook, Instagram, Linkedin, MessageCircle, Twitter, Youtube } from 'lucide-react'
import heroMain from '../assets/top-10-best-engineering-colleges-in-bhubaneswar.webp'
import heroCampus from '../assets/gift-autonomous-college-bhubaneswar2-1.jpg'
import heroActivity from '../assets/12023-e1691263865609.jpg'
import { heroSlides } from '../data/homeData'

const slideImages = [heroMain, heroCampus, heroActivity]
const socialLinks = [
  { label: 'Online Fee Payment', href: '/online-fee-payment', icon: CreditCard, color: 'bg-[#1356A2]' },
  { label: 'WhatsApp', href: 'https://wa.me/917873008163', icon: MessageCircle, color: 'bg-[#25D366]' },
  { label: 'Facebook', href: 'https://www.facebook.com/gift.edu.in', icon: Facebook, color: 'bg-[#1877F2]' },
  { label: 'Twitter', href: 'https://twitter.com/giftbbsr', icon: Twitter, color: 'bg-[#1DA1F2]' },
  { label: 'YouTube', href: 'https://www.youtube.com/channel/UCWOcEPamRSok5TZHdGX6JnQ', icon: Youtube, color: 'bg-[#FF0000]' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/company/gandhi-institute-for-technology', icon: Linkedin, color: 'bg-[#0A66C2]' },
  { label: 'Instagram', href: 'https://www.instagram.com/gift_bbsr_timeline/', icon: Instagram, color: 'bg-[#C13584]' },
]

export default function HeroSlider() {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const [failed, setFailed] = useState({})

  useEffect(() => {
    if (paused) return undefined
    const timer = setInterval(() => setIndex(value => (value + 1) % heroSlides.length), 5500)
    return () => clearInterval(timer)
  }, [paused])

  const move = delta => setIndex(value => (value + delta + heroSlides.length) % heroSlides.length)

  return (
    <section onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} className="relative flex min-h-[450px] items-center overflow-hidden bg-academic-navy md:min-h-[510px]">
      {heroSlides.map((slide, slideIndex) => (
        <div key={slide.image} aria-hidden={slideIndex !== index} className={`absolute inset-0 transition-opacity duration-700 ${slideIndex === index ? 'opacity-100' : 'opacity-0'}`}>
          {failed[slideIndex]
            ? <div className="h-full w-full bg-gradient-to-r from-academic-navy-dark to-academic-blue"/>
            : <img src={slideImages[slideIndex]} alt="" className="h-full w-full object-cover object-center" onError={() => setFailed(value => ({ ...value, [slideIndex]: true }))}/>}
          <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/45 to-black/20"/>
          {slideIndex === index && <div className="absolute inset-0 flex items-center">
            <div className="container-gift text-white">
              <h1 className="ml-12 max-w-[430px] font-heading text-[28px] font-normal leading-[1.2] sm:ml-16 sm:text-4xl md:ml-[7%] md:text-[40px]">{slide.title}</h1>
              {slide.subtitle && <p className="ml-12 mt-4 max-w-[430px] text-sm leading-6 text-slate-100 sm:ml-16 md:ml-[7%] md:text-base">{slide.subtitle}</p>}
            </div>
          </div>}
        </div>
      ))}
      <button onClick={() => move(-1)} className="absolute left-[5%] top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-gift-brand-yellow text-academic-navy hover:bg-white md:h-16 md:w-16" aria-label="Previous slide"><ChevronLeft size={25}/></button>
      <button onClick={() => move(1)} className="absolute right-[5%] top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-gift-brand-yellow text-academic-navy hover:bg-white md:h-16 md:w-16" aria-label="Next slide"><ChevronRight size={25}/></button>
      <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-2 md:bottom-5" aria-label="Choose slide">
        {heroSlides.map((_, slideIndex) => <button key={slideIndex} onClick={() => setIndex(slideIndex)} aria-label={`Slide ${slideIndex + 1}`} aria-current={slideIndex === index} className={`h-2.5 rounded-full transition-all ${slideIndex === index ? 'w-8 bg-academic-amber' : 'w-2.5 bg-white/70'}`}/>)}
      </div>
      <div className="fixed right-0 top-[38%] z-40 hidden flex-col md:flex" aria-label="Social and payment links">
        {socialLinks.map(({ label, href, icon: Icon, color }) => {
          const external = href.startsWith('http')
          return <a key={label} href={href} target={external ? '_blank' : undefined} rel={external ? 'noreferrer' : undefined} aria-label={label} title={label} className={`flex h-10 w-10 items-center justify-center text-white ${color}`}><Icon size={18}/></a>
        })}
      </div>
    </section>
  )
}
