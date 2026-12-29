import { ExternalLink, MapPin } from 'lucide-react'

const mapUrl = 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3743.870528300955!2d85.6738889!3d20.2227005!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a19ab347765fb0f%3A0xccb84948b4b2bdf6!2sGandhi%20Institute%20for%20Technology%20(GIFT)!5e0!3m2!1sen!2sin!4v1687854417910!5m2!1sen!2sin'
const directionsUrl = 'https://www.google.com/maps/dir/?api=1&destination=GIFT+Autonomous,+Bhubaneswar'

export default function LocationMap() {
  return (
    <section id="location-map" className="bg-white py-8 md:py-10 scroll-mt-24" aria-labelledby="location-map-title">
      <div className="max-w-[1200px] mx-auto px-4">
        <div className="text-center mb-7">
          <p className="text-academic-amber font-bold text-xs tracking-[3px]">VISIT OUR CAMPUS</p>
          <h2 id="location-map-title" className="section-title mt-2 text-2xl md:text-3xl">Locate Us via Google Map</h2>
          <p className="mx-auto mt-3 max-w-3xl text-xs leading-5 text-slate-600 md:text-sm md:leading-6">
            GIFT Autonomous College, located on the outskirts of Bhubaneswar, is well connected by rail, road and air.
          </p>
        </div>
        <div className="overflow-hidden border border-slate-200 shadow-sm">
          <iframe
            title="GIFT Autonomous College location on Google Maps"
            src={mapUrl}
            className="block h-[260px] w-full md:h-[360px]"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>
        <div className="mt-4 text-center">
          <a
            href={directionsUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 bg-academic-navy px-5 py-3 text-sm font-bold text-white transition hover:bg-academic-amber hover:text-academic-navy"
          >
            <MapPin size={17}/> Get Directions <ExternalLink size={15}/>
          </a>
        </div>
      </div>
    </section>
  )
}
