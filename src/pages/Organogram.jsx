import PageBanner from '../components/PageBanner'
import SafeImage from '../components/SafeImage'
import { organogramLevels } from '../data/institutePages'

export default function Organogram() {
  return <>
    <PageBanner title="Institution Organogram"/>
    <section className="py-12 md:py-16">
      <div className="mx-auto max-w-4xl px-4">
        <p className="mb-9 text-center leading-7 text-slate-600">The institutional structure connects leadership, academic administration, quality assurance, examinations, departments, and support teams.</p>
        <ol className="relative mx-auto max-w-2xl border-l-2 border-academic-amber pl-7">
          {organogramLevels.map((level, index) => (
            <li key={level.title} className="relative pb-7 last:pb-0">
              <span className="absolute -left-[36px] top-5 flex h-4 w-4 items-center justify-center rounded-full border-4 border-white bg-academic-amber"/>
              <article className={`border p-5 shadow-sm ${index < 3 ? 'border-academic-navy/20 bg-academic-slate' : 'border-slate-200 bg-white'}`}>
                <p className="text-xs font-bold tracking-wider text-academic-gold">LEVEL {index + 1}</p>
                <h2 className="heading-serif mt-1 text-xl font-bold text-academic-navy">{level.title}</h2>
                <p className="mt-2 text-sm text-slate-600">{level.description}</p>
              </article>
            </li>
          ))}
        </ol>
        <SafeImage src={null} alt="Official GIFT institution organogram" className="mt-10 w-full" fallbackClassName="mt-10 aspect-[16/9] w-full"/>
        <p className="mt-8 text-center text-sm text-slate-500">For the latest approved organogram document, contact <a className="font-bold text-academic-navy underline" href="mailto:info@gift.edu.in?subject=Institution%20Organogram">info@gift.edu.in</a>.</p>
      </div>
    </section>
  </>
}
