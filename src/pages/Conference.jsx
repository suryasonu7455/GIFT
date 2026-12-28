import { CalendarDays, Leaf } from 'lucide-react'
import PageBanner from '../components/PageBanner'
import { conferenceInfo } from '../data/institutePages'

export default function Conference() {
  return <>
    <PageBanner title={conferenceInfo.title}/>
    <section className="py-12 md:py-16"><div className="mx-auto max-w-5xl px-4">
      <div className="border border-slate-200 bg-academic-slate p-7 md:p-10">
        <p className="flex items-center gap-2 text-xs font-bold tracking-[2px] text-academic-gold"><Leaf size={16}/>GREEN TECHNOLOGY & SUSTAINABILITY</p>
        <h2 className="heading-serif mt-3 text-2xl font-bold text-academic-navy md:text-3xl">{conferenceInfo.subtitle}</h2>
        <p className="mt-5 leading-7 text-slate-600">{conferenceInfo.intro}</p>
        <h3 className="heading-serif mt-8 text-xl font-bold text-academic-navy">Conference themes</h3>
        <ul className="mt-4 grid gap-3 sm:grid-cols-2">{conferenceInfo.themes.map(theme => <li key={theme} className="bg-white p-4 text-sm text-slate-700">{theme}</li>)}</ul>
        <p className="mt-7 flex items-start gap-2 text-sm leading-6 text-slate-600"><CalendarDays className="mt-0.5 shrink-0 text-academic-gold" size={18}/>{conferenceInfo.note}</p>
        <a href="mailto:info@gift.edu.in?subject=AGTSD-2026%20Conference%20Information" className="mt-6 inline-flex bg-academic-navy px-5 py-3 font-bold text-white hover:bg-academic-amber hover:text-academic-navy">Request conference information</a>
      </div>
    </div></section>
  </>
}
