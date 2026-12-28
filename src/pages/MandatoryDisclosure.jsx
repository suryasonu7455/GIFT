import PageBanner from '../components/PageBanner'
import { InstituteContent, ResourceCards } from '../components/InstituteContent'
import { mandatoryDisclosure } from '../data/institutePages'

export default function MandatoryDisclosure() {
  return <>
    <PageBanner title={mandatoryDisclosure.title}/>
    <InstituteContent intro={mandatoryDisclosure.intro} sections={[
      { title: 'Institutional Summary', items: mandatoryDisclosure.details },
    ]}>
      <ResourceCards title="Official Disclosure" items={[
        { title: 'MANDATORY-DISCLOSURE.pdf', description: 'View or download the published mandatory disclosure document.', href: mandatoryDisclosure.href },
      ]}/>
    </InstituteContent>
  </>
}
