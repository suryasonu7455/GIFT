import { Mail, Phone } from 'lucide-react'
import { Link } from 'react-router-dom'
import PageBanner from '../components/PageBanner'
import { phdAdmission } from '../data/homeData'

export default function Phd() {
  return <>
    <PageBanner title="Ph.D. Programme"/>
    <section className="py-12 md:py-16">
      <div className="mx-auto grid max-w-5xl gap-8 px-4 lg:grid-cols-[1.4fr_1fr]">
        <article className="border border-slate-200 bg-white p-7 md:p-9">
          <p className="text-xs font-bold tracking-[2px] text-academic-gold">RESEARCH AT GIFT</p>
          <h2 className="heading-serif mt-3 text-3xl font-bold text-academic-navy">Doctoral Admissions</h2>
          <p className="mt-5 leading-7 text-slate-600">GIFT invites prospective researchers to enquire about Ph.D. admission, research supervision, eligibility, and current application requirements. Programme details and available research areas should be confirmed directly with the Ph.D. admissions office.</p>
          <Link to="/admission-inquiry" className="mt-7 inline-flex bg-academic-navy px-5 py-3 font-bold text-white hover:bg-academic-amber hover:text-academic-navy">Send an Admission Inquiry</Link>
        </article>
        <aside className="h-fit border-t-4 border-academic-amber bg-academic-slate p-7">
          <h3 className="heading-serif text-xl font-bold text-academic-navy">Ph.D. Admissions Contact</h3>
          <p className="mt-4 font-bold text-slate-800">{phdAdmission.name}</p>
          <p className="text-sm text-slate-600">{phdAdmission.designation}</p>
          <a href={`tel:${phdAdmission.phone.replaceAll('-', '')}`} className="mt-5 flex items-center gap-2 text-sm text-academic-navy"><Phone size={16}/>{phdAdmission.phone}</a>
          <a href={`mailto:${phdAdmission.email}`} className="mt-3 flex items-center gap-2 break-all text-sm text-academic-navy"><Mail size={16}/>{phdAdmission.email}</a>
        </aside>
      </div>
    </section>
  </>
}
