import PageBanner from '../components/PageBanner'
import StatsCounter from '../components/StatsCounter'
import { BadgeCheck, Building2, FlaskConical } from 'lucide-react'
import youthImage from '../assets/youth-parliament-at-gift-engineering-college.png'

export default function AboutInstitute() {
  return <>
    <PageBanner title="About the Institute"/>
    <section className="py-16">
      <div className="max-w-[1200px] mx-auto px-4 grid lg:grid-cols-2 gap-10 items-center">
        <img src={youthImage} alt="GIFT campus" className="w-full aspect-[16/10] h-[380px] object-cover shadow-xl" loading="lazy"/>
        <div>
          <p className="text-academic-amber font-bold tracking-[3px] text-xs">INSTITUTIONAL APPROVALS</p>
          <h2 className="heading-serif text-3xl text-academic-navy font-bold mt-2">Excellence in Education Since 2007</h2>
          <div className="h-1 w-16 bg-academic-amber my-4"/>
          <p className="text-slate-600 leading-7">Gandhi Institute for Technology (GIFT) Autonomous is approved by AICTE and affiliated to Biju Patnaik University of Technology (BPUT). Polytechnic programs are affiliated to SCTE&VT, Odisha.</p>
          <p className="text-slate-600 leading-7 mt-4">GIFT has NBA accreditation for CSE, ECE, Mechanical, Electrical and Electronics, and Civil Engineering branches. The institution is recognized by SIRO and accredited with NAAC A++.</p>
        </div>
      </div>
    </section>
    <section className="pb-16">
      <div className="max-w-[1200px] mx-auto px-4 grid md:grid-cols-3 gap-6">
        {[
          ['AICTE Approval',BadgeCheck,'Approved technical education programs under the All India Council for Technical Education.'],
          ['BPUT / SCTE&VT Affiliation',Building2,'University affiliation to BPUT and SCTE&VT for relevant academic programs.'],
          ['NBA and SIRO Recognition',FlaskConical,'NBA-accredited branches and recognition as a Scientific and Industrial Research Organization.'],
        ].map(([title,Icon,text])=><article key={title} className="p-7 border border-slate-200"><Icon className="text-academic-amber" size={32}/><h3 className="heading-serif text-xl text-academic-navy font-bold mt-4">{title}</h3><p className="text-sm text-slate-600 mt-3 leading-6">{text}</p></article>)}
      </div>
    </section>
    <StatsCounter/>
  </>
}
