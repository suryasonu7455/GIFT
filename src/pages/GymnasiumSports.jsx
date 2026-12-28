import { Activity, Dumbbell, Trophy } from 'lucide-react'
import PageBanner from '../components/PageBanner'
import { facilityHighlights } from '../data/institutePages'

const icons = [Dumbbell, Activity, Trophy]

export default function GymnasiumSports() {
  return <>
    <PageBanner title="Gymnasium and Sports"/>
    <section className="py-12 md:py-16">
      <div className="mx-auto max-w-[1200px] px-4">
        <div className="mx-auto max-w-4xl text-center">
          <p className="text-xs font-bold tracking-[3px] text-academic-gold">CAMPUS LIFE</p>
          <h2 className="heading-serif mt-3 text-3xl font-bold text-academic-navy">Fitness, sport, and student development</h2>
          <p className="mt-5 leading-7 text-slate-600">GIFT encourages students to maintain a healthy body and mind through its in-house fitness centre, sports ground, indoor games, and expert-guided training.</p>
        </div>
        <div className="mt-9 grid gap-5 md:grid-cols-2">
          {facilityHighlights.sports.map((item, index) => {
            const Icon = icons[index % icons.length]
            return <article key={item.title} className="border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-academic-navy text-academic-amber"><Icon size={24}/></div>
              <h3 className="heading-serif mt-4 text-xl font-bold text-academic-navy">{item.title}</h3>
              <p className="mt-3 text-sm leading-7 text-slate-600">{item.text}</p>
            </article>
          })}
        </div>
      </div>
    </section>
  </>
}
