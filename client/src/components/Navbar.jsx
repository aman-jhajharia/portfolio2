import { useEffect, useRef, useState } from 'react'

const NAV_LINKS = [
  { label: 'Home',           href: '#hero' },
  { label: 'About',          href: '#about' },
  { label: 'Stack',          href: '#stack' },
  { label: 'Projects',       href: '#projects' },
  { label: 'Journey',        href: '#journey' },
  { label: 'Benchmarks',     href: '#benchmarks' },
  { label: 'Certifications', href: '#certifications' },
  { label: 'Contact',        href: '#contact' },
]

const NAVBAR_H = 80

export default function Navbar({ dark, toggleDark }) {
  const [active, setActive] = useState('hero')
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const menuRef = useRef(null)

  // Close menu on outside click
  useEffect(() => {
    const handler = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) setMenuOpen(false)
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  // Close menu on resize to desktop
  useEffect(() => {
    const handler = () => { if (window.innerWidth >= 768) setMenuOpen(false) }
    window.addEventListener('resize', handler)
    return () => window.removeEventListener('resize', handler)
  }, [])

  // Active section + scroll depth tracking
  useEffect(() => {
    const sectionIds = NAV_LINKS.map((l) => l.href.slice(1))
    const update = () => {
      const scrollY = window.scrollY
      setScrolled(scrollY > 20)
      let current = sectionIds[0]
      for (const id of sectionIds) {
        const el = document.getElementById(id)
        if (!el) continue
        if (el.offsetTop <= scrollY + NAVBAR_H + 4) current = id
      }
      setActive(current)
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [])

  const handleClick = (e, href) => {
    e.preventDefault()
    setMenuOpen(false)
    const target = document.querySelector(href)
    if (!target) return
    const top = target.getBoundingClientRect().top + window.scrollY - NAVBAR_H + 1
    window.scrollTo({ top, behavior: 'smooth' })
  }

  return (
    <nav
      ref={menuRef}
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/30 dark:bg-[#09051c]/60 backdrop-blur-2xl shadow-[0px_20px_40px_rgba(9,5,28,0.08)] border-b border-white/20 dark:border-white/10'
          : 'bg-white/10 dark:bg-transparent backdrop-blur-xl border-b border-transparent'
      }`}
    >
      <div className="flex justify-between items-center max-w-7xl mx-auto px-6 md:px-8 h-20">

        {/* Logo */}
        <a
          href="#hero"
          onClick={(e) => handleClick(e, '#hero')}
          className="text-xl font-bold tracking-tighter text-primary dark:text-white hover:text-secondary dark:hover:text-[#4edea3] transition-colors shrink-0"
        >
          Aman Jhajharia
        </a>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-1 text-sm tracking-wide font-medium">
          {NAV_LINKS.map(({ label, href }) => {
            const id = href.slice(1)
            const isActive = active === id
            return (
              <a
                key={id}
                href={href}
                onClick={(e) => handleClick(e, href)}
                className={`relative px-3 py-2 rounded-lg transition-all duration-200 whitespace-nowrap ${
                  isActive
                    ? 'text-primary dark:text-white'
                    : 'text-on-surface-variant dark:text-slate-400 hover:text-primary dark:hover:text-white'
                }`}
              >
                <span
                  className={`absolute bottom-0 left-1/2 -translate-x-1/2 h-0.5 bg-secondary dark:bg-[#4edea3] rounded-full transition-all duration-300 ${
                    isActive ? 'w-4/5 opacity-100' : 'w-0 opacity-0'
                  }`}
                />
                {label}
              </a>
            )
          })}
        </div>

        {/* Right side: dark toggle + hamburger */}
        <div className="flex items-center gap-2">
          <button
            onClick={toggleDark}
            className="p-2 hover:bg-white/10 dark:hover:bg-white/5 rounded-lg transition-all active:scale-95 duration-200 text-primary dark:text-white"
            aria-label="Toggle dark mode"
          >
            <span className="material-symbols-outlined text-[22px]">
              {dark ? 'light_mode' : 'dark_mode'}
            </span>
          </button>

          {/* Hamburger — mobile only */}
          <button
            onClick={() => setMenuOpen((o) => !o)}
            className="md:hidden p-2 hover:bg-white/10 dark:hover:bg-white/5 rounded-lg transition-all active:scale-95 text-primary dark:text-white"
            aria-label="Toggle menu"
          >
            <span className="material-symbols-outlined text-[24px]">
              {menuOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${
          menuOpen ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="bg-white/80 dark:bg-[#09051c]/90 backdrop-blur-2xl border-t border-white/20 dark:border-white/10 px-6 py-4 flex flex-col gap-1">
          {NAV_LINKS.map(({ label, href }) => {
            const id = href.slice(1)
            const isActive = active === id
            return (
              <a
                key={id}
                href={href}
                onClick={(e) => handleClick(e, href)}
                className={`flex items-center justify-between px-4 py-3 rounded-xl font-medium text-sm transition-all ${
                  isActive
                    ? 'bg-secondary/10 dark:bg-[#4edea3]/10 text-secondary dark:text-[#4edea3] font-bold'
                    : 'text-on-surface-variant dark:text-slate-300 hover:bg-white/30 dark:hover:bg-white/5'
                }`}
              >
                {label}
                {isActive && (
                  <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
                )}
              </a>
            )
          })}
        </div>
      </div>
    </nav>
  )
}
