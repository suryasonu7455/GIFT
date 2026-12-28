import PageBanner from '../components/PageBanner'
import { InstituteContent } from '../components/InstituteContent'
import { careerGuidance } from '../data/institutePages'

export default function CareerGuidance() {
  return <>
    <PageBanner title="Career Guidance"/>
    <InstituteContent intro="Training and placement activities are integrated into student development at GIFT. Training begins early in the programme and includes industry exposure, skills practice, and preparation for campus selection." cards={careerGuidance}/>
  </>
}
