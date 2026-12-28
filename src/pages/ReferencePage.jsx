import { Navigate, useParams } from 'react-router-dom'
import PageBanner from '../components/PageBanner'
import { InstituteContent, ResourceCards } from '../components/InstituteContent'
import { referencePages } from '../data/institutePages'
import chairmanPhoto from '../assets/chairman-gift-dr-satya-prakash-panda.jpg'
import viceChairmanPhoto from '../assets/vice-chairman-dr-patitapaban-panda.jpg'

const profilePhotos = {
  'chairmans-message': chairmanPhoto,
  'vice-chairmans-message': viceChairmanPhoto,
}

export default function ReferencePage() {
  const { pageSlug } = useParams()
  const page = referencePages[pageSlug]
  if (!page) return <Navigate to="/" replace/>

  return <>
    <PageBanner title={page.title}/>
    <InstituteContent sections={page.sections}>
      {page.message && <article className="mx-auto mt-10 grid max-w-5xl gap-7 border border-slate-200 bg-white p-6 shadow-sm md:grid-cols-[220px_1fr] md:p-8">
        <img src={profilePhotos[pageSlug]} alt={page.title} className="mx-auto h-56 w-48 object-cover md:mx-0"/>
        <div>{page.message.map(paragraph => <p key={paragraph.slice(0, 40)} className="mb-4 text-sm leading-7 text-slate-700 last:mb-0">{paragraph}</p>)}</div>
      </article>}
      {!page.message && <article className="mx-auto mt-10 max-w-4xl border border-slate-200 bg-white p-6 shadow-sm md:p-8">
        <p className="text-xs font-bold tracking-[3px] text-academic-gold">INFORMATION</p>
        <h2 className="heading-serif mt-3 text-2xl font-bold text-academic-navy">{page.title}</h2>
        <p className="mt-4 leading-7 text-slate-600">{page.intro}</p>
      </article>}
      {page.resources && <ResourceCards title="Official documents" items={page.resources}/>}
    </InstituteContent>
  </>
}
