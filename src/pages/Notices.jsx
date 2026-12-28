import { useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import PageBanner from '../components/PageBanner'
import { noticeLists, noticeTabs } from '../data/notices'

export default function Notices() {
  const [params, setParams] = useSearchParams()
  const requested = params.get('tab')
  const active = noticeTabs.some(tab => tab.id === requested) ? requested : 'parents'
  useEffect(() => {
    if (!noticeTabs.some(tab => tab.id === requested)) setParams({ tab: active }, { replace: true })
  }, [active, requested, setParams])
  const content = noticeLists[active]
  return <>
    <PageBanner title="Notices & Announcements"/>
    <section className="py-12 md:py-16"><div className="mx-auto max-w-[1200px] px-4">
      <div className="flex flex-wrap gap-2" role="tablist" aria-label="Notice categories">
        {noticeTabs.map(tab => <button key={tab.id} role="tab" aria-selected={active === tab.id} onClick={() => setParams({ tab: tab.id })} className={`px-4 py-3 text-sm font-bold ${active === tab.id ? 'bg-academic-navy text-white' : 'bg-academic-slate text-academic-navy hover:bg-slate-200'}`}>{tab.label}</button>)}
      </div>
      <h2 className="heading-serif mt-8 text-2xl font-bold text-academic-navy">{content.title}</h2>
      <div className="mt-5 grid gap-5 md:grid-cols-2">
        {content.items.map(item => <article key={item.title} className="flex h-full flex-col border border-slate-200 bg-white p-6 shadow-sm"><p className="text-xs font-bold uppercase tracking-wider text-academic-gold">{item.label}</p><h3 className="heading-serif mt-2 text-xl font-bold text-academic-navy">{item.title}</h3><p className="mt-3 flex-1 text-sm leading-7 text-slate-600">{item.text}</p><a href={item.href} target="_blank" rel="noreferrer" className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-academic-navy hover:text-academic-gold">Open notice PDF <ArrowRight size={15}/></a></article>)}
      </div>
    </div></section>
  </>
}
