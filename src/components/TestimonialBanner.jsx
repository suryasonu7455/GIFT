import { useState } from 'react'
import { ChevronLeft, ChevronRight, Star } from 'lucide-react'
import { testimonials } from '../data/placements'
import student1 from '../assets/t1.jpg'
import student2 from '../assets/t2.jpg'
import student3 from '../assets/t3.jpg'
import campusImage from '../assets/gift-autonomous-college-bhubaneswar2-1.jpg'

const photos = [student1, student2, student3]

export default function TestimonialBanner() {
  const [activeIndex, setActiveIndex] = useState(0)
  const activeTestimonial = testimonials[activeIndex]
  const move = direction => setActiveIndex(index => (index + direction + testimonials.length) % testimonials.length)

  return (
    <section className="relative overflow-hidden bg-[#542b1c] py-8 text-white md:py-12" aria-label="Student testimonials">
      <img src={campusImage} alt="" aria-hidden="true" className="absolute inset-0 h-full w-full object-cover"/>
      <div className="absolute inset-0 bg-gradient-to-r from-[#5a230c]/90 via-[#6e3015]/80 to-[#32190e]/75"/>
      <div className="container-gift relative">
        <div className="mb-5 text-center">
          <h2 className="heading-serif text-xl font-bold md:text-2xl">What Our Students Say</h2>
          <div className="mx-auto mt-2 h-0.5 w-12 bg-academic-amber"/>
        </div>
        <div className="mx-auto grid max-w-4xl items-center gap-5 md:grid-cols-[150px_1fr]">
          <img src={photos[activeIndex]} alt={activeTestimonial.name} className="mx-auto h-24 w-24 rounded-full border-4 border-white/80 object-cover shadow-md md:h-28 md:w-28" loading="lazy"/>
          <div className="text-center md:text-left">
            <div className="mb-2 flex justify-center gap-1 text-[#ffc733] md:justify-start" aria-label="5 out of 5 stars">
              {Array.from({ length: 5 }, (_, index) => <Star key={index} size={15} fill="currentColor"/>)}
            </div>
            <p className="text-sm leading-6 md:text-base">“{activeTestimonial.text}”</p>
            <p className="mt-3 text-xs font-bold uppercase tracking-wide text-[#ffd36a]">{activeTestimonial.name} · {activeTestimonial.year}</p>
          </div>
        </div>
        <div className="mx-auto mt-5 flex max-w-4xl items-center justify-between">
          <button type="button" onClick={() => move(-1)} aria-label="Previous testimonial" className="flex h-9 w-9 items-center justify-center rounded-full bg-[#1f2937] text-white hover:bg-academic-amber hover:text-academic-navy"><ChevronLeft size={18}/></button>
          <div className="flex gap-2">
            {testimonials.map((testimonial, index) => (
              <button key={testimonial.name} type="button" onClick={() => setActiveIndex(index)} aria-label={`Show testimonial from ${testimonial.name}`} aria-current={index === activeIndex} className={`h-2 rounded-full transition-all ${index === activeIndex ? 'w-6 bg-academic-amber' : 'w-2 bg-white/70'}`}/>
            ))}
          </div>
          <button type="button" onClick={() => move(1)} aria-label="Next testimonial" className="flex h-9 w-9 items-center justify-center rounded-full bg-[#1f2937] text-white hover:bg-academic-amber hover:text-academic-navy"><ChevronRight size={18}/></button>
        </div>
      </div>
    </section>
  )
}
