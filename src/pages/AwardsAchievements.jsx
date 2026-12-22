import PageBanner from '../components/PageBanner'
import { Trophy, Award, Handshake, Cpu } from 'lucide-react'

export default function AwardsAchievements() {
  const awards=[
    ['NAAC A++ Grade','Institutional quality and excellence recognition'],
    ['ARIIA: 29th All India','\'Band Excellent\' in innovation achievement ranking'],
    ['SIH 2017 Win','Smart India Hackathon achievement'],
    ['AIMS Membership','Academic and institutional membership'],
    ['NALCO R&D Partnership','Research and development engagement'],
    ['BSNL MoU','Industry collaboration and connectivity initiatives'],
    ['C-DAC and Oracle','Academic-industry technology partnerships'],
    ['CSI Membership','Computer Society of India professional engagement'],
  ]
  const icons=[Trophy,Award,Cpu,Handshake,Trophy,Handshake,Cpu,Award]
  return <>
    <PageBanner title="Awards & Achievements"/>
    <section className="py-16">
      <div className="max-w-[1200px] mx-auto px-4">
        <div className="text-center mb-9"><h2 className="section-title text-3xl">Rankings & Highlights</h2></div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {awards.map(([title,text],i)=>{const Icon=icons[i];return <article key={title} className="p-6 border border-slate-200 hover:border-academic-amber hover:shadow-md"><Icon className="text-academic-amber" size={30}/><h3 className="heading-serif text-lg text-academic-navy font-bold mt-4">{title}</h3><p className="text-sm text-slate-600 mt-2 leading-6">{text}</p></article>})}
        </div>
        <article className="mt-8 p-7 bg-academic-navy text-white border-l-4 border-academic-amber">
          <h3 className="heading-serif text-2xl">AGTSD-2026 National Conference</h3>
          <p className="text-slate-200 mt-3">Advances in Green Technology for Sustainable Development — a national conference platform for research, innovation and sustainable engineering.</p>
        </article>
      </div>
    </section>
  </>
}
