import PageBanner from '../components/PageBanner'
import { Presentation, BrainCircuit, Briefcase, Building2, Target } from 'lucide-react'

export default function SelfDevelopmentPlacement() {
  const areas=[
    ['Training of Students & Faculty',Presentation,'Training activities are planned, delivered, and evaluated by the Self Development & Placement Cell.'],
    ['Skill Development',BrainCircuit,'Technical and professional skills are developed through courses aligned with industry needs.'],
    ['Student and Faculty Internships',Briefcase,'Internship opportunities connect institute learning with workplace exposure.'],
    ['Industry-Institute Partnership',Building2,'Industry collaboration supports practical learning and professional engagement.'],
    ['Student Placement',Target,'The cell prepares prospective Engineering, MBA, and MCA graduates for placement opportunities.'],
  ]
  return <>
    <PageBanner title="Self Development & Placement"/>
    <section className="py-16">
      <div className="max-w-[1200px] mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-10 items-center mb-10"><div><p className="text-academic-amber text-xs font-bold tracking-[3px]">BEYOND THE CLASSROOM</p><h2 className="heading-serif text-3xl text-academic-navy font-bold mt-2">Self Development & Placement Cell</h2></div><p className="text-slate-600 leading-7">The SD & P Cell identifies changing corporate needs and prepares Engineering, MBA, and MCA students for professional careers through ongoing learning and industry-standard technical courses.</p></div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {areas.map(([title,Icon,text])=><article key={title} className="p-6 bg-academic-slate border-t-4 border-academic-amber"><Icon className="text-academic-navy" size={28}/><h3 className="heading-serif text-xl text-academic-navy font-bold mt-4">{title}</h3><p className="text-sm text-slate-600 mt-2 leading-6">{text}</p></article>)}
        </div>
      </div>
    </section>
  </>
}
