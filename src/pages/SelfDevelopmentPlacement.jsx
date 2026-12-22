import PageBanner from '../components/PageBanner'
import { Presentation, BrainCircuit, Briefcase, Building2, Handshake, Target } from 'lucide-react'

export default function SelfDevelopmentPlacement() {
  const areas=[
    ['Training',Presentation,'Structured aptitude, communication and professional training.'],
    ['Skill Development',BrainCircuit,'Technical workshops and approved skill certification courses.'],
    ['Internships',Briefcase,'Industry internships that build practical experience.'],
    ['Industry Partnerships',Building2,'Corporate sessions, visits and collaborative projects.'],
    ['Industry Readiness',Handshake,'Mock interviews, resume support and career mentoring.'],
    ['Placement Readiness',Target,'Preparation for drives, recruiter assessments and interviews.'],
  ]
  return <>
    <PageBanner title="Self Development & Placement"/>
    <section className="py-16">
      <div className="max-w-[1200px] mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-10 items-center mb-10"><div><p className="text-academic-amber text-xs font-bold tracking-[3px]">BEYOND THE CLASSROOM</p><h2 className="heading-serif text-3xl text-academic-navy font-bold mt-2">Career-Ready Development</h2></div><p className="text-slate-600 leading-7">GIFT combines training, skill development, internships and industry partnerships to build confident, placement-ready graduates.</p></div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {areas.map(([title,Icon,text])=><article key={title} className="p-6 bg-academic-slate border-t-4 border-academic-amber"><Icon className="text-academic-navy" size={28}/><h3 className="heading-serif text-xl text-academic-navy font-bold mt-4">{title}</h3><p className="text-sm text-slate-600 mt-2 leading-6">{text}</p></article>)}
        </div>
      </div>
    </section>
  </>
}
