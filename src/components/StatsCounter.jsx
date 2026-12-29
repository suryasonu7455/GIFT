import { useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { achievementBackground, stats } from '../data/homeData'

export default function StatsCounter() {
  const ref = useRef(null)
  const trackRef = useRef(null)
  const [counts, setCounts] = useState(stats.map(() => 0))

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      const duration = 1400
      const start = performance.now()
      const tick = now => {
        const progress = Math.min((now - start) / duration, 1)
        setCounts(stats.map(item => Math.round(item.value * (1 - Math.pow(1 - progress, 3)))))
        if (progress < 1) requestAnimationFrame(tick)
      }
      requestAnimationFrame(tick)
      observer.disconnect()
    }, { threshold: 0.35 })
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  const scroll = direction => {
    const track = trackRef.current
    if (!track) return
    const maxScroll = track.scrollWidth - track.clientWidth
    const atStart = track.scrollLeft <= 1
    const atEnd = track.scrollLeft >= maxScroll - 1
    if (direction < 0 && atStart) {
      track.scrollTo({ left: maxScroll, behavior: 'smooth' })
      return
    }
    if (direction > 0 && atEnd) {
      track.scrollTo({ left: 0, behavior: 'smooth' })
      return
    }
    track.scrollBy({ left: direction * track.clientWidth, behavior: 'smooth' })
  }

  return (
    <section
      ref={ref}
      className="relative overflow-hidden bg-[#2a2419] py-10 text-white md:py-12"
      style={{ backgroundImage: `url(${achievementBackground})`, backgroundPosition: 'center', backgroundSize: 'cover' }}
    >
      <div className="absolute inset-0 bg-[#2a2419]/90"/>
      <div className="container-gift relative">
        <div className="mb-6 text-center">
          <h2 className="heading-serif text-2xl font-bold tracking-wide text-white">INSTITUTE ACHIEVEMENTS</h2>
          <div className="relative mx-auto mt-3 h-px w-[125px] bg-white/40">
            <span className="absolute left-1/2 top-1/2 h-[3px] w-[30px] -translate-x-1/2 -translate-y-1/2 bg-[#ffbd0a]"/>
          </div>
          <p className="mt-4 text-sm leading-6 text-white">Only Institute in the State of Odisha awarded with &apos;NAAC A++&apos; Grade</p>
        </div>
        <div className="relative mx-auto max-w-[1100px] px-8 sm:px-12">
          <button type="button" onClick={() => scroll(-1)} aria-label="Previous institute achievements" className="absolute left-0 top-10 z-10 flex h-9 w-9 items-center justify-center bg-[#0b2545] text-white transition-colors hover:bg-[#ffbd0a] hover:text-[#0b2545]">
            <ChevronLeft size={20}/>
          </button>
          <div ref={trackRef} className="flex snap-x snap-mandatory overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {stats.map((stat, index) => (
              <div key={stat.label} className="w-1/2 shrink-0 snap-start px-2 text-center sm:px-3 md:w-1/4">
                <div className="mx-auto flex h-24 w-24 items-center justify-center bg-[#ffbd0a] shadow-lg md:h-28 md:w-28" style={{ clipPath: 'polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)' }}>
                  <div className="flex items-baseline justify-center text-white">
                    <span className="heading-serif text-2xl font-bold md:text-3xl">{counts[index]}</span>
                    <span className="ml-1 text-xs font-bold md:text-sm">{stat.suffix}</span>
                  </div>
                </div>
                <h3 className="mt-2 text-sm font-bold leading-5 text-white md:text-base">{stat.label}</h3>
              </div>
            ))}
          </div>
          <button type="button" onClick={() => scroll(1)} aria-label="Next institute achievements" className="absolute right-0 top-10 z-10 flex h-9 w-9 items-center justify-center bg-[#0b2545] text-white transition-colors hover:bg-[#ffbd0a] hover:text-[#0b2545]">
            <ChevronRight size={20}/>
          </button>
        </div>
        <p className="mt-6 text-center text-sm font-light leading-6 text-white">The Top Engineering and Management College in Eastern India.</p>
      </div>
    </section>
  )
}
