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
              <h3 className="heading-serif mt-2 text-xl font-bold text-academic-navy">{program.name}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-600">{program.description}</p>
              <Link to="/admission-inquiry" className="mt-5 inline-block text-sm font-bold text-academic-navy underline decoration-academic-amber decoration-2 underline-offset-4">Enquire about admission</Link>
            </article>)}
          </div>
        </section>
      })}
    </InstituteContent>
  </>
}
