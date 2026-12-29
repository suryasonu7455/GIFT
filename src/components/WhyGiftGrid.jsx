import { useState } from 'react'
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { whyGift } from '../data/homeData'
import campusImage from '../assets/gift-autonomous-college-bhubaneswar2-1.jpg'
import hostelImage from '../assets/52023-e1691263820109.jpg'
import youthImage from '../assets/youth-parliament-at-gift-engineering-college.png'
import award1 from '../assets/a1.png'
import award2 from '../assets/a2.png'
import award3 from '../assets/a3.png'

const images = [campusImage, award1, award2, youthImage, hostelImage, award3]

export default function WhyGiftGrid() {
  const [activeIndex, setActiveIndex] = useState(0)
  const activeItem = whyGift[activeIndex]
  const move = direction => setActiveIndex(index => (index + direction + whyGift.length) % whyGift.length)

  return (
    <section className="bg-white py-9 md:py-12" aria-labelledby="why-gift-title">
      <div className="container-gift">
        <div className="mb-6 text-center">
          <p className="text-xs font-semibold text-slate-600">We Proudly Say GIFTIAN</p>
          <h2 id="why-gift-title" className="section-title mt-1 text-2xl md:text-3xl">Why GIFT?</h2>
        </div>
        <article className="mx-auto grid max-w-5xl overflow-hidden border border-slate-200 bg-white shadow-sm md:grid-cols-2">
          <img src={images[activeIndex]} alt="" className="h-52 w-full object-cover md:h-full md:min-h-[300px]" loading="lazy"/>
          <div className="flex flex-col justify-center p-5 md:p-8">
            <p className="text-xs font-bold uppercase tracking-wider text-academic-gold">The GIFT Advantage</p>
            <h3 className="heading-serif mt-2 text-xl font-bold text-academic-navy md:text-2xl">{activeItem.title}</h3>
            <p className="mt-3 text-sm leading-6 text-slate-600">{activeItem.text}</p>
            <Link to="/about-the-institute" className="mt-5 inline-flex w-fit items-center gap-2 bg-[#f28c28] px-4 py-2.5 text-xs font-bold text-white transition hover:bg-academic-navy">
              Read More <ArrowRight size={14}/>
            </Link>
            <div className="mt-5 flex items-center justify-between">
              <button type="button" onClick={() => move(-1)} aria-label="Previous reason to choose GIFT" className="flex h-9 w-9 items-center justify-center bg-[#242424] text-white hover:bg-academic-amber hover:text-academic-navy"><ChevronLeft size={18}/></button>
              <div className="flex gap-2" aria-label={`Reason ${activeIndex + 1} of ${whyGift.length}`}>
                {whyGift.map((item, index) => (
                  <button key={item.title} type="button" onClick={() => setActiveIndex(index)} aria-label={`Show reason ${index + 1}`} aria-current={index === activeIndex} className={`h-2 rounded-full transition-all ${index === activeIndex ? 'w-6 bg-academic-amber' : 'w-2 bg-slate-300'}`}/>
                ))}
              </div>
              <button type="button" onClick={() => move(1)} aria-label="Next reason to choose GIFT" className="flex h-9 w-9 items-center justify-center bg-[#242424] text-white hover:bg-academic-amber hover:text-academic-navy"><ChevronRight size={18}/></button>
            </div>
          </div>
        </article>
      </div>
    </section>
  )
}
