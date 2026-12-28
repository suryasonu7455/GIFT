import PageBanner from '../components/PageBanner'
import { organogramLevels } from '../data/institutePages'
import organogramImage from '../assets/gift-bhubaneswar-organogram.png'

export default function Organogram() {
  return <>
    <PageBanner title="Institution Organogram"/>
    <section className="py-12 md:py-16">
      <div className="mx-auto max-w-4xl px-4">
        <p className="mb-7 text-center leading-7 text-slate-600">GIFT follows a flat organisational structure intended to support timely decisions and effective execution. The Board of Governors is the apex decision-making body; academic, administrative, research, hostel, and student-welfare teams support the institute.</p>
        <figure className="mb-10 border border-slate-200 bg-white p-3 shadow-sm">
          <img src={organogramImage} alt="Official Gandhi Institute for Technology organisational chart" className="mx-auto max-h-[720px] w-full object-contain" loading="lazy"/>
          <figcaption className="mt-2 text-center text-xs text-slate-500">Official GIFT institutional organogram</figcaption>
        </figure>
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
      </div>
    </section>
  </>
}
