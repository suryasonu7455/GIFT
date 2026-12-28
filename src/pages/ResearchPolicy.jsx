import PageBanner from '../components/PageBanner'
import { InstituteContent, ResourceCards } from '../components/InstituteContent'
import { researchPolicy } from '../data/institutePages'

export default function ResearchPolicy() {
  const sections = researchPolicy.sections.filter(section => section.title !== 'Policy document').map(section => ({ title: section.title, text: section.text }))
  const resources = researchPolicy.sections.filter(section => section.title === 'Policy document').map(section => ({ title: 'Research Promotion Policy', description: section.text, href: section.href }))
  return <>
    <PageBanner title="Research Policy"/>
    <InstituteContent intro={researchPolicy.intro} sections={sections}>
      <ResourceCards title="Policy Document" items={resources}/>
    </InstituteContent>
  </>
}
