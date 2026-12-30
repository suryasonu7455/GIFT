import SafeImage from './SafeImage'
import { accreditationBadges } from '../data/homeData'

export default function BadgeStrip() {
  return (
    <section className="relative z-20 -mt-16 bg-transparent pb-4 sm:-mt-20 md:-mt-28 md:pb-6 lg:-mt-32" aria-label="Accreditations and recognitions">
      <div className="container-gift grid grid-cols-6 items-center justify-items-center gap-2 md:gap-5">
        {accreditationBadges.map(({ image, label }) => (
          <div key={label} title={label} className="flex h-16 w-16 items-center justify-center rounded-full border-4 border-[#21bdd5] bg-white p-1 shadow-lg sm:h-20 sm:w-20 md:h-36 md:w-36 lg:h-[168px] lg:w-[168px]">
            <SafeImage src={image} alt={label} className="h-full w-full aspect-square object-contain" fallbackClassName="h-full w-full rounded-full text-[8px]"/>
          </div>
        ))}
      </div>
    </section>
  )
}
