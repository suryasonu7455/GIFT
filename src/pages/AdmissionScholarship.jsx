import { Link } from 'react-router-dom'
import PageBanner from '../components/PageBanner'
import { InstituteContent } from '../components/InstituteContent'
import { scholarshipOptions } from '../data/institutePages'

export default function AdmissionScholarship() {
  return <>
    <PageBanner title="Scholarships & Financial Assistance"/>
    <InstituteContent intro="Scholarship eligibility, funding, and deadlines depend on the applicable scheme and current rules. Contact the admission team to confirm options for your course and category." cards={scholarshipOptions}/>
    <div className="mx-auto max-w-[1200px] px-4 pb-14 text-center"><Link to="/admission-inquiry" className="inline-flex bg-academic-navy px-6 py-3 font-bold text-white hover:bg-academic-amber hover:text-academic-navy">Enquire about admission and scholarships</Link></div>
  </>
}
