import { CalendarDays, Download, Leaf, Mail, MapPin, UsersRound } from 'lucide-react'
import PageBanner from '../components/PageBanner'
import { conferenceInfo } from '../data/institutePages'

export default function Conference() {
  return <>
    <PageBanner title={conferenceInfo.title}/>
    <section className="bg-academic-navy py-12 text-white md:py-16">
      <div className="mx-auto max-w-[1200px] px-4">
        <p className="flex items-center gap-2 text-xs font-bold tracking-[3px] text-academic-amber"><Leaf size={17}/> NATIONAL CONFERENCE</p>
        <h1 className="heading-serif mt-3 max-w-4xl text-3xl font-bold md:text-5xl">{conferenceInfo.subtitle}</h1>
        <div className="mt-7 flex flex-wrap gap-3">
          <a href={`mailto:${conferenceInfo.email}?subject=AGTSD-2026%20Conference%20Information`} className="inline-flex items-center gap-2 bg-academic-amber px-5 py-3 font-bold text-academic-navy hover:bg-white"><Mail size={17}/>Email the organisers</a>
          <a href={conferenceInfo.brochure} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 border border-white/50 px-5 py-3 font-bold text-white hover:bg-white hover:text-academic-navy"><Download size={17}/>Download brochure</a>
        </div>
      </div>
    </section>
    <section className="py-10">
      <div className="mx-auto grid max-w-[1200px] gap-4 px-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { label: 'Dates', value: conferenceInfo.dates, icon: CalendarDays },
          { label: 'Mode', value: conferenceInfo.mode, icon: UsersRound },
          { label: 'Organised by', value: conferenceInfo.organizers, icon: Leaf },
          { label: 'Venue', value: conferenceInfo.venue, icon: MapPin },
        ].map(({ label, value, icon: Icon }) => <article key={label} className="border border-slate-200 bg-white p-5 shadow-sm">
          <Icon className="text-academic-amber" size={23}/><p className="mt-3 text-xs font-bold uppercase tracking-wider text-slate-500">{label}</p><p className="mt-1 font-semibold leading-6 text-academic-navy">{value}</p>
        </article>)}
      </div>
    </section>
    <section className="py-8 md:py-12">
      <div className="mx-auto grid max-w-[1200px] gap-8 px-4 lg:grid-cols-[1.1fr_.9fr]">
        <div>
          <h2 className="heading-serif text-2xl font-bold text-academic-navy">About the Conference</h2>
          <p className="mt-4 leading-7 text-slate-600">{conferenceInfo.intro}</p>
          <h3 className="heading-serif mt-8 text-xl font-bold text-academic-navy">Broad Themes</h3>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">{conferenceInfo.themes.map(theme => <li key={theme} className="border-l-4 border-academic-amber bg-academic-slate p-4 text-sm leading-6 text-slate-700">{theme}</li>)}</ul>
          <h3 className="heading-serif mt-8 text-xl font-bold text-academic-navy">Important Dates</h3>
          <div className="mt-4 divide-y divide-slate-200 border border-slate-200 bg-white">
            {conferenceInfo.importantDates.map(item => <div key={item.event} className="flex flex-col justify-between gap-1 p-4 sm:flex-row"><span className="font-semibold text-slate-700">{item.event}</span><span className="text-sm text-academic-navy">{item.date}</span></div>)}
          </div>
        </div>
        <aside className="h-fit border border-slate-200 bg-academic-slate p-6 md:p-8">
          <h2 className="heading-serif text-2xl font-bold text-academic-navy">Registration & Payment</h2>
          <p className="mt-4 text-sm text-slate-600">Registration fee</p>
          <p className="mt-1 text-2xl font-bold text-academic-navy">{conferenceInfo.registrationFee}</p>
          <p className="mt-2 text-sm leading-6 text-slate-600">{conferenceInfo.participantLimit}</p>
          <h3 className="mt-7 font-bold text-academic-navy">Bank transfer details</h3>
          <dl className="mt-3 divide-y divide-slate-200 border-y border-slate-200 bg-white px-4">
            {conferenceInfo.bankDetails.map(([label, value]) => <div key={label} className="flex flex-wrap justify-between gap-2 py-3 text-sm"><dt className="text-slate-500">{label}</dt><dd className="font-semibold text-slate-800">{value}</dd></div>)}
          </dl>
          <p className="mt-4 text-xs leading-5 text-slate-600">The conference page asks participants to email the completed registration form and payment receipt to the organisers.</p>
          <h3 className="mt-7 font-bold text-academic-navy">Accommodation & Transportation</h3>
          <p className="mt-2 text-sm leading-6 text-slate-600">{conferenceInfo.accommodation} {conferenceInfo.transportation}</p>
          <h3 className="mt-7 font-bold text-academic-navy">Contact the organising team</h3>
          <div className="mt-2 flex flex-wrap gap-x-4 gap-y-2 text-sm">{conferenceInfo.contacts.map(phone => <a key={phone} href={`tel:${phone.replace(/\D/g, '')}`} className="font-semibold text-academic-navy underline">{phone}</a>)}</div>
          <a href={`mailto:${conferenceInfo.email}`} className="mt-3 inline-block text-sm font-bold text-academic-navy underline">{conferenceInfo.email}</a>
        </aside>
      </div>
    </section>
    <section className="bg-academic-slate py-10">
      <div className="mx-auto max-w-[1200px] px-4">
        <h2 className="heading-serif text-2xl font-bold text-academic-navy">Organising Committee</h2>
        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {conferenceInfo.committee.map(person => <article key={person.name} className="bg-white p-5"><h3 className="font-bold text-academic-navy">{person.name}</h3><p className="mt-2 text-sm text-slate-600">{person.role}</p></article>)}
        </div>
      </div>
    </section>
  </>
}
