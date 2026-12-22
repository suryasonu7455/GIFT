import PageBanner from '../components/PageBanner'
import { placementRules } from '../data/placements'
import { BriefcaseBusiness, GraduationCap, Target, CalendarCheck } from 'lucide-react'

export default function PlacementAssistance() {
  const icons=[BriefcaseBusiness,GraduationCap,Target,CalendarCheck]
  return <>
    <PageBanner title="Placement Assistance"/>
    <section className="py-16">
      <div className="max-w-[1200px] mx-auto px-4">
        <div className="text-center mb-10"><p className="text-academic-amber font-bold text-xs tracking-[3px]">PLACEMENT GUIDELINES</p><h2 className="section-title text-3xl mt-2">Career Support Rules</h2></div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {placementRules.map((rule,i)=>{const Icon=icons[i];return <article key={rule.title} className="p-7 border border-slate-200 text-center hover:shadow-lg"><div className="w-16 h-16 mx-auto rounded-full bg-academic-navy text-academic-amber flex items-center justify-center"><Icon size={28}/></div><div className="mt-5 text-academic-gold font-bold">{rule.value}</div><h3 className="heading-serif text-lg text-academic-navy font-bold mt-2">{rule.title}</h3><p className="text-sm text-slate-600 mt-3 leading-6">{rule.text}</p></article>})}
        </div>
      </div>
    </section>
  </>
}
