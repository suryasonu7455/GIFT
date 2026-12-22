import PageBanner from '../components/PageBanner'
import { Phone, Mail, CreditCard } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function FeesStructure() {
  const rows = [
    ['Diploma','Admission and semester fees as applicable'],['B.Tech','BPUT / institutional fee structure'],
    ['BCA','Institutional UG fee structure'],['BBA','Institutional UG fee structure'],
    ['MBA','AICTE / institutional fee structure'],['MCA','AICTE / institutional fee structure'],
    ['M.Tech','PG / institutional fee structure'],['Ph.D','Research program fee structure'],
  ]
  return <>
    <PageBanner title="Fees Structure"/>
    <section className="py-16">
      <div className="max-w-[1200px] mx-auto px-4 max-w-4xl">
        <h2 className="section-title text-3xl text-center">Program-Wise Fee Inquiry</h2>
        <p className="text-center text-slate-600 mt-5">Contact the admission office for current program fees, scholarships and payment schedules.</p>
        <div className="mt-9 overflow-x-auto">
          <table className="w-full border-collapse"><thead><tr className="bg-academic-navy text-white"><th className="p-4 text-left">Program</th><th className="p-4 text-left">Fee Information</th></tr></thead>
            <tbody>{rows.map((row,i)=><tr key={row[0]} className={i%2?'bg-academic-slate':''}><td className="p-4 border-b border-slate-200 font-bold text-academic-navy">{row[0]}</td><td className="p-4 border-b border-slate-200 text-slate-600">{row[1]}</td></tr>)}</tbody>
          </table>
        </div>
        <div className="grid sm:grid-cols-3 gap-4 mt-8">
          <a href="tel:+917873008163" className="p-5 border border-slate-200 text-center hover:border-academic-amber"><Phone className="mx-auto text-academic-amber"/><b className="block mt-2 text-academic-navy">+91-7873008163</b></a>
          <a href="mailto:info@gift.edu.in" className="p-5 border border-slate-200 text-center hover:border-academic-amber"><Mail className="mx-auto text-academic-amber"/><b className="block mt-2 text-academic-navy">info@gift.edu.in</b></a>
          <Link to="/online-fee-payment" className="p-5 border border-slate-200 text-center hover:border-academic-amber"><CreditCard className="mx-auto text-academic-amber"/><b className="block mt-2 text-academic-navy">Online Fee Payment</b></Link>
        </div>
      </div>
    </section>
  </>
}
