import { useEffect, useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import heroMain from '../assets/top-10-best-engineering-colleges-in-bhubaneswar.webp'
import heroCampus from '../assets/gift-autonomous-college-bhubaneswar2-1.jpg'
import heroActivity from '../assets/12023-e1691263865609.jpg'
import { heroSlides } from '../data/homeData'

const slideImages = [heroMain, heroCampus, heroActivity]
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
    <section onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} className="relative z-0 flex min-h-[360px] items-center overflow-hidden bg-academic-navy md:min-h-[580px] lg:min-h-[620px]">
      <div className="absolute inset-0 flex transition-transform duration-700 ease-in-out" style={{ transform: `translateX(-${index * 100}%)` }}>
        {heroSlides.map((slide, slideIndex) => (
          <div key={slide.image} aria-hidden={slideIndex !== index} className="relative h-full w-full shrink-0">
            {failed[slideIndex]
              ? <div className="h-full w-full bg-academic-navy"/>
              : <img src={slideImages[slideIndex]} alt="" className="h-full w-full object-cover object-center" onError={() => setFailed(value => ({ ...value, [slideIndex]: true }))}/>}
          </div>
        ))}
      </div>
      <button onClick={() => move(-1)} className="absolute inset-y-0 left-0 z-10 w-1/2 cursor-w-resize" aria-label="Previous slide"/>
      <button onClick={() => move(1)} className="absolute inset-y-0 right-0 z-10 w-1/2 cursor-e-resize" aria-label="Next slide"/>
      <button onClick={() => move(-1)} className="absolute left-[2%] top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.75)] md:h-14 md:w-14" aria-label="Previous slide with arrow">
        <ChevronLeft className="h-8 w-8 md:h-10 md:w-10" strokeWidth={3}/>
      </button>
      <button onClick={() => move(1)} className="absolute right-[2%] top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.75)] md:h-14 md:w-14" aria-label="Next slide with arrow">
        <ChevronRight className="h-8 w-8 md:h-10 md:w-10" strokeWidth={3}/>
      </button>
      <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-2 md:bottom-5" aria-label="Choose slide">
        {heroSlides.map((_, slideIndex) => <button key={slideIndex} onClick={() => setIndex(slideIndex)} aria-label={`Slide ${slideIndex + 1}`} aria-current={slideIndex === index} className={`h-2.5 rounded-full transition-all ${slideIndex === index ? 'w-8 bg-academic-amber' : 'w-2.5 bg-white/70'}`}/>)}
      </div>
    </section>
  )
}
