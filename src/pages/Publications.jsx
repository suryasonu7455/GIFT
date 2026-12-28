import { useState } from 'react'
import { Mail } from 'lucide-react'
import PageBanner from '../components/PageBanner'
import { publicationYears } from '../data/institutePages'

export default function Publications() {
  const [selectedYear, setSelectedYear] = useState(publicationYears.at(-1))
  return <>
    <PageBanner title="Research Publications"/>
    <section className="py-12 md:py-16"><div className="mx-auto max-w-[1200px] px-4">
      <p className="mx-auto max-w-3xl text-center leading-7 text-slate-600">Browse publication archive periods. The official publication records and PDFs should be requested from GIFT; downloadable files are not bundled with this frontend.</p>
      <div className="mt-8 flex flex-wrap justify-center gap-2" role="tablist" aria-label="Publication year">
        {publicationYears.map(year => <button key={year} role="tab" aria-selected={selectedYear === year} onClick={() => setSelectedYear(year)} className={`px-4 py-2 text-sm font-bold ${selectedYear === year ? 'bg-academic-navy text-white' : 'bg-academic-slate text-academic-navy hover:bg-slate-200'}`}>{year}</button>)}
      </div>
      <article className="mx-auto mt-7 flex max-w-2xl flex-col items-center border border-slate-200 bg-white p-8 text-center shadow-sm">
        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-academic-slate text-academic-navy"><Mail size={25}/></div>
        <p className="mt-4 text-xs font-bold tracking-widest text-academic-gold">PUBLICATION ARCHIVE</p>
        <h2 className="heading-serif mt-2 text-2xl font-bold text-academic-navy">{selectedYear} Publications</h2>
        <p className="mt-3 leading-6 text-slate-600">Request the official publication list and any available full-text documents for this period from the institute.</p>
        <a href={`mailto:info@gift.edu.in?subject=${encodeURIComponent(`Publication archive ${selectedYear}`)}`} className="mt-6 inline-flex items-center gap-2 bg-academic-navy px-5 py-3 font-bold text-white hover:bg-academic-amber hover:text-academic-navy">Request publication list <Mail size={16}/></a>
      </article>
    </div></section>
  </>
}
