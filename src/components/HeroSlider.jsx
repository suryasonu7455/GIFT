import { useEffect, useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import heroMain from '../assets/top-10-best-engineering-colleges-in-bhubaneswar.webp'
import heroCampus from '../assets/gift-autonomous-college-bhubaneswar2-1.jpg'
import heroActivity from '../assets/12023-e1691263865609.jpg'
import { heroSlides } from '../data/homeData'

export default function HeroSlider() {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const slideImages = [heroMain, heroCampus, heroActivity]
  const [failed, setFailed] = useState({})
  useEffect(() => {
    if (paused) return undefined
    const timer = setInterval(() => setIndex(v => (v + 1) % heroSlides.length), 5500)
    return () => clearInterval(timer)
  }, [paused])
  const move = delta => setIndex(v => (v + delta + heroSlides.length) % heroSlides.length)
  return (
    <section onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} className="relative min-h-[420px] sm:min-h-[460px] md:min-h-[520px] flex items-center py-12 md:py-16 overflow-hidden bg-academic-navy">
      {heroSlides.map((slide, i) => (
        <div key={slide.image} className={`absolute inset-0 transition-opacity duration-700 ${i === index ? 'opacity-100' : 'opacity-0'}`}>
          {failed[i] ? <div className="w-full h-full bg-gradient-to-r from-academic-navy-dark to-academic-blue"/> :
            <img src={slideImages[i]} alt={slide.title} className="w-full h-full object-cover object-center" onError={() => setFailed(value => ({ ...value, [i]: true }))}/>}
          <div className="absolute inset-0 bg-gradient-to-r from-[#071F43]/90 via-[#071F43]/70 to-[#071F43]/20"/>
          <div className="absolute right-[5%] top-1/2 -translate-y-1/2 hidden lg:block text-[260px] leading-none font-black text-white/[0.08] select-none">GIFT</div>
          <div className="absolute inset-0 flex items-center">
            <div className="container-gift text-white">
              <div className="border-l-4 border-academic-amber pl-4 md:pl-5 max-w-3xl">
                <p className="text-academic-amber font-bold tracking-[2px] md:tracking-[3px] text-[9px] sm:text-xs md:text-sm mb-3">WELCOME TO GIFT AUTONOMOUS</p>
                <h1 className="heading-serif text-[28px] sm:text-4xl md:text-5xl font-bold leading-[1.12]">{slide.title}</h1>
                <p className="mt-3 md:mt-4 text-sm sm:text-base md:text-xl text-slate-100">{slide.subtitle}</p>
                {i === index && <Link to="/admission-inquiry" className="inline-flex mt-4 md:mt-6 px-5 md:px-6 py-2.5 md:py-3 text-sm md:text-base bg-academic-amber text-academic-navy-dark font-bold hover:bg-white">Admission Inquiry</Link>}
              </div>
            </div>
          </div>
        </div>
      ))}
      <button onClick={() => move(-1)} className="absolute left-2 md:left-3 top-1/2 -translate-y-1/2 w-8 h-8 md:w-10 md:h-10 rounded-full bg-white/20 text-white flex items-center justify-center hover:bg-academic-amber" aria-label="Previous"><ChevronLeft size={20}/></button>
      <button onClick={() => move(1)} className="absolute right-2 md:right-3 top-1/2 -translate-y-1/2 w-8 h-8 md:w-10 md:h-10 rounded-full bg-white/20 text-white flex items-center justify-center hover:bg-academic-amber" aria-label="Next"><ChevronRight size={20}/></button>
      <div className="absolute bottom-5 left-1/2 -translate-x-1/2 flex gap-2">
        {heroSlides.map((_, i) => <button key={i} onClick={() => setIndex(i)} aria-label={`Slide ${i+1}`} className={`h-2.5 rounded-full transition-all ${i === index ? 'w-8 bg-academic-amber' : 'w-2.5 bg-white/70'}`}/>)}
      </div>
      <div className="fixed right-0 top-[38%] z-40 hidden md:flex flex-col">
        {[
          ['W','bg-[#25D366]'],
          ['f','bg-[#1877F2]'],
          ['t','bg-[#1DA1F2]'],
          ['▶','bg-[#FF0000]'],
          ['in','bg-[#0A66C2]'],
          ['◎','bg-[#C13584]'],
        ].map(([label,color]) => <a key={label} href="#" aria-label={label} className={`w-10 h-10 flex items-center justify-center text-white font-bold ${color}`}>{label}</a>)}
      </div>
    </section>
  )
}
