import { Navigate, Link, useParams } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { programmeDetails, programmes } from '../data/institutePages'

export default function ProgrammeDetail() {
  const { programmeId } = useParams()
  const program = programmes.find(item => item.id === programmeId)
  if (!program) return <Navigate to="/" replace/>
  if (program.id === 'mba') return <Navigate to="/mba" replace/>

  const details = programmeDetails[program.id]
  const related = programmes.filter(item => item.id !== program.id && item.category === program.category).slice(0, 4)

  return (
    <article className="mx-auto max-w-[1020px] px-4 py-8 text-sm leading-6 text-slate-600">
      <p className="text-xs font-bold uppercase tracking-[2px] text-academic-gold">{program.category}</p>
      <h1 className="heading-serif mt-2 text-3xl font-bold text-slate-800">{program.name}</h1>

      <section className="mt-8">
        <h2 className="text-base font-bold text-slate-700">Programme Overview</h2>
        <p className="mt-3">{details?.overview || program.description}</p>
      </section>

      {details?.facts?.length > 0 && (
        <section className="mt-7">
          <h2 className="text-base font-bold text-slate-700">At a glance</h2>
          <ul className="mt-3 list-disc space-y-2 pl-7">
            {details.facts.map(fact => <li key={fact}>{fact}</li>)}
          </ul>
        </section>
      )}

      {details?.focusAreas?.length > 0 && (
        <section className="mt-7">
          <h2 className="text-base font-bold text-slate-700">Key learning areas</h2>
          <ul className="mt-3 list-disc space-y-2 pl-7">
            {details.focusAreas.map(area => <li key={area}>{area}</li>)}
          </ul>
        </section>
      )}

      {details?.eligibility && (
        <section className="mt-7 border-l-4 border-academic-amber bg-academic-slate/70 p-5">
          <h2 className="font-bold text-slate-700">Eligibility</h2>
          <p className="mt-2">{details.eligibility}</p>
        </section>
      )}

      <section className="mt-8 border-t border-slate-200 pt-6">
        <p>For the current approved curriculum, intake, and admission criteria, confirm details with the institute before applying.</p>
        <Link to="/admission-inquiry" className="mt-5 inline-flex items-center gap-2 font-bold text-academic-navy hover:text-academic-gold">
          Enquire about {program.name} <ArrowRight size={16}/>
        </Link>
      </section>

      {related.length > 0 && <section className="mt-10">
        <h2 className="heading-serif text-xl font-bold text-academic-navy">Related programmes</h2>
        <div className="mt-4 flex flex-wrap gap-3">
          {related.map(item => <Link key={item.id} to={`/programmes/${item.id}`} className="border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-academic-navy hover:border-academic-amber">
            {item.name}
          </Link>)}
        </div>
      </section>}
    </article>
  )
}
