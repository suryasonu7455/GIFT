import { Link } from 'react-router-dom'
import { ArrowRight, BriefcaseBusiness, TrendingUp } from 'lucide-react'
import PageBanner from '../components/PageBanner'
import { recruiterDrives, yearWisePlacement } from '../data/placements'

export default function Placement() {
  return <>
    <PageBanner title="Placement"/>
    <section className="py-12 md:py-16">
      <div className="mx-auto max-w-[1200px] px-4">
        <div className="grid gap-10 lg:grid-cols-[1.05fr_.95fr]">
          <div>
            <p className="text-xs font-bold tracking-[3px] text-academic-gold">CAMPUS RECRUITMENT</p>
            <h2 className="heading-serif mt-2 text-3xl font-bold text-academic-navy">Placement Drives at GIFT</h2>
            <div className="mt-4 h-1 w-16 bg-academic-amber"/>
            <p className="mt-5 leading-7 text-slate-600">GIFT's placement programme connects students with employers through campus recruitment drives. The institute's published placement page records the following drives and annual placement percentages.</p>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {recruiterDrives.map(drive => <article key={drive.company} className="border border-slate-200 bg-white p-5 shadow-sm">
                <BriefcaseBusiness className="text-academic-amber" size={24}/>
                <h3 className="mt-3 font-bold text-academic-navy">{drive.company}</h3>
                <p className="mt-2 text-sm text-slate-600">Campus drive: {drive.date}</p>
                <p className="mt-1 text-sm font-bold text-academic-navy">Package: {drive.package}</p>
              </article>)}
            </div>
          </div>
          <div className="bg-academic-slate p-6 md:p-8">
            <div className="flex items-center gap-3">
              <TrendingUp className="text-academic-amber" size={25}/>
              <h2 className="heading-serif text-2xl font-bold text-academic-navy">Year-wise Placement %</h2>
            </div>
            <div className="mt-5 overflow-hidden border border-slate-200 bg-white">
              <table className="w-full text-left text-sm">
                <thead className="bg-academic-navy text-white"><tr><th className="px-5 py-3">Year</th><th className="px-5 py-3">Placement</th></tr></thead>
                <tbody>{yearWisePlacement.map(row => <tr key={row.year} className="border-t border-slate-200"><td className="px-5 py-3 font-semibold text-slate-700">{row.year}</td><td className="px-5 py-3 font-bold text-academic-navy">{row.percentage}</td></tr>)}</tbody>
              </table>
            </div>
            <Link to="/placement-assistance" className="mt-6 inline-flex items-center gap-2 font-bold text-academic-navy hover:text-academic-gold">Placement assistance <ArrowRight size={16}/></Link>
          </div>
        </div>
      </div>
    </section>
  </>
}
