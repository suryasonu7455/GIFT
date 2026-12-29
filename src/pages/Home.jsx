import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import HeroSlider from '../components/HeroSlider'
import AccreditationStrip from '../components/AccreditationStrip'
import CourseCarousel from '../components/CourseCarousel'
import StatsCounter from '../components/StatsCounter'
import WhyGiftGrid from '../components/WhyGiftGrid'
import TestimonialBanner from '../components/TestimonialBanner'
import EventCards from '../components/EventCards'
import NoticeCarousel from '../components/NoticeCarousel'
import LocationMap from '../components/LocationMap'
import { campusEnquiry, enquiryBannerImage, homepageAbout, homepageIntroduction, leadershipImages, leadershipIntroduction, recruiterIntroduction, recruiterPanels } from '../data/homeData'

export default function Home() {
  return (
    <>
      <HeroSlider/>
      <AccreditationStrip/>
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
      <section
        className="relative overflow-hidden bg-academic-navy bg-cover bg-center bg-no-repeat py-8 md:min-h-[280px] md:bg-fixed md:py-10"
        style={{ backgroundImage: `url(${enquiryBannerImage})` }}
        aria-label="Campus enquiry"
      >
        <div className="absolute inset-0 bg-black/55"/>
        <div className="container-gift relative grid items-center md:min-h-[200px] md:grid-cols-12">
          <div className="hidden md:col-span-7 md:block"/>
          <div className="mx-auto w-full max-w-[394px] bg-white px-6 py-7 text-center shadow-xl md:col-span-4 md:col-start-9 md:mx-0 md:px-8 md:py-8">
            <div className="mx-auto mb-3 h-px w-20 bg-[#ffbd0a]"/>
            <h2 className="font-heading text-lg font-bold text-black">{campusEnquiry.title}</h2>
            <a href={`tel:${campusEnquiry.phone.replace(/[^\d+]/g, '')}`} className="mt-1 block text-base font-bold text-[#e99a00]">{campusEnquiry.phone}</a>
            <Link to={campusEnquiry.to} className="group mt-5 inline-flex min-h-[54px] w-full items-center justify-center gap-2 rounded-md bg-gradient-to-r from-[#ffc928] via-[#f5b800] to-[#f59e0b] px-5 text-base font-extrabold tracking-wide text-[#0b2545] shadow-[0_8px_18px_rgba(245,184,0,0.3)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_24px_rgba(245,184,0,0.4)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
              {campusEnquiry.buttonLabel}<ArrowRight size={19} className="transition-transform group-hover:translate-x-1"/>
            </Link>
          </div>
        </div>
      </section>
      <LocationMap/>
    </>
  )
}
