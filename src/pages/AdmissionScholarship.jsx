import { Link } from 'react-router-dom'
import PageBanner from '../components/PageBanner'
import { InstituteContent } from '../components/InstituteContent'
import { btechScholarshipTiers, scholarshipOptions } from '../data/institutePages'

export default function AdmissionScholarship() {
  return <>
    <PageBanner title="Scholarships & Financial Assistance"/>
    <InstituteContent intro="GIFT’s published information includes government scholarship routes and an institute B.Tech merit-waiver schedule. Scheme criteria and deadlines can change, so confirm the current rules with the admission team before applying." cards={scholarshipOptions}/>
    <section className="bg-white pb-12">
      <div className="mx-auto max-w-[1200px] px-4">
        <div className="mx-auto max-w-5xl border border-slate-200 bg-white p-5 shadow-sm md:p-7">
          <h2 className="heading-serif text-2xl font-bold text-academic-navy">Published B.Tech merit-waiver bands</h2>
          <p className="mt-3 text-sm leading-6 text-slate-600">The institute’s published schedule lists the following 12th-standard score bands and waiver amounts.</p>
          <div className="mt-5 overflow-x-auto">
            <table className="w-full min-w-[560px] text-left text-sm">
              <thead className="bg-academic-navy text-white">
                <tr><th className="px-4 py-3">Category</th><th className="px-4 py-3">12th marks</th><th className="px-4 py-3">Published waiver</th><th className="px-4 py-3">Continuation CGPA</th></tr>
              </thead>
              <tbody>{btechScholarshipTiers.map(tier => <tr key={tier.category} className="border-b border-slate-200">
                <td className="px-4 py-3 font-semibold text-slate-700">{tier.category}</td>
                <td className="px-4 py-3 text-slate-600">{tier.marks}</td>
                <td className="px-4 py-3 font-bold text-academic-navy">{tier.waiver}</td>
                <td className="px-4 py-3 text-slate-600">{tier.cgpa}</td>
              </tr>)}</tbody>
            </table>
          </div>
          <p className="mt-4 text-sm leading-6 text-slate-600">The published conditions also require at least 80% attendance and identify CHSE, CBSE, and ICSE applicants. These amounts and criteria are not a current offer unless confirmed in writing by GIFT.</p>
        </div>
      </div>
    </section>
    <div className="mx-auto max-w-[1200px] px-4 pb-14 text-center"><Link to="/admission-inquiry" className="inline-flex bg-academic-navy px-6 py-3 font-bold text-white hover:bg-academic-amber hover:text-academic-navy">Enquire about admission and scholarships</Link></div>
  </>
}
