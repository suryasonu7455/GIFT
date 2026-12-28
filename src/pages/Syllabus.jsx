import { useEffect } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { ExternalLink } from 'lucide-react'
import PageBanner from '../components/PageBanner'
import { syllabusEntries } from '../data/institutePages'

export default function Syllabus() {
  const [params, setParams] = useSearchParams()
  const requested = params.get('tab')
  const active = syllabusEntries.some(entry => entry.id === requested) ? requested : 'btech'
  useEffect(() => {
    if (!syllabusEntries.some(entry => entry.id === requested)) setParams({ tab: active }, { replace: true })
  }, [active, requested, setParams])
  const entry = syllabusEntries.find(item => item.id === active)
  return <>
    <PageBanner title="Syllabus"/>
    <section className="py-12 md:py-16"><div className="mx-auto max-w-[1200px] px-4">
      <p className="mb-7 text-center leading-7 text-slate-600">Choose a programme group to view syllabus information. Request official curriculum documents from the academic office.</p>
      <div className="flex flex-wrap justify-center gap-2" role="tablist" aria-label="Syllabus programme">
        {syllabusEntries.map(item => <button key={item.id} role="tab" aria-selected={active === item.id} onClick={() => setParams({ tab: item.id })} className={`px-4 py-3 text-sm font-bold ${active === item.id ? 'bg-academic-navy text-white' : 'bg-academic-slate text-academic-navy hover:bg-slate-200'}`}>{item.title}</button>)}
      </div>
      <article className="mx-auto mt-8 max-w-3xl border border-slate-200 bg-white p-7 shadow-sm">
        <p className="text-xs font-bold uppercase tracking-widest text-academic-gold">{entry.audience}</p>
        <h2 className="heading-serif mt-2 text-2xl font-bold text-academic-navy">{entry.title}</h2>
        <p className="mt-4 leading-7 text-slate-600">{entry.description}</p>
        {entry.links?.length > 0 && <ul className="mt-5 grid gap-2 sm:grid-cols-2">
          {entry.links.map(item => <li key={item.title}>
            {item.to
              ? <Link to={item.to} className="flex h-full items-center justify-between border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-academic-navy hover:border-academic-amber">{item.title}<ExternalLink size={15} aria-hidden="true"/></Link>
              : <a href={item.href} target="_blank" rel="noreferrer" className="flex h-full items-center justify-between border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-academic-navy hover:border-academic-amber">{item.title}<ExternalLink size={15} aria-hidden="true"/></a>}
          </li>)}
        </ul>}
        {!entry.links?.length && <a href={`mailto:info@gift.edu.in?subject=${encodeURIComponent(`${entry.title} syllabus`)}`} className="mt-6 inline-block bg-academic-navy px-5 py-3 font-bold text-white hover:bg-academic-amber hover:text-academic-navy">Request official syllabus</a>}
      </article>
    </div></section>
  </>
}
