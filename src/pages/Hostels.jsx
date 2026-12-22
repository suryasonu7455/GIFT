import PageBanner from '../components/PageBanner'
import { BedDouble, ShieldCheck, Utensils, Wifi } from 'lucide-react'
import hostelImage from '../assets/52023-e1691263820109.jpg'

export default function Hostels() {
  const features=[['Comfortable Rooms',BedDouble],['24/7 Security',ShieldCheck],['Quality Dining',Utensils],['Campus Wi-Fi',Wifi]]
  return <><PageBanner title="Hostels"/><section className="py-16"><div className="container-gift">
    <div className="grid lg:grid-cols-2 gap-10 items-center"><div><p className="text-academic-amber font-bold text-xs tracking-[3px]">STUDENT LIFE</p><h2 className="heading-serif text-3xl text-academic-navy font-bold mt-2">Safe and Comfortable Accommodation</h2><p className="text-slate-600 leading-7 mt-5">Separate, secure hostel facilities provide a supportive residential environment close to academic and recreational spaces.</p></div><img src={hostelImage} alt="GIFT hostel" className="w-full aspect-[16/10] h-[380px] object-cover shadow-xl" loading="lazy"/></div>
    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-10">{features.map(([title,Icon])=><div key={title} className="p-6 text-center bg-academic-slate"><Icon className="mx-auto text-academic-amber" size={30}/><h3 className="font-bold text-academic-navy mt-3">{title}</h3></div>)}</div>
  </div></section></>
}
