import PageBanner from '../components/PageBanner'
import { InstituteContent } from '../components/InstituteContent'
import { programmes } from '../data/institutePages'
import { Link } from 'react-router-dom'

export default function Programmes() {
  const groups = ['Diploma', 'Undergraduate', 'Postgraduate', 'Specialized track']
  return <>
    <PageBanner title="Academic Programmes"/>
    <InstituteContent intro="Explore the academic programmes and specialized tracks listed by GIFT. Course availability, eligibility, intake, and current admission details should be confirmed with the institute.">
      {groups.map(group => {
        const courses = programmes.filter(program => program.category === group)
        if (!courses.length) return null
        return <section key={group} className="mt-10">
          <h2 className="heading-serif mb-5 text-2xl font-bold text-academic-navy">{group === 'Specialized track' ? 'Specialized Tracks' : group}</h2>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {courses.map(program => <article id={program.id} key={program.id} className="scroll-mt-24 border border-slate-200 bg-white p-6 shadow-sm">
              <p className="text-xs font-bold uppercase tracking-wider text-academic-gold">{program.category}</p>
              <h3 className="heading-serif mt-2 text-xl font-bold text-academic-navy"><Link to={`/programmes/${program.id}`} className="hover:text-academic-gold">{program.name}</Link></h3>
              <p className="mt-3 text-sm leading-6 text-slate-600">{program.description}</p>
              <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2">
                <Link to={`/programmes/${program.id}`} className="text-sm font-bold text-academic-navy underline decoration-academic-amber decoration-2 underline-offset-4">View programme details</Link>
                <Link to="/admission-inquiry" className="text-sm font-bold text-academic-navy underline decoration-academic-amber decoration-2 underline-offset-4">Enquire about admission</Link>
              </div>
            </article>)}
          </div>
        </section>
      })}
    </InstituteContent>
  </>
}
