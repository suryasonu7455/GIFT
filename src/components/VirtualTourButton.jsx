import { View } from 'lucide-react'
import { virtualTourUrl } from '../data/floatingLinks'

export default function VirtualTourButton() {
  return (
    <a
      href={virtualTourUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="360° Virtual Tour"
      title="360° Virtual Tour"
      className="group fixed left-0 top-1/2 z-50 flex h-12 w-12 -translate-y-1/2 items-center overflow-hidden rounded-r-md bg-[#f59e0b] text-[#0b2545] transition-all duration-300 ease-out hover:w-56 focus-visible:w-56"
    >
      <span className="flex h-12 w-12 shrink-0 flex-col items-center justify-center gap-0">
        <View size={18} aria-hidden="true"/>
        <span className="text-[10px] font-bold leading-none">360°</span>
      </span>
      <span className="max-w-0 overflow-hidden whitespace-nowrap opacity-0 transition-all duration-300 ease-out group-hover:ml-3 group-hover:max-w-[140px] group-hover:opacity-100 group-focus-visible:ml-3 group-focus-visible:max-w-[140px] group-focus-visible:opacity-100">
        360° Virtual Tour
      </span>
    </a>
  )
}
