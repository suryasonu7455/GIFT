import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import HeroSlider from '../components/HeroSlider'
import BadgeStrip from '../components/BadgeStrip'
import CourseCarousel from '../components/CourseCarousel'
import StatsCounter from '../components/StatsCounter'
import WhyGiftGrid from '../components/WhyGiftGrid'
import TestimonialBanner from '../components/TestimonialBanner'
import EventCards from '../components/EventCards'
import NoticeCarousel from '../components/NoticeCarousel'
import SocialShareStrip from '../components/SocialShareStrip'
import LocationMap from '../components/LocationMap'
import { campusEnquiry, homepageAbout, homepageIntroduction, leadershipImages, leadershipIntroduction, recruiterIntroduction, recruiterPanels } from '../data/homeData'
import campusImage from '../assets/gift-autonomous-college-bhubaneswar2-1.jpg'

export default function Home() {
  return (
    <>
      <SocialShareStrip/>
      <HeroSlider/>
      <BadgeStrip/>
      <section className="bg-white py-8 md:py-10">
        <div className="container-gift">
          <div className="mx-auto max-w-4xl text-center">
            <h1 className="heading-serif text-xl font-bold leading-tight text-academic-navy md:text-2xl">{homepageIntroduction.title}</h1>
            <p className="mx-auto mt-3 max-w-3xl text-xs leading-5 text-slate-600 md:text-sm md:leading-6">{homepageIntroduction.text}</p>
            <Link to="/about-the-institute" className="mt-3 inline-flex items-center gap-1 border-b border-academic-gold pb-1 text-[11px] font-semibold text-academic-navy hover:text-academic-gold">Explore GIFT <ArrowRight size={13}/></Link>
          </div>
        </div>
      </section>
      <CourseCarousel/>
      <section className="bg-white py-8 md:py-10" aria-labelledby="about-title">
        <div className="container-gift">
          <div className="border-l-[3px] border-academic-amber pl-4">
            <h2 id="about-title" className="heading-serif text-2xl font-bold text-academic-navy">About</h2>
            <p className="mt-2 max-w-5xl text-xs leading-5 text-slate-600 md:text-sm md:leading-6">{homepageAbout}</p>
          </div>
        </div>
      </section>
      <section className="bg-white pb-9 md:pb-12" aria-labelledby="leadership-title">
        <div className="container-gift grid items-center gap-5 md:grid-cols-2 md:gap-8">
          <div className="grid grid-cols-2 gap-2">
            {leadershipImages.map((image, index) => (
              <img key={index} src={image} alt={`GIFT leadership and campus activity ${index + 1}`} className="aspect-[4/3] w-full rounded-sm object-cover" loading="lazy"/>
            ))}
          </div>
          <div>
            <h2 id="leadership-title" className="heading-serif text-xl font-bold text-academic-navy md:text-2xl">{leadershipIntroduction.title}</h2>
            <p className="mt-3 text-xs leading-5 text-slate-600 md:text-sm md:leading-6">{leadershipIntroduction.text}</p>
            <p className="mt-2 text-xs leading-5 text-slate-600 md:text-sm md:leading-6">{leadershipIntroduction.detail}</p>
            <Link to="/institution-organogram" className="mt-4 inline-flex items-center gap-2 bg-academic-navy px-4 py-2 text-xs font-bold text-white hover:bg-academic-amber hover:text-academic-navy">View Governance <ArrowRight size={14}/></Link>
          </div>
        </div>
      </section>
      <StatsCounter/>
      <WhyGiftGrid/>
      <section className="bg-white py-9 md:py-12" aria-labelledby="recruiters-title">
        <div className="container-gift">
          <div className="mb-5 text-center">
            <h2 id="recruiters-title" className="section-title text-2xl md:text-3xl">Our Top Recruiters</h2>
            <p className="mx-auto mt-2 max-w-3xl text-xs leading-5 text-slate-600 md:text-sm">{recruiterIntroduction}</p>
          </div>
          <div className="grid gap-3 md:grid-cols-3">
            {recruiterPanels.map((panel, index) => (
              <div key={`${panel.name}-${index}`} className="flex min-h-32 items-center border border-slate-200 bg-white p-2 shadow-sm">
                <img src={panel.image} alt={`${panel.name} ${index + 1}`} className="h-full max-h-52 w-full object-contain" loading="lazy"/>
              </div>
            ))}
          </div>
        </div>
      </section>
      <TestimonialBanner/>
      <EventCards/>
      <NoticeCarousel/>
      <section className="relative overflow-hidden bg-academic-navy py-10 md:py-12" aria-label="Campus enquiry">
        <img src={campusImage} alt="" aria-hidden="true" className="absolute inset-0 h-full w-full object-cover"/>
        <div className="absolute inset-0 bg-black/50"/>
        <div className="container-gift relative flex justify-end">
          <div className="w-full max-w-sm bg-white p-5 text-center shadow-xl md:p-7">
            <h2 className="heading-serif text-lg font-bold text-academic-navy">{campusEnquiry.title}</h2>
            <a href={`tel:${campusEnquiry.phone}`} className="mt-1 block text-sm font-bold text-slate-700">{campusEnquiry.phone}</a>
            <Link to={campusEnquiry.to} className="mt-4 inline-flex items-center justify-center bg-[#f6c221] px-5 py-3 text-xs font-bold text-academic-navy hover:bg-academic-navy hover:text-white">{campusEnquiry.buttonLabel}</Link>
          </div>
        </div>
      </section>
      <LocationMap/>
    </>
  )
}
