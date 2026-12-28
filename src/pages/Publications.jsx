import { useState } from 'react'
import PageBanner from '../components/PageBanner'
import { ResourceCards } from '../components/InstituteContent'
import { publicationArchives, publicationYears } from '../data/institutePages'

export default function Publications() {
  const [selectedYear, setSelectedYear] = useState(publicationYears.at(-1))
  const archiveItems = publicationArchives[selectedYear]
  return <>
    <PageBanner title="Research Publications"/>
    <section className="py-12 md:py-16"><div className="mx-auto max-w-[1200px] px-4">
      <p className="mx-auto max-w-3xl text-center leading-7 text-slate-600">Browse GIFT's research publication archive by year. The official records are provided as viewable and downloadable documents.</p>
      <div className="mt-8 flex flex-wrap justify-center gap-2" role="tablist" aria-label="Publication year">
        {publicationYears.map(year => <button key={year} role="tab" aria-selected={selectedYear === year} onClick={() => setSelectedYear(year)} className={`px-4 py-2 text-sm font-bold ${selectedYear === year ? 'bg-academic-navy text-white' : 'bg-academic-slate text-academic-navy hover:bg-slate-200'}`}>{year}</button>)}
      </div>
      <div className="mx-auto max-w-4xl"><ResourceCards title={`${selectedYear} Publication Documents`} items={archiveItems}/></div>
    </div></section>
  </>
}
