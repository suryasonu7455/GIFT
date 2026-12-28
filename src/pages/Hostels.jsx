import { CheckCircle2 } from 'lucide-react'
import PageBanner from '../components/PageBanner'
import hostelImage from '../assets/gift-in-campus-hostel.jpg'

const hostelFacilities = [
  'Dispensary, medical officer on duty, and an emergency vehicle available 24 hours.',
  'Round-the-clock security supported by CCTV surveillance.',
  'Vegetarian and non-vegetarian meals, including North and South Indian cuisine on alternate days.',
  'Wi-Fi connectivity in hostel rooms.',
  'Evening library facility for hostellers.',
  'Laundry and dry-cleaning facility.',
  'Ragging-free environment with strict discipline.',
  'Prayer and recreation halls, visitor halls, and guest rooms.',
  'Common room with television and music.',
  'General store with stationery, photocopying, cosmetics, and snacks.',
  'Playground and indoor games.',
]

export default function Hostels() {
  return <>
    <PageBanner title="In-Campus Hostels"/>
    <section className="py-12 md:py-16">
      <div className="container-gift">
        <div className="grid items-center gap-8 lg:grid-cols-[1fr_1fr]">
          <div>
            <p className="text-xs font-bold tracking-[3px] text-academic-gold">STUDENT LIFE</p>
            <h2 className="heading-serif mt-2 text-3xl font-bold text-academic-navy">A home away from home</h2>
            <div className="mt-4 h-1 w-16 bg-academic-amber"/>
            <p className="mt-5 leading-7 text-slate-600">Separate boys' and girls' hostels offer comfortable and secure campus accommodation. More than 800 students stay on campus and have access to spacious rooms, 24-hour power backup, and Wi-Fi connectivity.</p>
          </div>
          <img src={hostelImage} alt="GIFT Autonomous in-campus hostel" className="h-full max-h-[390px] min-h-[260px] w-full object-cover shadow-xl" loading="lazy"/>
        </div>
        <div className="mt-12">
          <h2 className="section-title text-center text-2xl md:text-3xl">Hostel Facilities</h2>
          <div className="mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {hostelFacilities.map(facility => <article key={facility} className="flex gap-3 border border-slate-200 bg-white p-4">
              <CheckCircle2 className="mt-0.5 shrink-0 text-academic-amber" size={19}/>
              <p className="text-sm leading-6 text-slate-700">{facility}</p>
            </article>)}
          </div>
        </div>
      </div>
    </section>
  </>
}
