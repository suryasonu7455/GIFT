import { Coffee, ShieldCheck, Users } from 'lucide-react'
import PageBanner from '../components/PageBanner'
import { facilityHighlights } from '../data/institutePages'
import cafeteriaOne from '../assets/gift-engineering-college-cafetaria-1-300x169-1.jpg'
import cafeteriaTwo from '../assets/gift-engineering-college-cafetaria-2-300x169-1.jpg'
import canteenOne from '../assets/gift-engineering-college-canteen-1-300x169-1.jpg'
import canteenTwo from '../assets/gift-engineering-college-canteen-2-300x169-1.jpg'
import canteenThree from '../assets/gift-engineering-college-canteen-3-300x169-1.jpg'
import canteenFour from '../assets/gift-engineering-college-canteen-4-300x169-1.jpg'

const photos = [
  [cafeteriaOne, 'GIFT campus cafeteria'],
  [cafeteriaTwo, 'Cafeteria seating at GIFT'],
  [canteenOne, 'GIFT campus canteen'],
  [canteenTwo, 'Canteen dining area'],
  [canteenThree, 'Campus food service'],
  [canteenFour, 'GIFT student dining space'],
]

const icons = [Coffee, ShieldCheck, Users]

export default function CanteenCafeteria() {
  return <>
    <PageBanner title="Canteen and Cafetaria"/>
    <section className="py-12 md:py-16">
      <div className="mx-auto max-w-[1200px] px-4">
        <p className="mx-auto max-w-3xl text-center leading-7 text-slate-600">The campus canteen serves students, hostellers, day boarders, and staff. A separate cafeteria offers a comfortable place to take a break between classes.</p>
        <div className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-3">
          {photos.map(([src, alt]) => <img key={src} src={src} alt={alt} className="aspect-[16/10] w-full object-cover" loading="lazy"/>)}
        </div>
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {facilityHighlights.canteen.map((item, index) => {
            const Icon = icons[index % icons.length]
            return <article key={item.title} className="border border-slate-200 bg-white p-6 shadow-sm">
              <Icon className="text-academic-amber" size={30}/>
              <h2 className="heading-serif mt-4 text-xl font-bold text-academic-navy">{item.title}</h2>
              <p className="mt-3 text-sm leading-7 text-slate-600">{item.text}</p>
            </article>
          })}
        </div>
      </div>
    </section>
  </>
}
