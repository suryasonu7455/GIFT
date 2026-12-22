import PageBanner from '../components/PageBanner'
import campusImage from '../assets/gift-autonomous-college-bhubaneswar2-1.jpg'

export default function Infrastructure() {
  const facilities=['Smart Classrooms','Advanced Laboratories','Central Library','Modern Computer Centers','Auditorium','Sports Facilities']
  return <><PageBanner title="Infrastructure"/><section className="py-16"><div className="container-gift">
    <div className="grid lg:grid-cols-2 gap-10 items-center"><img src={campusImage} alt="GIFT infrastructure" className="w-full aspect-[16/10] h-[390px] object-cover shadow-xl" loading="lazy"/><div><h2 className="heading-serif text-3xl text-academic-navy font-bold">A Campus Built for Learning</h2><p className="text-slate-600 leading-7 mt-5">GIFT provides state-of-the-art infrastructure that supports innovation, research and holistic student development.</p><div className="grid sm:grid-cols-2 gap-3 mt-6">{facilities.map((item,i)=><div key={item} className="p-4 bg-academic-slate border-l-4 border-academic-amber font-bold text-academic-navy">{item}</div>)}</div></div></div>
  </div></section></>
}
