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
  return <div className={depth ? 'w-[260px]' : 'w-[290px]'}>
    {items.map((item, index) => item.children ? (
      <div key={`${item.label}-${index}`} className="group/nested relative">
        <div className="flex cursor-pointer items-center justify-between gap-3 bg-[#EF5921] px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#E9A502]">
          {item.to ? <Link to={item.to} onClick={onNavigate} className="flex-1">{item.label}</Link> : <span className="flex-1">{item.label}</span>}
          <ChevronRight size={14} className="shrink-0"/>
        </div>
        <div className="invisible absolute left-full top-0 z-[80] opacity-0 shadow-xl transition-all group-hover/nested:visible group-hover/nested:opacity-100">
          <DesktopMenuItems items={item.children} onNavigate={onNavigate} depth={depth + 1}/>
        </div>
      </div>
    ) : <MenuLink
      key={`${item.label}-${index}`}
      item={item}
      onNavigate={onNavigate}
      className="flex items-center justify-between gap-3 bg-[#EF5921] px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#E9A502] hover:text-white"
    />)}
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
  return <nav className={`flex min-w-0 flex-wrap content-start items-start gap-x-4 gap-y-1 ${className}`} aria-label="Primary navigation">
    {items.map(item => item.children ? (
      <div key={item.label} className="relative flex h-8 items-center"
        onMouseEnter={() => setDesktopOpen(item.label)}
        onMouseLeave={() => setDesktopOpen(null)}>
        <button onClick={() => setDesktopOpen(current => current === item.label ? null : item.label)}
          className="flex h-8 items-center gap-1 whitespace-nowrap text-[clamp(13px,1.05vw,16px)] font-[800] text-academic-navy hover:text-academic-gold focus-visible:outline focus-visible:outline-2 focus-visible:outline-academic-navy"
          aria-expanded={desktopOpen === item.label}>
          {item.label}<ChevronDown size={12} className="text-academic-gold"/>
        </button>
        <div
          className={`absolute right-0 top-full z-[70] max-h-[72vh] w-auto overflow-visible border-t-4 border-academic-amber bg-[#EF5921] shadow-xl transition-all ${desktopOpen === item.label ? 'visible translate-y-0 opacity-100' : 'invisible translate-y-2 opacity-0'}`}
          onMouseEnter={() => setDesktopOpen(item.label)}
        >
          <DesktopMenuItems items={item.children} onNavigate={onNavigate}/>
        </div>
      </div>
    ) : <NavLink key={item.label} to={item.to} className={({ isActive }) => `flex h-8 items-center whitespace-nowrap text-[clamp(13px,1.05vw,16px)] font-[800] ${isActive ? 'text-academic-gold' : 'text-academic-navy hover:text-academic-gold'}`}>{item.label}</NavLink>)}
  </nav>
}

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
    <header ref={headerRef} className="sticky top-[62px] z-50 bg-[#E5EAEC] shadow-sm md:top-[72px]">
      <div className="container-gift relative flex h-[72px] items-center justify-between md:h-[clamp(105px,12vw,150px)] md:justify-start">
        <Link to="/" className="flex h-[56px] w-[56px] shrink-0 items-center justify-center rounded-full bg-[#E5EAEC] p-1 shadow-sm md:absolute md:left-0 md:bottom-[-58px] md:z-[60] md:h-[clamp(86px,9vw,130px)] md:w-[clamp(86px,9vw,130px)]" aria-label="GIFT Autonomous home">
          <img src={giftLogo} alt="GIFT Autonomous" className="h-full w-full object-contain"/>
        </Link>
        <div className="hidden min-w-0 flex-1 md:ml-[clamp(110px,11vw,170px)] md:grid md:grid-cols-[1.05fr_1fr] md:items-start md:gap-x-[clamp(12px,2vw,40px)] md:pt-[clamp(12px,2vw,24px)]">
          <div className="flex flex-col gap-1">
            <DesktopNavigation items={NAV_ITEMS.slice(0, 5)} desktopOpen={desktopOpen} setDesktopOpen={setDesktopOpen} onNavigate={closeMenu} className="w-full justify-start gap-x-[clamp(8px,1.1vw,20px)]"/>
            <DesktopNavigation items={NAV_ITEMS.slice(5, 6)} desktopOpen={desktopOpen} setDesktopOpen={setDesktopOpen} onNavigate={closeMenu} className="w-full justify-start"/>
          </div>
          <div className="flex flex-col gap-1">
            <DesktopNavigation items={NAV_ITEMS.slice(6, 9)} desktopOpen={desktopOpen} setDesktopOpen={setDesktopOpen} onNavigate={closeMenu} className="w-full justify-start gap-x-[clamp(8px,1vw,16px)]"/>
            <DesktopNavigation items={NAV_ITEMS.slice(9, 13)} desktopOpen={desktopOpen} setDesktopOpen={setDesktopOpen} onNavigate={closeMenu} className="w-full justify-start gap-x-[clamp(8px,1vw,16px)]"/>
            <DesktopNavigation items={NAV_ITEMS.slice(13, 15)} desktopOpen={desktopOpen} setDesktopOpen={setDesktopOpen} onNavigate={closeMenu} className="w-full justify-start gap-x-[clamp(8px,1vw,16px)]"/>
          </div>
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
