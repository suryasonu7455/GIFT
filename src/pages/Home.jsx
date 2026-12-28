import { Link } from 'react-router-dom'
import HeroSlider from '../components/HeroSlider'
import BadgeStrip from '../components/BadgeStrip'
import StatsCounter from '../components/StatsCounter'
import WhyGiftGrid from '../components/WhyGiftGrid'
import { testimonials } from '../data/placements'
import { notices } from '../data/notices'
import { ArrowRight, Quote } from 'lucide-react'
import { ariiaHighlight, phdAdmission, msmeCallout, recentArticles, courseCards, transcendingAcademics, homepageIntroduction, topOdishaColleges, collegeGuideSections } from '../data/homeData'
import SafeImage from '../components/SafeImage'
import youthImage from '../assets/youth-parliament-at-gift-engineering-college.png'
import campusImage from '../assets/gift-autonomous-college-bhubaneswar2-1.jpg'
import hostelImage from '../assets/52023-e1691263820109.jpg'
import recruiterCollage from '../assets/recruiter-collage.jpg'
import student1 from '../assets/t1.jpg'
import student2 from '../assets/t2.jpg'
import student3 from '../assets/t3.jpg'
import courseBtech from '../assets/b-tech.png'
import courseMba from '../assets/mba.jpg'
import courseMca from '../assets/master-of-computer-applications-cover-min.jpg'
import courseDiploma from '../assets/diploma.jpg'
import coursePhd from '../assets/phd.png'
import achievement1 from '../assets/a1.png'
import achievement2 from '../assets/a2.png'
import achievement3 from '../assets/a3.png'
import achievement4 from '../assets/a4.png'
import achievement5 from '../assets/a5.png'
import courseBadge from '../assets/images-150x150.png'
import LocationMap from '../components/LocationMap'

