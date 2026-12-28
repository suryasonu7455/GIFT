import PageBanner from '../components/PageBanner'
import { BadgeCheck, Building2, FlaskConical } from 'lucide-react'
import youthImage from '../assets/youth-parliament-at-gift-engineering-college.png'
import { aboutInstitute } from '../data/institutePages'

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
          {aboutInstitute.paragraphs.map(paragraph => <p key={paragraph.slice(0, 40)} className="mt-4 text-slate-600 leading-7">{paragraph}</p>)}
        </div>
      </div>
    </section>
    <section className="pb-16">
      <div className="max-w-[1200px] mx-auto px-4 grid md:grid-cols-3 gap-6">
        {aboutInstitute.acknowledgements.map((item, index) => {
          const Icon = [BadgeCheck, Building2, FlaskConical][index % 3]
          return <article key={item.title} className="p-7 border border-slate-200"><Icon className="text-academic-amber" size={32}/><h3 className="heading-serif text-xl text-academic-navy font-bold mt-4">{item.title}</h3><p className="text-sm text-slate-600 mt-3 leading-6">{item.text}</p></article>
        })}
      </div>
    </section>
  </>
}
