import { Link } from 'react-router-dom'
import PageBanner from '../components/PageBanner'
import campusImage from '../assets/gift-autonomous-college-bhubaneswar2-1.jpg'

const facilityFigures = [
  ['40', 'Classrooms'],
  ['10', 'Tutorial rooms'],
  ['6', 'Computer laboratories'],
  ['7', 'Mechanical laboratories'],
  ['4', 'Civil laboratories'],
  ['3', 'Agriculture laboratories'],
  ['3', 'Electrical laboratories'],
  ['4', 'Electronics laboratories'],
  ['33,000+', 'Library books'],
]

const facilityLinks = [
  ['In-Campus Hostels', '/in-campus-hostels'],
  ['State of the Art Laboratories', '/state-of-the-art-laboratories'],
  ['Digital Library', '/digital-library'],
  ['Canteen and Cafetaria', '/canteen-and-cafetaria'],
  ['Gymnasium and Sports', '/gymnasium-and-sports'],
  ['Twin City Transportation', '/twin-city-transportation'],
  ['24X7 Medical Facility', '/24x7-medical-facility'],
]

export default function Infrastructure() {
  return <>
    <PageBanner title="Infrastructure"/>
    <section className="py-12 md:py-16">
      <div className="container-gift">
        <div className="grid items-center gap-8 lg:grid-cols-2">
          <img src={campusImage} alt="GIFT Autonomous campus building" className="h-full max-h-[390px] min-h-[260px] w-full object-cover shadow-xl" loading="lazy"/>
          <div>
            <p className="text-xs font-bold tracking-[3px] text-academic-gold">CAMPUS AND LEARNING RESOURCES</p>
            <h2 className="heading-serif mt-3 text-3xl font-bold text-academic-navy">A campus built for learning</h2>
            <p className="mt-5 leading-7 text-slate-600">The published campus profile describes academic buildings, laboratories, a central library, hostels, student services, and recreation spaces. Standby power and campus-wide wireless access are also listed as part of the learning environment.</p>
          </div>
        </div>

        <section className="mt-12">
          <h2 className="section-title text-center text-2xl md:text-3xl">Published facility figures</h2>
          <p className="mx-auto mt-5 max-w-3xl text-center text-sm leading-6 text-slate-600">The figures below are taken from the institute’s published infrastructure information and may change. Confirm current capacity and availability with GIFT.</p>
          <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
            {facilityFigures.map(([value, label]) => <article key={label} className="border border-slate-200 bg-white p-5 text-center shadow-sm">
              <p className="heading-serif text-2xl font-bold text-academic-navy">{value}</p>
              <p className="mt-2 text-sm text-slate-600">{label}</p>
            </article>)}
          </div>
        </section>

        <section className="mt-12">
          <h2 className="section-title text-center text-2xl md:text-3xl">Explore campus facilities</h2>
          <div className="mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {facilityLinks.map(([label, to]) => <Link key={to} to={to} className="border border-slate-200 bg-academic-slate/70 p-5 font-bold text-academic-navy transition hover:border-academic-amber hover:bg-white">
              {label}
            </Link>)}
          </div>
        </section>
      </div>
    </section>
  </>
}
