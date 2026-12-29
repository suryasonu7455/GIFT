import { useEffect, useRef, useState } from 'react'
import { stats } from '../data/homeData'
import campusImage from '../assets/gift-autonomous-college-bhubaneswar2-1.jpg'

export default function StatsCounter() {
  const ref = useRef(null)
  const [counts, setCounts] = useState(stats.map(() => 0))
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      const duration = 1400
      const start = performance.now()
      const tick = now => {
        const progress = Math.min((now - start) / duration, 1)
        setCounts(stats.map(item => Math.round(item.value * (1 - Math.pow(1-progress, 3)))))
        if (progress < 1) requestAnimationFrame(tick)
      }
      requestAnimationFrame(tick)
      observer.disconnect()
    }, { threshold: .35 })
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])
  return (
    <section ref={ref} className="relative overflow-hidden bg-academic-navy py-10 text-white md:py-12">
      <img src={campusImage} alt="" aria-hidden="true" className="absolute inset-0 h-full w-full object-cover"/>
      <div className="absolute inset-0 bg-black/70"/>
      <div className="container-gift relative">
        <div className="mb-5 text-center">
          <h2 className="heading-serif text-lg font-bold tracking-wide text-white md:text-xl">INSTITUTE ACHIEVEMENTS</h2>
          <p className="mt-1 text-xs text-white/80">Only Institute in the State of Odisha awarded with NAAC A++ Grade</p>
        </div>
        <div className="grid grid-cols-2 items-center justify-items-center gap-x-3 gap-y-7 md:grid-cols-4">
          {stats.map((stat, i) => (
            <div key={stat.label} className="flex h-24 w-24 rotate-45 items-center justify-center bg-[#f6c221] shadow-lg md:h-28 md:w-28">
              <div className="-rotate-45 px-1 text-center text-academic-navy">
                <div className="heading-serif text-2xl font-bold md:text-3xl">{counts[i]}{stat.suffix}</div>
                <div className="mt-1 max-w-[90px] text-[9px] font-bold leading-3 md:text-[10px]">{stat.label}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
