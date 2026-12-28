import { ShieldCheck } from 'lucide-react'
import { antiRaggingDefinitions } from '../data/institutePages'
import PageBanner from '../components/PageBanner'
import SubmissionForm from '../components/SubmissionForm'

export default function AntiRaggingCell() {
  return <>
    <PageBanner title="Anti-Ragging Cell"/>
    <section className="py-12 md:py-16"><div className="mx-auto max-w-5xl px-4">
      <div className="flex gap-4 border-l-4 border-academic-amber bg-academic-slate p-6"><ShieldCheck className="mt-1 shrink-0 text-academic-navy" size={30}/><div><h2 className="heading-serif text-2xl font-bold text-academic-navy">Zero Tolerance for Ragging</h2><p className="mt-3 leading-7 text-slate-600">Ragging is prohibited. Students should treat one another with dignity and report concerns through the institute’s official channels. Any incident must be addressed under applicable regulations and institutional procedures.</p></div></div>
      <h2 className="heading-serif mt-9 text-2xl font-bold text-academic-navy">Conduct that may constitute ragging</h2>
      <ul className="mt-4 grid gap-3 sm:grid-cols-2">{antiRaggingDefinitions.map((definition, index) => <li key={definition} className="flex gap-3 border border-slate-200 bg-white p-5 text-sm leading-6 text-slate-700"><span className="font-bold text-academic-gold">{String(index + 1).padStart(2, '0')}</span>{definition}</li>)}</ul>
      <SubmissionForm title="Report an Incident" description="This client-side demonstration form does not send incident reports to the institute. For urgent concerns, contact the appropriate official or emergency service directly."/>
    </div></section>
  </>
}
