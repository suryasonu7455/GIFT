import SafeImage from './SafeImage'
import { accreditationBadges } from '../data/homeData'

export default function BadgeStrip() {
  return (
    <section className="border-y border-slate-200 bg-white py-3 md:py-4" aria-label="Accreditations and recognitions">
      <div className="container-gift grid grid-cols-6 items-center justify-items-center gap-2 md:gap-5">
        {accreditationBadges.map(({ image, label }) => (
          <div key={label} title={label} className="flex items-center justify-center">
            <SafeImage src={image} alt={label} className="h-10 w-10 aspect-square object-contain sm:h-12 sm:w-12 md:h-16 md:w-16" fallbackClassName="h-10 w-10 rounded-full text-[8px] sm:h-12 sm:w-12 md:h-16 md:w-16"/>
          </div>
        ))}
      </div>
    </section>
  )
}
