import { badges } from '../data/homeData'
import sae from '../assets/sae.png'
import aiims from '../assets/aiims.png'
import nptel from '../assets/nptel.png'
import iic from '../assets/iic.png'
import iso from '../assets/iso-9001-2008-certified.png'
import iitBombay from '../assets/iit-bombay.png'
import iitKgp from '../assets/iit-kharagpur.png'
import atal from '../assets/AICTE-training-and-learning-1.png'
import naac from '../assets/AGrade-GIFT-by-NAAC.webp'
import nba from '../assets/Tier-2-GIFT-by-NBA-1.png'
import siro from '../assets/GIFT-SIRO-certified-engineering-college.webp'
import iao from '../assets/GIFT-IAO-recognized.webp'
import SafeImage from './SafeImage'

export default function BadgeStrip() {
  const assets=[naac,sae,aiims,nptel,iic,iso,iitBombay,iitKgp,atal,nba,siro,iao]
  return (
    <section className="bg-academic-slate border-y border-slate-200 py-7">
      <div className="container-gift grid grid-cols-6 md:grid-cols-6 lg:grid-cols-12 gap-x-2 gap-y-4 md:gap-5 items-center">
        {badges.map(([file, label], i) => (
          <div key={file} title={label} className="flex flex-col items-center text-center">
            <SafeImage src={assets[i]} alt={label} className="h-9 w-9 sm:h-12 sm:w-12 md:h-16 md:w-16 aspect-square object-contain" fallbackClassName="h-9 w-9 sm:h-12 sm:w-12 md:h-16 md:w-16 rounded-full text-[8px] sm:text-[9px]"/>
          </div>
        ))}
      </div>
    </section>
  )
}
