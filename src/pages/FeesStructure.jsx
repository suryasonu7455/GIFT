import { Link } from 'react-router-dom'
import { ArrowRight, Mail, Phone } from 'lucide-react'
import PageBanner from '../components/PageBanner'

export default function FeesStructure() {
  return <>
    <PageBanner title="Fees Structure"/>
    <section className="py-12 md:py-16">
      <div className="mx-auto max-w-4xl px-4">
        <article className="border border-slate-200 bg-white p-7 text-center shadow-sm md:p-10">
          <p className="text-xs font-bold tracking-[3px] text-academic-gold">ADMISSIONS</p>
          <h2 className="heading-serif mt-3 text-3xl font-bold text-academic-navy">Need More Information About Fees?</h2>
          <div className="mx-auto mt-4 h-1 w-16 bg-academic-amber"/>
          <p className="mx-auto mt-5 max-w-2xl leading-7 text-slate-600">For detailed information regarding programme fees, payment options, scholarships, and other applicable charges, contact the Admission Team or submit an enquiry. The team can provide the latest fee details.</p>
          <Link to="/admission-inquiry" className="mt-7 inline-flex items-center gap-2 bg-academic-navy px-6 py-3 font-bold text-white hover:bg-academic-amber hover:text-academic-navy">Enquire Now <ArrowRight size={17}/></Link>
        </article>
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <a href="tel:+917873008163" className="flex items-center justify-center gap-3 border border-slate-200 bg-white p-5 text-academic-navy hover:border-academic-amber"><Phone className="text-academic-amber"/><span><span className="block text-xs text-slate-500">Phone</span><strong>+91 7873008163</strong></span></a>
          <a href="mailto:info@gift.edu.in" className="flex items-center justify-center gap-3 border border-slate-200 bg-white p-5 text-academic-navy hover:border-academic-amber"><Mail className="text-academic-amber"/><span><span className="block text-xs text-slate-500">Email</span><strong>info@gift.edu.in</strong></span></a>
        </div>
      </div>
    </section>
  </>
}
