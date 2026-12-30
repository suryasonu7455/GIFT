import SafeImage from './SafeImage'
import { accreditationBadges } from '../data/homeData'

export default function BadgeStrip() {
  return (
    <section className="relative z-20 -mt-20 bg-transparent pb-4 md:-mt-24 md:pb-6" aria-label="Accreditations and recognitions">
      <div className="container-gift grid grid-cols-6 items-center justify-items-center gap-2 md:gap-5">
        {accreditationBadges.map(({ image, label }) => (
          <div key={label} title={label} className="flex h-16 w-16 items-center justify-center rounded-full border-4 border-[#21bdd5] bg-white p-1 shadow-lg sm:h-20 sm:w-20 md:h-32 md:w-32 lg:h-36 lg:w-36">
            <SafeImage src={image} alt={label} className="h-full w-full aspect-square object-contain" fallbackClassName="h-full w-full rounded-full text-[8px]"/>
          </div>
        ))}
      </div>
    </section>
  )
}
