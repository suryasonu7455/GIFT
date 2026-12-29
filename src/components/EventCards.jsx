import { transcendingAcademics } from '../data/homeData'

export default function EventCards() {
  return (
    <section className="bg-white py-9 md:py-12" aria-labelledby="events-title">
      <div className="container-gift">
        <div className="mb-5 text-center">
          <h2 id="events-title" className="section-title text-2xl md:text-3xl">Transcending Academics</h2>
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {transcendingAcademics.map(item => (
            <article key={item.title} className="group relative min-h-[210px] overflow-hidden bg-slate-900">
              <img src={item.image} alt={item.title} className="absolute inset-0 h-full w-full object-cover transition duration-300 group-hover:scale-105" loading="lazy"/>
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/75 to-transparent px-4 pb-4 pt-12 text-white">
                <h3 className="heading-serif text-sm font-bold">{item.title}</h3>
                <p className="mt-1 line-clamp-2 text-[10px] leading-4 text-white/85">{item.text}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
