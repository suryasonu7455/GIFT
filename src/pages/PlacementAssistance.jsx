import PageBanner from '../components/PageBanner'
import { placementAssurancePromise, placementRules } from '../data/placements'
import { Link } from 'react-router-dom'
import { ArrowRight, BriefcaseBusiness, CalendarCheck, GraduationCap, Target } from 'lucide-react'

export default function PlacementAssistance() {
  const icons=[BriefcaseBusiness,GraduationCap,Target,CalendarCheck,BriefcaseBusiness]
  return <>
    <PageBanner title="Placement Assistance"/>
    <section className="py-16">
      <div className="max-w-[1200px] mx-auto px-4">
        <div className="mx-auto mb-10 max-w-4xl text-center"><p className="text-academic-amber font-bold text-xs tracking-[3px]">PLACEMENT GUIDELINES</p><h2 className="section-title text-3xl mt-2">100% Guaranteed Placement Assistance</h2><p className="mt-6 leading-7 text-slate-600">GIFT's published job-guarantee scheme describes minimum salary assurances for eligible career and non-career students. Students must meet the academic, assessment, skill-course, and campus-drive conditions below.</p></div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {placementRules.map((rule,i)=>{const Icon=icons[i];return <article key={rule.title} className="p-7 border border-slate-200 text-center hover:shadow-lg"><div className="w-16 h-16 mx-auto rounded-full bg-academic-navy text-academic-amber flex items-center justify-center"><Icon size={28}/></div><div className="mt-5 text-academic-gold font-bold">{rule.value}</div><h3 className="heading-serif text-lg text-academic-navy font-bold mt-2">{rule.title}</h3><p className="text-sm text-slate-600 mt-3 leading-6">{rule.text}</p></article>})}
        </div>
        <aside className="mt-8 border-l-4 border-academic-amber bg-academic-slate p-6"><h3 className="heading-serif text-xl font-bold text-academic-navy">Our published placement promise</h3><p className="mt-3 leading-7 text-slate-700">{placementAssurancePromise}</p><p className="mt-3 text-xs leading-5 text-slate-500">Contact the Training & Placement Cell for current scheme rules, eligibility, and written terms.</p></aside>
        <Link to="/placement" className="mx-auto mt-8 inline-flex items-center gap-2 font-bold text-academic-navy hover:text-academic-gold">View placement history <ArrowRight size={16}/></Link>
      </div>
    </section>
  </>
}
