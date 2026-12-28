import { grievanceContacts, grievanceDetails } from '../data/institutePages'
import PageBanner from '../components/PageBanner'
import { InstituteContent } from '../components/InstituteContent'
import SubmissionForm from '../components/SubmissionForm'

export default function GrievanceCell() {
  return <>
    <PageBanner title="Grievance Redressal Cell"/>
    <InstituteContent intro={`The Grievance Redressal Cell provides a structured channel to raise concerns. The cell is led by Chairman ${grievanceContacts.chairman} and Vice Chairman ${grievanceContacts.viceChairman}.`} cards={grievanceDetails}/>
    <div className="mx-auto max-w-5xl px-4 pb-14">
      <div className="border-l-4 border-academic-amber bg-academic-slate p-5 text-sm leading-7 text-slate-700"><p>{grievanceContacts.notification}</p><p className="mt-2">{grievanceContacts.appeal}</p><p className="mt-2">AICTE public grievance email: <a className="font-bold text-academic-navy underline" href={`mailto:${grievanceContacts.aicteEmail}`}>{grievanceContacts.aicteEmail}</a></p></div>
      <SubmissionForm title="Submit a Grievance" description="This client-side demonstration form does not transmit or store a grievance. Use official institute channels for a real submission." anonymousOption/>
    </div>
  </>
}
