import PageBanner from '../components/PageBanner'
import { InstituteContent, ResourceCards } from '../components/InstituteContent'
import { nirfInfo } from '../data/institutePages'

export default function Nirf() {
  return <>
    <PageBanner title="NIRF Information"/>
    <InstituteContent intro={nirfInfo.intro} cards={nirfInfo.parameters}/>
    <div className="mx-auto max-w-[1200px] px-4 pb-14">
      <ResourceCards title="NIRF Submission Reports" items={['Institutional Data Submission', 'NIRF Supporting Documents'].map(title => ({ title, description: 'Request the latest year-specific NIRF report and supporting documentation from GIFT.' }))}/>
    </div>
  </>
}
