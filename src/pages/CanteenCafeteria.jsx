import { Coffee, ShieldCheck, Users } from 'lucide-react'
import PageBanner from '../components/PageBanner'
import SafeImage from '../components/SafeImage'
import { facilityHighlights } from '../data/institutePages'

const icons = [Coffee, Users, ShieldCheck]
export default function CanteenCafeteria() {
  return <>
    <PageBanner title="Canteen & Cafeteria"/>
    <section className="py-12 md:py-16"><div className="mx-auto max-w-[1200px] px-4">
      <p className="mx-auto max-w-3xl text-center leading-7 text-slate-600">Campus dining provides a place for students and staff to take refreshments and spend time between academic activities.</p>
      <SafeImage src={null} alt="GIFT canteen and cafeteria" className="mt-8 w-full" fallbackClassName="mt-8 aspect-[16/7] w-full"/>
      <div className="mt-9 grid gap-5 md:grid-cols-3">{facilityHighlights.canteen.map((item, index) => { const Icon = icons[index]; return <article key={item.title} className="border border-slate-200 bg-white p-6 shadow-sm"><Icon className="text-academic-amber" size={30}/><h2 className="heading-serif mt-4 text-xl font-bold text-academic-navy">{item.title}</h2><p className="mt-3 text-sm leading-6 text-slate-600">{item.text}</p></article> })}</div>
      <p className="mt-8 text-center text-sm text-slate-500">For current food service timings and availability, contact the campus office.</p>
    </div></section>
  </>
}
