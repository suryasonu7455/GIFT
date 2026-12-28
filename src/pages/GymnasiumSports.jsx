import { Dumbbell, Trophy, Volleyball } from 'lucide-react'
import PageBanner from '../components/PageBanner'
import SafeImage from '../components/SafeImage'
import { facilityHighlights } from '../data/institutePages'

const icons = [Dumbbell, Volleyball, Trophy]
export default function GymnasiumSports() {
  return <>
    <PageBanner title="Gymnasium & Sports"/>
    <section className="py-12 md:py-16"><div className="mx-auto max-w-[1200px] px-4">
      <p className="mx-auto max-w-3xl text-center leading-7 text-slate-600">Sports and recreation provide students with opportunities to support fitness, participation, and teamwork alongside academic learning.</p>
      <SafeImage src={null} alt="GIFT gymnasium, playground, and indoor games" className="mt-8 w-full" fallbackClassName="mt-8 aspect-[16/7] w-full"/>
      <div className="mt-9 grid gap-5 md:grid-cols-3">{facilityHighlights.sports.map((item, index) => { const Icon = icons[index]; return <article key={item.title} className="border border-slate-200 bg-white p-6 shadow-sm"><Icon className="text-academic-amber" size={30}/><h2 className="heading-serif mt-4 text-xl font-bold text-academic-navy">{item.title}</h2><p className="mt-3 text-sm leading-6 text-slate-600">{item.text}</p></article> })}</div>
      <p className="mt-8 text-center text-sm text-slate-500">Contact the campus office for current facility hours and activity schedules.</p>
    </div></section>
  </>
}
