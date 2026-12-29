import { accreditations } from '../data/accreditations'

export default function AccreditationStrip() {
  return (
    <section className="relative z-20 -mt-14 px-4 pb-10 sm:-mt-20 lg:-mt-24" aria-label="Accreditations and recognitions">
      <div className="grid grid-cols-2 place-items-center gap-4 sm:grid-cols-3 lg:grid-cols-6 lg:gap-5">
        {accreditations.map(({ image, label }) => (
          <div key={label} title={label} className="h-28 w-28 overflow-hidden rounded-full border-[5px] border-[#24c4dd] bg-white p-2 shadow-lg transition-transform duration-300 hover:scale-105 sm:h-32 sm:w-32 lg:h-40 lg:w-40">
            <img src={image} alt={label} className="h-full w-full object-contain" loading="lazy"/>
          </div>
        ))}
      </div>
    </section>
  )
}
