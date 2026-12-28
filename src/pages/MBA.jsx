import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { mbaProgram } from '../data/institutePages'

export default function MBA() {
  return (
    <article className="mx-auto max-w-[1020px] px-4 py-8 text-sm leading-6 text-slate-600">
      <h1 className="heading-serif text-3xl font-bold text-slate-800">MBA</h1>

      <p className="mt-8">{mbaProgram.introduction}</p>

      <p className="mt-4 font-bold text-slate-700">We offer the following management programmes at GIFT:</p>
      <ol className="mt-3 list-decimal space-y-3 pl-7">
        {mbaProgram.offerings.map(item => <li key={item}>{item}</li>)}
      </ol>

      <h2 className="mt-8 text-base font-bold text-slate-700">Pedagogy</h2>
      <p className="mt-3">{mbaProgram.pedagogy}</p>

      <h2 className="mt-7 text-base font-bold text-slate-700">Our course comprises of</h2>
      <ul className="mt-3 list-disc space-y-3 pl-7">
        {mbaProgram.learningMethods.map(item => <li key={item}>{item}</li>)}
      </ul>

      <div className="mt-7 space-y-4">
        {mbaProgram.curriculum.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
        <p>{mbaProgram.innovationTrack}</p>
      </div>

      <section className="mt-10 border-t border-slate-200 pt-7">
        <h2 className="text-base font-bold uppercase text-slate-700">HOD’s Message</h2>
        <div className="mt-4 space-y-4">
          {mbaProgram.hodMessage.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
        </div>
        <p className="mt-6 font-bold text-slate-700">{mbaProgram.hodName}</p>
        <p className="text-slate-600">({mbaProgram.hodRole})</p>
      </section>

      <Link to="/admission-inquiry" className="mt-8 inline-flex items-center gap-2 font-bold text-academic-navy hover:text-academic-gold">
        Enquire about MBA admission <ArrowRight size={16}/>
      </Link>
    </article>
  )
}
