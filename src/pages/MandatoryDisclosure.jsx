import PageBanner from '../components/PageBanner'
import { InstituteContent } from '../components/InstituteContent'
import { mandatoryDisclosure } from '../data/institutePages'

export default function MandatoryDisclosure() {
  return <>
    <PageBanner title={mandatoryDisclosure.title}/>
    <InstituteContent intro={mandatoryDisclosure.intro} sections={[
      { title: 'Institutional Summary', items: mandatoryDisclosure.details },
      { title: 'Request the official disclosure', text: 'The current official disclosure file is not bundled with this frontend. Contact GIFT to receive the latest approved document.', items: [
        { title: 'Email', text: 'info@gift.edu.in' },
      ] },
    ]}/>
  </>
}
