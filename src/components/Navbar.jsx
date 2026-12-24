import { useEffect, useRef, useState } from 'react'
import { ChevronDown, Menu, X, Search } from 'lucide-react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { NAV_ITEMS, INSTITUTE_INFO } from '../data/navigation'
import giftLogo from '../assets/gift-logo.png'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [desktopOpen, setDesktopOpen] = useState(null)
  const headerRef = useRef(null)
  const { pathname } = useLocation()

  useEffect(() => {
    setOpen(false)
    setDesktopOpen(null)
  }, [pathname])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  useEffect(() => {
    const closeOnOutsideClick = event => {
      if (headerRef.current && !headerRef.current.contains(event.target)) setDesktopOpen(null)
    }
    document.addEventListener('pointerdown', closeOnOutsideClick)
    return () => document.removeEventListener('pointerdown', closeOnOutsideClick)
  }, [])

  return (
    <header ref={headerRef} className="bg-[#e5eaec] nav-shadow sticky top-0 z-50">
      <div className="container-gift h-[56px] xl:h-[166px] flex items-center justify-between xl:justify-start relative">
        <Link to="/" className="hidden lg:flex absolute top-[72px] left-0 w-[128px] h-[128px] rounded-full bg-white border-[8px] border-white shadow-lg items-center justify-center z-20" aria-label="GIFT Autonomous home">
          <img src={giftLogo} alt="GIFT Autonomous" className="w-[112px] h-[112px] object-contain"/>
        </Link>
        <Link to="/" className="lg:hidden flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white p-1 shadow-sm" aria-label="GIFT Autonomous home">
          <img src={giftLogo} alt="GIFT Autonomous" className="h-full w-full object-contain"/>
        </Link>
        <nav className="hidden xl:flex flex-wrap content-center items-center gap-x-5 gap-y-1 text-sm max-w-[820px] ml-[205px]" aria-label="Primary navigation">
          {NAV_ITEMS.map(item => item.children ? (
            <div key={item.label} className="h-10 flex items-center relative"
              onMouseEnter={() => setDesktopOpen(item.label)}
              onMouseLeave={() => setDesktopOpen(null)}>
              <button onClick={() => setDesktopOpen(current => current === item.label ? null : item.label)}
                className="h-full whitespace-nowrap flex items-center gap-1 text-[12px] uppercase tracking-[1px] font-bold text-[#666c6e] hover:text-[#e9a502]"
                aria-expanded={desktopOpen === item.label}>
                {item.label}<ChevronDown size={13}/>
              </button>
              <div className={`absolute top-full right-0 w-64 max-h-[70vh] overflow-y-auto bg-white border-t-4 border-academic-amber shadow-xl transition-all ${desktopOpen === item.label ? 'opacity-100 visible translate-y-0' : 'opacity-0 invisible translate-y-2'}`}>
                {item.children.map(child => <Link key={child.label} to={child.to} onClick={() => setDesktopOpen(null)} className="block px-5 py-3 text-sm text-slate-700 border-b border-slate-100 hover:bg-academic-navy hover:text-white">{child.label}</Link>)}
              </div>
            </div>
          ) : (
            <NavLink key={item.label} to={item.to} className={({isActive}) => `h-10 whitespace-nowrap flex items-center text-[12px] uppercase tracking-[1px] font-bold ${isActive ? 'text-[#e9a502]' : 'text-[#666c6e] hover:text-[#e9a502]'}`}>{item.label}</NavLink>
          ))}
          <button aria-label="Search" className="ml-2 p-2.5 rounded-full bg-academic-slate text-academic-navy"><Search size={17}/></button>
        </nav>
        <button onClick={() => setOpen(true)} className="xl:hidden ml-auto p-2 text-academic-navy" aria-label="Open menu"><Menu size={28}/></button>
      </div>
      {open && <div className="fixed inset-0 z-[60] xl:hidden">
        <button className="absolute inset-0 bg-black/50" onClick={() => setOpen(false)} aria-label="Close menu"/>
        <div className="absolute right-0 top-0 h-full w-[320px] max-w-[85vw] bg-white overflow-y-auto">
          <div className="h-16 px-5 flex items-center justify-between bg-academic-navy text-white"><b>MENU</b><button onClick={() => setOpen(false)} aria-label="Close menu"><X/></button></div>
          {NAV_ITEMS.map(item => item.children ? (
            <details key={item.label} className="border-b border-slate-100">
              <summary className="px-5 py-4 font-bold flex items-center justify-between list-none cursor-pointer">{item.label}<ChevronDown size={16}/></summary>
              {item.children.map(child => <Link key={child.label} to={child.to} onClick={() => setOpen(false)} className="block px-8 py-3 text-sm text-slate-600 border-t border-slate-50">{child.label}</Link>)}
            </details>
          ) : <NavLink key={item.label} to={item.to} onClick={() => setOpen(false)} className="block px-5 py-4 font-bold border-b border-slate-100">{item.label}</NavLink>)}
        </div>
      </div>}
    </header>
  )
}
