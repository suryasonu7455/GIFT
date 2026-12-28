import PageBanner from '../components/PageBanner'
import { InstituteContent } from '../components/InstituteContent'
import { visionMission } from '../data/institutePages'

export default function VisionMission() {
  return <>
    <PageBanner title="Vision & Mission"/>
    <InstituteContent intro={visionMission.vision} sections={[
      { title: 'Our Mission', items: visionMission.missions },
    ]}/>
  </>
}
