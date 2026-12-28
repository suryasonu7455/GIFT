import { useEffect, useRef, useState } from 'react'
import { ChevronDown, ChevronRight, ExternalLink, Menu, X } from 'lucide-react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { NAV_ITEMS } from '../data/navigation'
import giftLogo from '../assets/gift-logo.png'

function MenuLink({ item, onNavigate, className = '', style }) {
  const content = <>{item.label}{item.external && <ExternalLink size={13} className="shrink-0"/>}</>
  if (item.external) {
    const newTab = item.href.startsWith('http')
    return <a href={item.href} target={newTab ? '_blank' : undefined} rel={newTab ? 'noreferrer' : undefined} onClick={onNavigate} className={className} style={style}>{content}</a>
  }
  return <Link to={item.to} onClick={onNavigate} className={className} style={style}>{content}</Link>
}

function DesktopMenuItems({ items, onNavigate, depth = 0 }) {
  return <div className={depth ? 'ml-3 border-l border-slate-200 pl-2' : ''}>
    {items.map((item, index) => item.children ? (
      <details key={`${item.label}-${index}`} className="group">
        <summary className="flex cursor-pointer list-none items-center justify-between gap-3 border-b border-slate-100 px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-academic-slate hover:text-academic-navy">
          {item.to ? <Link to={item.to} onClick={event => { event.stopPropagation(); onNavigate() }}>{item.label}</Link> : item.label}<ChevronRight size={14} className="shrink-0 transition-transform group-open:rotate-90"/>
        </summary>
        <DesktopMenuItems items={item.children} onNavigate={onNavigate} depth={depth + 1}/>
      </details>
    ) : <MenuLink key={`${item.label}-${index}`} item={item} onNavigate={onNavigate} className="flex items-center justify-between gap-3 border-b border-slate-100 px-4 py-2.5 text-sm text-slate-700 hover:bg-academic-navy hover:text-white"/>)}
  </div>
}

function MobileMenuItems({ items, onNavigate, depth = 0 }) {
  return items.map((item, index) => item.children ? (
    <details key={`${item.label}-${index}`} className="border-b border-slate-100">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-3 py-3 font-bold text-academic-navy" style={{ paddingLeft: `${20 + depth * 14}px`, paddingRight: '20px' }}>
        {item.to ? <Link to={item.to} onClick={event => { event.stopPropagation(); onNavigate() }}>{item.label}</Link> : item.label}<ChevronDown size={16} className="shrink-0"/>
      </summary>
      <div className="bg-academic-slate/60">
        <MobileMenuItems items={item.children} onNavigate={onNavigate} depth={depth + 1}/>
      </div>
    </details>
  ) : <MenuLink key={`${item.label}-${index}`} item={item} onNavigate={onNavigate} className="flex items-center justify-between gap-3 border-b border-slate-100 py-3 text-sm text-slate-700" style={{ paddingLeft: `${28 + depth * 14}px`, paddingRight: '20px' }}/>)
}

function DesktopNavigation({ items, desktopOpen, setDesktopOpen, onNavigate, className }) {
  return <nav className={`flex min-w-0 flex-wrap content-center items-center gap-x-4 gap-y-3 ${className}`} aria-label={items === LEFT_NAV_ITEMS ? 'Primary navigation' : 'Secondary navigation'}>
    {items.map(item => item.children ? (
      <div key={item.label} className="relative flex h-8 items-center"
        onMouseEnter={() => setDesktopOpen(item.label)}
        onMouseLeave={() => setDesktopOpen(null)}>
        <button onClick={() => setDesktopOpen(current => current === item.label ? null : item.label)}
          className="flex h-full items-center gap-1 whitespace-nowrap text-[16px] font-semibold text-academic-navy hover:text-academic-gold focus-visible:outline focus-visible:outline-2 focus-visible:outline-academic-navy"
          aria-expanded={desktopOpen === item.label}>
          {item.label}<ChevronDown size={14} className="text-academic-gold"/>
        </button>
        <div className={`absolute left-0 top-full z-[70] max-h-[72vh] w-[290px] overflow-y-auto border-t-4 border-academic-amber bg-white shadow-xl transition-all ${desktopOpen === item.label ? 'visible translate-y-0 opacity-100' : 'invisible translate-y-2 opacity-0'}`}>
          <DesktopMenuItems items={item.children} onNavigate={onNavigate}/>
        </div>
      </div>
    ) : <NavLink key={item.label} to={item.to} className={({ isActive }) => `flex h-8 items-center whitespace-nowrap text-[16px] font-semibold ${isActive ? 'text-academic-gold' : 'text-academic-navy hover:text-academic-gold'}`}>{item.label}</NavLink>)}
  </nav>
}

const LEFT_NAV_ITEMS = NAV_ITEMS.slice(0, 6)
const RIGHT_NAV_ITEMS = NAV_ITEMS.slice(6)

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

  const closeMenu = () => {
    setOpen(false)
    setDesktopOpen(null)
  }

  return (
    <header ref={headerRef} className="sticky top-0 z-50 overflow-x-clip bg-[#e5eaec] nav-shadow">
      <div className="container-gift relative flex h-[90px] items-center justify-between md:h-[184px] md:justify-start">
        <Link to="/" className="absolute left-0 top-[26px] z-20 hidden h-[128px] w-[128px] items-center justify-center rounded-full border-[8px] border-white bg-white shadow-lg md:flex" aria-label="GIFT Autonomous home">
          <img src={giftLogo} alt="GIFT Autonomous" className="h-full w-full object-contain"/>
        </Link>
        <Link to="/" className="flex h-[76px] w-[76px] shrink-0 items-center justify-center rounded-full bg-white p-1 shadow-sm md:hidden" aria-label="GIFT Autonomous home">
          <img src={giftLogo} alt="GIFT Autonomous" className="h-full w-full object-contain"/>
        </Link>
        <div className="ml-[180px] hidden min-w-0 flex-1 items-center gap-x-8 md:flex">
          <DesktopNavigation items={LEFT_NAV_ITEMS} desktopOpen={desktopOpen} setDesktopOpen={setDesktopOpen} onNavigate={closeMenu} className="w-[65%] max-w-[570px]"/>
          <DesktopNavigation items={RIGHT_NAV_ITEMS} desktopOpen={desktopOpen} setDesktopOpen={setDesktopOpen} onNavigate={closeMenu} className="w-[35%] max-w-[360px]"/>
        </div>
        <button onClick={() => setOpen(true)} className="ml-auto p-2 text-academic-navy md:hidden" aria-label="Open menu"><Menu size={28}/></button>
      </div>
      {open && <div className="fixed inset-0 z-[60] md:hidden">
        <button className="absolute inset-0 bg-black/50" onClick={closeMenu} aria-label="Close menu"/>
        <div className="absolute right-0 top-0 h-full w-[360px] max-w-[90vw] overflow-y-auto bg-white">
          <div className="sticky top-0 z-10 flex h-16 items-center justify-between bg-academic-navy px-5 text-white"><b>MENU</b><button onClick={closeMenu} aria-label="Close menu"><X/></button></div>
          <nav aria-label="Mobile navigation" className="pb-8">
            <MobileMenuItems items={NAV_ITEMS} onNavigate={closeMenu}/>
          </nav>
        </div>
      </div>}
    </header>
  )
}
