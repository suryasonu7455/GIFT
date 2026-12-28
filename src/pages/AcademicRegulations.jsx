import PageBanner from '../components/PageBanner'
import { InstituteContent, ResourceCards } from '../components/InstituteContent'
import { academicRegulations } from '../data/institutePages'

export default function AcademicRegulations() {
  return <>
    <PageBanner title="Academic Regulations"/>
    <InstituteContent intro="Academic regulations define the rules and requirements applicable to students in their respective programs and academic sessions. Confirm the latest approved regulations with the academic office."/>
    <div className="mx-auto max-w-[1200px] px-4 pb-14"><ResourceCards title="Regulation Documents" items={academicRegulations}/></div>
  </>
}
