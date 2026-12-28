import PageBanner from '../components/PageBanner'
import { InstituteContent } from '../components/InstituteContent'
import { iqacInfo } from '../data/institutePages'

export default function Iqac() {
  const sections = [
    { title: 'Objectives', items: iqacInfo.objectives },
    { title: 'Vision', text: iqacInfo.vision },
    { title: 'Strategies', items: iqacInfo.strategies },
    { title: 'Functions', items: iqacInfo.functions },
    { title: 'Benefits', items: iqacInfo.benefits },
    { title: 'Quality and Reporting Areas', items: iqacInfo.outcomes },
    { title: 'IQAC Resources', text: 'Request current copies of IQAC member lists, best practices, student satisfaction surveys, meeting minutes, and accreditation documents from the institute.' },
  ]
  return <>
    <PageBanner title="Internal Quality Assurance Cell"/>
    <InstituteContent intro={`${iqacInfo.intro} Established ${iqacInfo.established}.`} sections={sections}/>
    <div className="mx-auto max-w-[1200px] px-4 pb-14">
      <h2 className="heading-serif mb-5 text-2xl font-bold text-academic-navy">Quick Links & Documents</h2>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{iqacInfo.quickLinks.map(item => <article key={item.title} className="flex flex-col border border-slate-200 bg-white p-5 shadow-sm"><h3 className="font-bold text-academic-navy">{item.title}</h3><p className="mt-2 flex-1 text-sm text-slate-600">{item.description || `Official ${item.title.toLowerCase()} information and records.`}</p><a href={item.href || `mailto:info@gift.edu.in?subject=${encodeURIComponent(item.title)}`} target={item.href ? '_blank' : undefined} rel={item.href ? 'noreferrer' : undefined} className="mt-4 text-sm font-bold text-academic-navy underline">{item.href ? 'Open official page' : 'Request document'}</a></article>)}</div>
    </div>
  </>
}
