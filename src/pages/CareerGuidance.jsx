import PageBanner from '../components/PageBanner'
import { InstituteContent } from '../components/InstituteContent'
import { careerGuidance } from '../data/institutePages'

export default function CareerGuidance() {
  return <>
    <PageBanner title="Career Guidance"/>
    <InstituteContent intro="Career guidance helps students connect academic learning, personal strengths, and professional opportunities. Students should contact their department or placement office for current sessions and support." cards={careerGuidance}/>
  </>
}
