import { ArrowRight, Award, Trophy, TrendingUp, Medal, Building2, BadgeIndianRupee } from 'lucide-react'
import { Link } from 'react-router-dom'
import { whyGift } from '../data/homeData'

export default function WhyGiftGrid() {
  const icons = { Award, Trophy, TrendingUp, Medal, Building2, BadgeIndianRupee }
  const categories = ['ACCREDITATION','RANKING','EXCELLENCE','RECOGNITION','CAMPUS','AFFORDABILITY']
  return (
    <section className="py-16 bg-academic-slate">
      <div className="container-gift">
        <div className="text-center mb-10">
          <p className="text-academic-amber font-bold tracking-[3px] text-xs">THE GIFT ADVANTAGE</p>
          <h2 className="section-title text-3xl md:text-4xl mt-2">Why GIFT?</h2>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {whyGift.map((card, index) => {
            const Icon = icons[card.icon]
            return (
            <article key={card.title} className="bg-white shadow-md overflow-hidden group flex flex-col h-full">
              <div className="h-36 bg-gradient-to-br from-academic-navy to-academic-blue flex items-center justify-center"><Icon className="text-academic-amber" size={58}/></div>
              <div className="p-6 flex flex-col flex-1">
                <p className="text-[10px] text-academic-gold font-bold tracking-[1.5px]">{categories[index]}</p>
                <h3 className="heading-serif text-xl text-academic-navy font-bold mt-2">{card.title}</h3>
                <p className="text-sm leading-6 text-slate-600 mt-3">{card.text}</p>
                <Link to="/about-the-institute" className="inline-flex items-center gap-2 mt-auto pt-4 text-academic-navy font-bold text-sm hover:text-academic-gold">Read More <ArrowRight size={15}/></Link>
              </div>
            </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
