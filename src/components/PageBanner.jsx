import campusImage from '../assets/gift-autonomous-college-bhubaneswar2-1.jpg'

export default function PageBanner({ title, crumb }) {
  return (
    <section className="page-banner h-[220px] flex items-end text-white" style={{ backgroundImage: `linear-gradient(90deg, rgba(7,31,67,.96), rgba(11,44,93,.82)), url(${campusImage})`, backgroundSize: 'cover', backgroundPosition: 'center' }}>
      <div className="container-gift pb-8">
        <p className="text-academic-amber text-xs font-bold tracking-[3px] mb-2">GIFT AUTONOMOUS</p>
        <h1 className="heading-serif text-4xl md:text-5xl font-bold">{title}</h1>
        <p className="mt-3 text-sm text-slate-200">Home / {crumb || title}</p>
      </div>
    </section>
  )
}
