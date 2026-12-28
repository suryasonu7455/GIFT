import { faqEntries } from '../data/institutePages'
import PageBanner from '../components/PageBanner'

export default function Faq() {
  return <>
    <PageBanner title="Frequently Asked Questions"/>
    <section className="py-12 md:py-16"><div className="mx-auto max-w-4xl px-4">
      <p className="mb-8 text-center leading-7 text-slate-600">Answers to common questions about GIFT, admissions, programmes, placements, hostels, and fees. Contact the institute to confirm current policies and details.</p>
      <div className="space-y-3">{faqEntries.map((item, index) => <details key={item.question} className="group border border-slate-200 bg-white p-5 open:border-academic-amber">
        <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-bold text-academic-navy"><span><span className="mr-3 text-academic-gold">{String(index + 1).padStart(2, '0')}</span>{item.question}</span><span className="text-xl group-open:rotate-45">+</span></summary>
        <p className="mt-4 border-t border-slate-100 pt-4 text-sm leading-7 text-slate-600">{item.answer}</p>
      </details>)}</div>
    </div></section>
  </>
}
