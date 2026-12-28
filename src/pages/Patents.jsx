import { useMemo, useState } from 'react'
import { Search } from 'lucide-react'
import PageBanner from '../components/PageBanner'
import { patents } from '../data/institutePages'

export default function Patents() {
  const [query, setQuery] = useState('')
  const filtered = useMemo(() => {
    const term = query.trim().toLowerCase()
    if (!term) return patents
    return patents.filter(patent => Object.values(patent).some(value => value.toLowerCase().includes(term)))
  }, [query])
  const headings = [
    ['title', 'Title of the Patent'],
    ['type', 'Type'],
    ['area', 'Area'],
    ['ownership', 'Individual / Institute'],
    ['applicant', 'Applicant Name'],
    ['inventors', 'Inventors Name'],
    ['application', 'Application Number'],
    ['publicationDate', 'Publication Date'],
  ]
  return <>
    <PageBanner title="Patents"/>
    <section className="py-12 md:py-16"><div className="mx-auto max-w-[1200px] px-4">
      <p className="mb-6 leading-7 text-slate-600">Patent information listed for institutional reference. Verify current legal status and application details with the official patent records.</p>
      <label className="mb-5 flex max-w-lg items-center gap-3 border border-slate-300 bg-white px-4 py-3"><Search className="shrink-0 text-academic-gold" size={18}/><span className="sr-only">Search patents</span><input value={query} onChange={event => setQuery(event.target.value)} placeholder="Search title, inventor, area or application number" className="w-full outline-none"/></label>
      <div className="overflow-x-auto border border-slate-200">
        <table className="min-w-[1100px] w-full border-collapse text-left text-sm">
          <thead className="bg-academic-navy text-white"><tr><th className="p-3">Sl. No.</th>{headings.map(([, label]) => <th key={label} className="p-3">{label}</th>)}</tr></thead>
          <tbody>{filtered.map((patent, index) => <tr key={patent.application} className="border-b border-slate-200 even:bg-academic-slate/60"><td className="p-3">{index + 1}</td>{headings.map(([key]) => <td key={key} className="max-w-[250px] p-3 align-top">{patent[key]}</td>)}</tr>)}
            {filtered.length === 0 && <tr><td colSpan={headings.length + 1} className="p-8 text-center text-slate-500">No patents match “{query}”. Try another search.</td></tr>}
          </tbody>
        </table>
      </div>
    </div></section>
  </>
}
