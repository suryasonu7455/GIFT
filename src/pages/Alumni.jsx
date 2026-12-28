import { ExternalLink, Mail, UsersRound } from 'lucide-react'
import PageBanner from '../components/PageBanner'
import { alumniInfo } from '../data/institutePages'

export default function Alumni() {
  return <>
    <PageBanner title="Alumni"/>
    <section className="py-12 md:py-16"><div className="mx-auto max-w-5xl px-4">
      <div className="bg-academic-navy p-8 text-center text-white md:p-12"><UsersRound className="mx-auto text-academic-amber" size={42}/><h2 className="heading-serif mt-4 text-3xl font-bold">GIFT Alumni Network</h2><p className="mx-auto mt-4 max-w-3xl leading-7 text-slate-200">{alumniInfo.intro}</p></div>
      <div className="mt-7 grid gap-5 md:grid-cols-2">{alumniInfo.sections.map(section => <article key={section.title} className="border border-slate-200 p-6"><h3 className="heading-serif text-xl font-bold text-academic-navy">{section.title}</h3><p className="mt-3 text-sm leading-7 text-slate-600">{section.text}</p></article>)}</div>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <a href="https://top-autonomous-college-in-odisha.gift.edu.in/alumni/" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 bg-academic-navy px-5 py-3 font-bold text-white hover:bg-academic-amber hover:text-academic-navy">Visit GIFAA Alumni Portal <ExternalLink size={16}/></a>
        <a href="mailto:info@gift.edu.in?subject=GIFT%20Alumni%20Connect" className="inline-flex items-center gap-2 border border-academic-navy px-5 py-3 font-bold text-academic-navy hover:bg-academic-slate"><Mail size={17}/>Connect with GIFT</a>
      </div>
    </div></section>
  </>
}
