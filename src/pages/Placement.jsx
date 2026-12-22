import { useMemo, useState } from 'react'
import PageBanner from '../components/PageBanner'
import StatsCounter from '../components/StatsCounter'
import { recruiterDrives } from '../data/placements'
import { Search } from 'lucide-react'

export default function Placement() {
  const [query,setQuery]=useState('')
  const [sector,setSector]=useState('All')
  const sectors=['All',...new Set(recruiterDrives.map(row=>row.sector))]
  const filtered=useMemo(()=>recruiterDrives.filter(row=>(sector==='All'||row.sector===sector)&&(`${row.company} ${row.role} ${row.eligibility} ${row.status}`).toLowerCase().includes(query.toLowerCase())),[query,sector])
  return <>
    <PageBanner title="Placements"/>
    <StatsCounter/>
    <section className="py-16">
      <div className="max-w-[1200px] mx-auto px-4">
        <h2 className="section-title text-3xl text-center">Recruiter Drives</h2>
        <div className="grid sm:grid-cols-[1fr_220px] gap-4 mt-8">
          <label className="relative"><Search className="absolute left-4 top-3.5 text-slate-400" size={18}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search company, role or eligibility" className="w-full h-12 pl-12 pr-4 border border-slate-300 outline-none focus:border-academic-amber"/></label>
          <select value={sector} onChange={e=>setSector(e.target.value)} className="h-12 px-4 border border-slate-300">{sectors.map(item=><option key={item}>{item}</option>)}</select>
        </div>
        <div className="mt-6 overflow-x-auto border border-slate-200">
          <table className="w-full text-sm"><thead className="bg-academic-navy text-white"><tr><th className="p-4 text-left">Company</th><th className="p-4 text-left">Role / Sector</th><th className="p-4 text-left">Eligibility</th><th className="p-4 text-left">Package</th><th className="p-4 text-left">Status</th></tr></thead>
            <tbody>{filtered.map(row=><tr key={row.company} className="border-t border-slate-200"><td className="p-4 font-bold text-academic-navy">{row.company}</td><td className="p-4"><b>{row.role}</b><br/><span className="text-slate-500">{row.sector}</span></td><td className="p-4">{row.eligibility}</td><td className="p-4">{row.package}</td><td className="p-4"><span className={`px-3 py-1 rounded-full text-xs font-bold ${row.status==='Open'?'bg-green-100 text-green-700':row.status==='Upcoming'?'bg-amber-100 text-amber-700':'bg-slate-200 text-slate-600'}`}>{row.status}</span></td></tr>)}</tbody>
          </table>
          {filtered.length===0&&<p className="p-8 text-center text-slate-500">No recruiter drives match this search.</p>}
        </div>
      </div>
    </section>
  </>
}