export default function Home() {
  return (
    <>
      <HeroSlider />
      <BadgeStrip />
      <section className="py-12">
        <div className="container-gift">
          <div className="mx-auto max-w-5xl text-center">
            <p className="text-academic-gold text-xs font-bold tracking-[3px]">GIFT AUTONOMOUS, BHUBANESWAR</p>
            <h1 className="heading-serif mt-3 text-2xl font-bold leading-tight text-academic-navy md:text-3xl">{homepageIntroduction.title}</h1>
            <div className="mx-auto my-5 h-1 w-16 bg-academic-amber"/>
            {homepageIntroduction.paragraphs.map(paragraph => <p key={paragraph.slice(0, 40)} className="mt-3 leading-7 text-slate-600">{paragraph}</p>)}
          </div>
        </div>
      </section>
      <section className="py-14">
        <div className="container-gift">
          <div className="text-center mb-9">
            <p className="text-academic-amber font-bold tracking-[3px] text-xs">ACADEMIC PROGRAMMES</p>
            <h2 className="section-title text-3xl md:text-4xl mt-2">Courses Available</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-5">
            {courseCards.map((course, index) => {
              const courseImages = [courseBtech, courseMba, courseMca, courseDiploma, courseDiploma, coursePhd]
              return (
                <Link key={course.title} to={course.to} className="group border border-slate-200 bg-white text-center shadow-sm hover:shadow-lg hover:border-academic-amber transition-all">
                  <img src={courseImages[index]} alt={course.title} className="w-full h-32 object-cover" loading="lazy"/>
                  <h3 className="heading-serif text-lg text-academic-navy font-bold py-3">{course.title}</h3>
                  <div className="px-3 pb-4">
                    <img src={courseBadge} alt="" aria-hidden="true" className="h-10 w-10 mx-auto object-contain mb-2" loading="lazy"/>
                    <p className="text-xs text-slate-500 leading-5">{course.badge}</p>
                  </div>
                </Link>
              )
            })}
          </div>
        </div>
      </section>
      <section className="bg-academic-slate py-12 md:py-16">
        <div className="container-gift">
          <div className="mx-auto max-w-4xl text-center">
            <h2 className="section-title text-2xl md:text-3xl">Top 10 Engineering Colleges in Odisha (2025)</h2>
            <p className="mt-6 leading-7 text-slate-600">GIFT Autonomous, proudly accredited with a NAAC A++ grade, stands as a beacon of excellence in engineering education. Recognized as one of the top engineering colleges in Odisha, GIFT combines academic rigor, state-of-the-art infrastructure, and a student-centric approach to learning. Our commitment to innovation, research, and holistic development places us among the most prominent and respected institutions in India. At GIFT, we prepare students not just for successful careers, but for leadership roles in a rapidly evolving world.</p>
            <h3 className="heading-serif mt-8 text-xl font-bold text-academic-navy">Here are the top 10 engineering colleges in Odisha for 2025:</h3>
          </div>
          <div className="mt-7 grid gap-3 md:grid-cols-2">
            {topOdishaColleges.map((college, index) => <article key={college.name} className="flex gap-4 border border-slate-200 bg-white p-4">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-academic-navy text-sm font-bold text-white">{String(index + 1).padStart(2, '0')}</span>
              <div><h3 className="font-bold text-academic-navy">{college.name}</h3><p className="mt-1 text-sm leading-6 text-slate-600">{college.text}</p></div>
            </article>)}
          </div>
          <div className="mx-auto mt-8 grid max-w-4xl gap-4">
            {collegeGuideSections.map(section => <article key={section.title} className="border-l-4 border-academic-amber bg-white p-5 md:p-6">
              <h3 className="heading-serif text-xl font-bold text-academic-navy">{section.title}</h3>
              <p className="mt-3 text-sm leading-7 text-slate-600">{section.text}</p>
            </article>)}
          </div>
        </div>
      </section>
      <section className="py-16">
        <div className="container-gift grid lg:grid-cols-[1.55fr_.75fr] gap-10 items-center">
          <div>
            <p className="text-academic-amber font-bold text-xs tracking-[3px]">ABOUT GIFT AUTONOMOUS</p>
            <h2 className="heading-serif text-3xl md:text-4xl text-academic-navy font-bold mt-2">GIFT Autonomous is a top engineering college in Odisha</h2>
            <div className="h-1 w-16 bg-academic-amber mt-4 mb-5"/>
            <p className="text-slate-600 leading-7">GIFT Autonomous, proudly accredited with a NAAC A++ grade, stands as a beacon of excellence in engineering education. We combine academic rigor, state-of-the-art infrastructure and a student-centric approach to learning.</p>
            <p className="text-slate-600 leading-7 mt-4">Founded in 2007, GIFT is recognized for academic excellence, placements, infrastructure and research. The institute is approved by AICTE and recognized as a research center by SIRO.</p>
            <Link to="/about-the-institute" className="inline-flex items-center gap-2 mt-6 px-6 py-3 bg-academic-navy text-white font-bold hover:bg-academic-amber hover:text-academic-navy">Read More <ArrowRight size={17}/></Link>
          </div>
          <div className="relative">
            <img src={youthImage} alt="GIFT campus activity" className="w-full aspect-[16/10] h-[330px] object-cover shadow-xl" loading="lazy"/>
            <div className="absolute -left-5 -bottom-5 bg-academic-amber text-academic-navy px-6 py-4 shadow-lg hidden md:block"><b className="text-2xl">NAAC A++</b><br/><span className="text-xs font-bold">ACCREDITED</span></div>
          </div>
        </div>
      </section>
      <section className="pb-16">
        <div className="container-gift">
          <h2 className="heading-serif text-academic-navy font-bold px-2 text-center text-sm md:text-base mb-6">Youth Parliament at GIFT: A Platform for Leadership and Civic Engagement</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {[youthImage, campusImage, hostelImage, youthImage].map((image, index) => (
              <img key={index} src={image} alt={`GIFT campus collage ${index + 1}`} className="w-full aspect-[4/3] object-cover shadow-sm" loading="lazy"/>
            ))}
          </div>
        </div>
      </section>
      <StatsCounter />
      <section className="py-12 bg-white">
        <div className="container-gift grid md:grid-cols-[1fr_1fr] gap-6">
          <article className="bg-academic-navy text-white p-8 border-l-4 border-academic-amber">
            <p className="text-academic-amber text-xs font-bold tracking-[3px]">ARIIA HIGHLIGHT</p>
            <h2 className="heading-serif text-3xl mt-3">{ariiaHighlight.rank}</h2>
            <p className="text-xl text-academic-amber font-bold mt-2">{ariiaHighlight.band}</p>
            <p className="text-sm text-slate-200 mt-4 leading-6">{ariiaHighlight.text}</p>
          </article>
          <article className="bg-academic-slate p-8 border-l-4 border-academic-navy">
            <p className="text-academic-gold text-xs font-bold tracking-[3px]">PHD ADMISSIONS</p>
            <h2 className="heading-serif text-xl text-academic-navy mt-3">{phdAdmission.title}</h2>
            <p className="text-sm text-slate-600 mt-3">{phdAdmission.name} · {phdAdmission.designation}</p>
            <p className="text-sm font-bold text-academic-navy mt-3">{phdAdmission.phone} · {phdAdmission.email}</p>
          </article>
        </div>
      </section>
      <WhyGiftGrid />
      <section className="py-16">
        <div className="container-gift">
          <div className="text-center mb-9">
            <h2 className="section-title text-3xl md:text-4xl mt-2">Our Top Recruiters</h2>
            <p className="max-w-4xl mx-auto mt-5 text-slate-600 text-base md:text-lg leading-7">Meet our top recruiters, where our bright students have been recently placed. Congratulations to all the students from GIFT Autonomous College!!</p>
          </div>
          <img src={recruiterCollage} alt="GIFT Autonomous recruiter companies including IBM, Wipro, Tata, Tech Mahindra, Hexaware, Oracle and other leading employers" className="block w-full max-w-[1380px] mx-auto aspect-[1230/235] object-contain" loading="lazy"/>
        </div>
      </section>
      <section className="py-16 bg-academic-slate">
        <div className="container-gift">
          <div className="text-center mb-9"><p className="text-academic-amber font-bold tracking-[3px] text-xs">STUDENT VOICES</p><h2 className="section-title text-3xl md:text-4xl mt-2">What Our Students Say</h2></div>
          <div className="grid md:grid-cols-3 gap-6">
            {[{...testimonials[0],image:student1},{...testimonials[1],image:student2},{...testimonials[2],image:student3}].map(item => <article key={item.name} className="bg-white p-6 shadow-md">
              <Quote className="text-academic-amber" fill="currentColor" size={28}/>
              <p className="text-slate-600 text-sm leading-6 mt-4 min-h-24">{item.text}</p>
              <div className="flex items-center gap-3 mt-5 pt-5 border-t border-slate-100">
                <SafeImage src={item.image} alt={item.name} className="w-14 h-14 rounded-full aspect-square object-cover" fallbackClassName="w-14 h-14 rounded-full"/>
                <div><h3 className="heading-serif text-academic-navy font-bold">{item.name}</h3><p className="text-xs text-slate-500">{item.year}</p></div>
              </div>
            </article>)}
          </div>
        </div>
      </section>
      <section className="py-16">
        <div className="container-gift">
          <div className="text-center mb-9">
            <p className="text-academic-amber font-bold tracking-[3px] text-xs">STUDENT INNOVATION</p>
            <h2 className="section-title text-3xl md:text-4xl mt-2">Transcending Academics</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-5">
            {transcendingAcademics.map((item, index) => {
              const images=[achievement1,achievement2,achievement3,achievement4,achievement5]
              return (
                <article key={item.title} className="text-center">
                  <img src={images[index]} alt={item.title} className="w-full aspect-[4/3] object-contain" loading="lazy"/>
                  <h3 className="heading-serif text-base text-academic-navy font-bold mt-3">{item.title}</h3>
                  <p className="text-xs text-slate-600 leading-5 mt-2">{item.text}</p>
                </article>
              )
            })}
          </div>
        </div>
      </section>
      <section className="py-16">
        <div className="container-gift grid md:grid-cols-[.65fr_1.35fr] gap-8 items-stretch">
          <article className="bg-academic-amber p-8 text-academic-navy-dark">
            <p className="text-xs font-bold tracking-[3px]">MSME INCUBATION</p>
            <h2 className="heading-serif text-2xl mt-3">{msmeCallout.title}</h2>
            <p className="text-sm leading-6 mt-4">{msmeCallout.text}</p>
          </article>
          <div>
            <h2 className="section-title text-2xl mb-6">Recent Articles</h2>
            <div className="grid sm:grid-cols-2 gap-5">
              {recentArticles.map(article=><Link key={article.title} to={article.to} className="p-5 border border-slate-200 hover:border-academic-amber"><span className="text-xs text-academic-gold font-bold">{article.date}</span><h3 className="heading-serif text-lg text-academic-navy font-bold mt-2">{article.title}</h3><p className="text-sm text-slate-600 mt-2">{article.summary}</p></Link>)}
            </div>
          </div>
        </div>
      </section>
      <section className="py-16">
        <div className="container-gift">
          <div className="text-center mb-9"><h2 className="section-title text-3xl md:text-4xl">Notice & Announcements</h2></div>
          <div className="grid lg:grid-cols-3 gap-6">
            {notices.map(notice => <article key={notice.title} className="border border-slate-200 p-6 hover:border-academic-amber transition-colors flex flex-col h-full">
              <div className="text-academic-gold text-xs font-bold mb-3">{notice.date}</div>
              <h3 className="heading-serif text-xl text-academic-navy font-bold">{notice.title}</h3>
              <p className="text-sm text-slate-600 leading-6 mt-3">{notice.text}</p>
              <Link to={notice.to} className="inline-flex items-center gap-2 mt-auto pt-4 text-sm font-bold text-academic-navy">Read More <ArrowRight size={14}/></Link>
            </article>)}
          </div>
        </div>
      </section>
      <LocationMap />
    </>
  )
}
