import { Mail, UserRound } from 'lucide-react'
import PageBanner from '../components/PageBanner'
import { principalProfile } from '../data/institutePages'

export default function PrincipalsMessage() {
  return <>
    <PageBanner title="Principal's Message"/>
    <section className="py-12 md:py-16">
      <div className="mx-auto grid max-w-5xl gap-8 px-4 md:grid-cols-[300px_1fr]">
        <aside className="h-fit border border-slate-200 bg-academic-slate p-7 text-center">
          <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-academic-navy text-white"><UserRound size={44}/></div>
          <h2 className="heading-serif mt-5 text-xl font-bold text-academic-navy">{principalProfile.name}</h2>
          <p className="mt-2 text-sm font-semibold text-slate-600">{principalProfile.role}</p>
          <p className="mt-3 text-xs leading-5 text-slate-600">{principalProfile.qualifications}</p>
          <p className="mt-2 text-xs text-slate-600">{principalProfile.address}</p>
          <a className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-academic-navy" href={`mailto:${principalProfile.email}`}><Mail size={15}/>{principalProfile.email}</a>
        </aside>
        <article className="border border-slate-200 bg-white p-7 md:p-9">
          <p className="text-xs font-bold tracking-[2px] text-academic-gold">A MESSAGE TO OUR STUDENTS</p>
          <h2 className="heading-serif mt-3 text-3xl font-bold text-academic-navy">In Pursuit of Excellence</h2>
          <div className="my-5 h-1 w-16 bg-academic-amber"/>
          <p className="text-lg leading-8 text-slate-700">{principalProfile.message}</p>
          <p className="mt-6 font-bold text-academic-navy">{principalProfile.name}</p>
          <p className="text-sm text-slate-600">{principalProfile.role}, Gandhi Institute for Technology</p>
        </article>
      </div>
    </section>
  </>
}
