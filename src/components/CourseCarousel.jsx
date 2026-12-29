import { useRef } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { courseCards } from '../data/homeData'
import courseBadge from '../assets/images-150x150.png'

export default function CourseCarousel() {
  const trackRef = useRef(null)

  const scroll = direction => {
    const track = trackRef.current
    if (!track) return
    const visibleCards = window.innerWidth >= 1024 ? 4 : window.innerWidth >= 640 ? 2 : 1
    track.scrollBy({ left: direction * track.clientWidth / visibleCards, behavior: 'smooth' })
  }

  return (
    <section className="bg-white py-8 md:py-10" aria-labelledby="courses-title">
      <div className="container-gift">
        <div className="mb-5 text-center">
          <h2 id="courses-title" className="section-title text-2xl md:text-3xl">Courses Available</h2>
        </div>
        <div className="relative">
          <button type="button" onClick={() => scroll(-1)} aria-label="Previous courses" className="absolute -left-3 top-1/2 z-10 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-[#1f2937] text-white shadow hover:bg-academic-amber hover:text-academic-navy md:-left-4">
            <ChevronLeft size={20}/>
          </button>
          <div ref={trackRef} className="flex snap-x snap-mandatory overflow-x-auto scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {courseCards.map(course => (
              <Link key={course.title} to={course.to} className="w-full shrink-0 snap-start px-2 sm:w-1/2 lg:w-1/4">
                <article className="h-full overflow-hidden border border-slate-200 bg-white shadow-sm transition hover:border-academic-amber hover:shadow-md">
                  <img src={course.image} alt="" className="h-28 w-full object-cover md:h-32" loading="lazy"/>
                  <h3 className="bg-[#f8f8f8] px-3 py-2 text-center font-bold text-academic-navy">{course.title}</h3>
                  <div className="flex min-h-12 items-center justify-center gap-2 px-2 py-2">
                    <img src={courseBadge} alt="" aria-hidden="true" className="h-8 w-8 object-contain" loading="lazy"/>
                    <p className="text-center text-[10px] leading-4 text-slate-600">{course.badge}</p>
                  </div>
                </article>
              </Link>
            ))}
          </div>
          <button type="button" onClick={() => scroll(1)} aria-label="Next courses" className="absolute -right-3 top-1/2 z-10 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-[#1f2937] text-white shadow hover:bg-academic-amber hover:text-academic-navy md:-right-4">
            <ChevronRight size={20}/>
          </button>
        </div>
      </div>
    </section>
  )
}
