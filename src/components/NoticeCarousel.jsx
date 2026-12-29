import { useRef } from 'react'
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { notices } from '../data/notices'

export default function NoticeCarousel() {
  const trackRef = useRef(null)

  const scroll = direction => {
    const track = trackRef.current
    if (!track) return
    const visibleCards = window.innerWidth >= 1024 ? 3 : window.innerWidth >= 640 ? 2 : 1
    track.scrollBy({ left: direction * track.clientWidth / visibleCards, behavior: 'smooth' })
  }

  return (
    <section className="bg-[#f7f7f7] py-9 md:py-12" aria-labelledby="notices-title">
      <div className="container-gift">
        <div className="mb-5 text-center">
          <h2 id="notices-title" className="section-title text-2xl md:text-3xl">Notice &amp; Announcements</h2>
        </div>
        <div className="relative">
          <button type="button" onClick={() => scroll(-1)} aria-label="Previous announcements" className="absolute -left-3 top-1/2 z-10 flex h-9 w-9 -translate-y-1/2 items-center justify-center bg-[#242424] text-white hover:bg-academic-amber hover:text-academic-navy md:-left-4"><ChevronLeft size={18}/></button>
          <div ref={trackRef} className="flex snap-x snap-mandatory overflow-x-auto scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {notices.map(notice => (
              <article key={notice.title} className="w-full shrink-0 snap-start px-2 sm:w-1/2 lg:w-1/3">
                <div className="flex min-h-[190px] h-full flex-col border border-slate-200 bg-white p-4 shadow-sm">
                  <p className="text-[10px] font-bold text-academic-gold">{notice.date}</p>
                  <h3 className="mt-2 text-sm font-bold leading-5 text-academic-navy">{notice.title}</h3>
                  <p className="mt-2 line-clamp-3 text-xs leading-5 text-slate-600">{notice.text}</p>
                  <Link to={notice.to} className="mt-auto inline-flex items-center gap-1 pt-3 text-xs font-bold text-academic-navy hover:text-academic-gold">Read More <ArrowRight size={13}/></Link>
                </div>
              </article>
            ))}
          </div>
          <button type="button" onClick={() => scroll(1)} aria-label="Next announcements" className="absolute -right-3 top-1/2 z-10 flex h-9 w-9 -translate-y-1/2 items-center justify-center bg-[#242424] text-white hover:bg-academic-amber hover:text-academic-navy md:-right-4"><ChevronRight size={18}/></button>
        </div>
      </div>
    </section>
  )
}
