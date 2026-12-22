import { useEffect, useRef, useState } from 'react'
import { stats } from '../data/homeData'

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
    <section ref={ref} className="bg-academic-navy py-10 text-white">
      <div className="container-gift grid grid-cols-2 lg:grid-cols-4">
        {stats.map((stat, i) => (
          <div key={stat.label} className="text-center py-5 border-r last:border-r-0 border-white/20">
            <div className="text-4xl md:text-5xl font-bold heading-serif text-academic-amber">{counts[i]}{stat.suffix}</div>
            <div className="mt-2 text-sm font-bold tracking-wide">{stat.label}</div>
          </div>
        ))}
      </div>
    </section>
  )
}
