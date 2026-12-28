import PageBanner from '../components/PageBanner'
import { InstituteContent, ResourceCards } from '../components/InstituteContent'
import { academicCalendars } from '../data/institutePages'

export default function AcademicCalendar() {
  return <>
    <PageBanner title="Academic Calendar"/>
    <InstituteContent intro="Academic schedules are subject to approval and revision by the institute and affiliating authorities. Check with the academic office for the current session’s official dates."/>
    <div className="mx-auto max-w-[1200px] px-4 pb-14"><ResourceCards title="Calendar & Examination Information" items={academicCalendars}/></div>
  </>
}
