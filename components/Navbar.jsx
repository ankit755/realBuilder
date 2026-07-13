import { useState, useEffect } from 'react'
import siteConfig from '../data/siteConfig'
import translations from '../data/translations'
import { useLanguage, pick } from '../context/LanguageContext'

const navLinks = [
  { key: 'about',    href: '#about' },
  { key: 'services', href: '#services' },
  { key: 'projects', href: '#projects' },
  { key: 'process',  href: '#process' },
  { key: 'faq',      href: '#faq' },
]

export default function Navbar() {
  const { lang, setLang } = useLanguage()
  const t = translations.nav
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [menuOpen])

  return (
    <>
      {/* ── Main nav bar ── */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-white border-b border-gray-100 shadow-sm'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8 flex items-center justify-between h-[72px]">

          {/* Logo */}
          <a href="#home" className="flex items-center gap-3 flex-shrink-0 group">
            <div className={`w-9 h-9 rounded flex items-center justify-center transition-colors ${
              scrolled ? 'bg-brand-black' : 'bg-brand-gold'
            }`}>
              <BuildMark />
            </div>
            <div className="leading-none">
              <span className={`block font-extrabold text-[15px] tracking-tight transition-colors ${
                scrolled ? 'text-brand-black' : 'text-white'
              }`}>
                {siteConfig.name.toUpperCase()}
              </span>
              <span className={`block text-[10px] tracking-[2.5px] uppercase font-medium mt-[3px] transition-colors ${
                scrolled ? 'text-brand-gold' : 'text-white/50'
              }`}>
                {pick(lang, t.tagline)}
              </span>
            </div>
          </a>

          {/* Desktop links */}
          <div className="hidden lg:flex items-center gap-9">
            {navLinks.map(({ key, href }) => (
              <a
                key={key}
                href={href}
                className={`relative text-[12px] font-semibold uppercase tracking-[1.2px] group/link transition-colors ${
                  scrolled ? 'text-gray-500 hover:text-brand-black' : 'text-white/70 hover:text-white'
                }`}
              >
                {pick(lang, t[key])}
                <span className="absolute -bottom-0.5 left-0 h-px w-0 bg-brand-gold group-hover/link:w-full transition-all duration-300" />
              </a>
            ))}
          </div>

          {/* Desktop right side */}
          <div className="hidden lg:flex items-center gap-5">
            <a
              href={`tel:${siteConfig.phone.replace(/\s/g, '')}`}
              className={`text-[13px] font-medium transition-colors ${
                scrolled ? 'text-brand-muted hover:text-brand-black' : 'text-white/60 hover:text-white'
              }`}
            >
              {siteConfig.phone}
            </a>
            <button
              onClick={() => setLang(lang === 'en' ? 'hi' : 'en')}
              aria-label="Toggle language"
              className={`text-[12px] font-bold uppercase tracking-wider px-3 py-2 rounded border transition-colors ${
                scrolled
                  ? 'border-gray-200 text-brand-muted hover:border-brand-gold hover:text-brand-black'
                  : 'border-white/30 text-white/70 hover:text-white hover:border-white'
              }`}
            >
              {lang === 'en' ? 'हिं' : 'EN'}
            </button>
            <a
              href="#contact"
              className={`text-[12px] font-bold uppercase tracking-wider px-5 py-2.5 rounded transition-colors ${
                scrolled
                  ? 'bg-brand-black text-white hover:bg-brand-gold hover:text-brand-black'
                  : 'bg-white text-brand-black hover:bg-brand-gold'
              }`}
            >
              {pick(lang, t.getQuote)}
            </a>
          </div>

          {/* Mobile hamburger */}
          <button
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            onClick={() => setMenuOpen(!menuOpen)}
            className="lg:hidden flex flex-col justify-center items-center w-10 h-10 gap-[5px]"
          >
            {[0, 1, 2].map((i) => (
              <span
                key={i}
                className={`block h-px transition-all duration-300 ${
                  scrolled ? 'bg-brand-black' : 'bg-white'
                } ${
                  menuOpen
                    ? i === 0 ? 'w-6 rotate-45 translate-y-[6px]'
                    : i === 1 ? 'w-6 opacity-0'
                    : 'w-6 -rotate-45 -translate-y-[6px]'
                    : 'w-6'
                }`}
              />
            ))}
          </button>
        </div>
      </nav>

      {/* ── Mobile full-screen overlay ── */}
      <div
        className={`fixed inset-0 z-40 bg-brand-black forest-texture flex flex-col justify-center px-10 lg:hidden transition-all duration-400 ${
          menuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        {/* Close button */}
        <button
          onClick={() => setMenuOpen(false)}
          aria-label="Close menu"
          className="absolute top-6 right-6 w-10 h-10 flex items-center justify-center text-white/40 hover:text-white transition-colors"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
            <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
          </svg>
        </button>

        {/* Menu links */}
        <nav className="space-y-1 mb-12">
          {[...navLinks, { key: 'contact', href: '#contact' }].map(({ key, href }, i) => (
            <a
              key={key}
              href={href}
              onClick={() => setMenuOpen(false)}
              className="flex items-center gap-4 py-3 group"
              style={{ transitionDelay: menuOpen ? `${i * 40}ms` : '0ms' }}
            >
              <span className="text-brand-gold/40 text-xs font-bold w-6">0{i + 1}</span>
              <span className="text-3xl font-extrabold text-white group-hover:text-brand-gold transition-colors">
                {pick(lang, t[key])}
              </span>
            </a>
          ))}
        </nav>

        {/* Language toggle */}
        <button
          onClick={() => setLang(lang === 'en' ? 'hi' : 'en')}
          className="self-start inline-block text-xs font-bold uppercase tracking-wider text-white/60 border border-white/30 rounded px-3 py-2 mb-8 hover:text-white hover:border-white transition-colors"
        >
          {lang === 'en' ? 'हिंदी में देखें' : 'View in English'}
        </button>

        {/* Contact details at bottom */}
        <div className="border-t border-white/10 pt-8 space-y-1">
          <p className="text-white/40 text-sm">{siteConfig.phone} · {siteConfig.phone2}</p>
          <p className="text-white/40 text-sm">{siteConfig.email}</p>
          <p className="text-white/40 text-sm">{siteConfig.location}</p>
        </div>
      </div>
    </>
  )
}

// Small building icon for the logo mark
const BuildMark = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/>
    <polyline points="9 22 9 12 15 12 15 22"/>
  </svg>
)
