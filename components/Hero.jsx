import siteConfig from '../data/siteConfig'
import translations from '../data/translations'
import { useLanguage, pick } from '../context/LanguageContext'

export default function Hero() {
  const { lang } = useLanguage()
  const t = translations.hero

  return (
    <section id="home" className="relative min-h-screen flex flex-col justify-end pt-[72px] pb-10 md:pt-0 md:pb-24">
      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/completed-exterior-1.jpeg')" }}
      >
        <div className="absolute inset-0 bg-brand-black/45 forest-texture" />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/95 via-brand-dark/40 to-transparent" />
      </div>

      {/* Floating rating badge — desktop only */}
      <div className="absolute top-28 right-12 hidden md:flex flex-col items-center text-center z-10">
        <div className="w-24 h-24 rounded-full border border-brand-gold/30 flex flex-col items-center justify-center">
          <strong className="text-2xl font-extrabold text-brand-gold leading-none">{siteConfig.rating}★</strong>
          <span className="text-[9px] text-white/50 uppercase tracking-widest mt-0.5 leading-tight">{pick(lang, t.clientRating)}</span>
        </div>
      </div>

      {/* Main content */}
      <div className="relative z-10 max-w-7xl mx-auto px-5 lg:px-8 w-full">
        {/* Label */}
        <div className="flex items-center gap-3 mb-4 md:mb-6">
          <span className="w-6 md:w-8 h-px bg-brand-gold" />
          <span className="text-brand-gold text-2xs font-bold uppercase tracking-[3px]">
            {pick(lang, t.label)}
          </span>
        </div>

        {/* Headline */}
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold text-white leading-[1.06] tracking-tight mb-3 md:mb-6 max-w-3xl">
          {pick(lang, t.headline1)} <br className="hidden md:block" />
          <em className="not-italic text-brand-gold">{pick(lang, t.headline2)}</em>
        </h1>
        <p className="text-white text-lg md:text-2xl font-semibold mb-3 md:mb-4 max-w-2xl">
          {pick(lang, t.subhead)}
        </p>

        {/* Subheadline */}
        <p className="text-white/60 text-sm md:text-lg max-w-xl mb-6 md:mb-8 leading-relaxed">
          {pick(lang, siteConfig.subTagline)}
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row sm:items-center gap-3 mb-5">
          <a href={`tel:${siteConfig.phone.replace(/\s/g, '')}`}
            className="inline-flex items-center justify-center gap-2 bg-brand-gold text-brand-dark font-bold text-sm px-6 py-3.5 md:py-4 rounded hover:bg-brand-gold-dark transition-colors w-full sm:w-auto">
            {pick(lang, t.ctaCall)}
          </a>
          <a href={siteConfig.whatsapp} target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 bg-white/10 border border-white/20 text-white font-bold text-sm px-6 py-3.5 md:py-4 rounded hover:bg-white/20 transition-colors w-full sm:w-auto">
            {pick(lang, t.ctaWhatsapp)}
          </a>
          <a href="#live-projects"
            className="text-white/60 text-sm hover:text-white transition-colors underline underline-offset-4 text-center">
            {pick(lang, t.ctaWatch)}
          </a>
        </div>

        {/* Trust line */}
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 mb-8 md:mb-16 text-white/50 text-xs md:text-sm">
          <span>{pick(lang, t.trustedBy)}</span>
          <span className="text-brand-gold">★★★★★ {siteConfig.rating}/5 {pick(lang, t.clientRating)}</span>
          {siteConfig.trustPoints.map((point, i) => (
            <span key={i} className="flex items-center gap-1.5">
              <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#c4a882" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="20 6 9 17 4 12"/>
              </svg>
              {pick(lang, point)}
            </span>
          ))}
        </div>

        {/* Stats row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-px border border-white/10 rounded-lg overflow-hidden">
          {siteConfig.stats.map((stat, i) => (
            <div key={i} className="bg-white/5 backdrop-blur-sm px-3 py-3 md:px-5 md:py-4 text-center">
              <strong className="block text-xl md:text-2xl font-extrabold text-brand-gold">{stat.value}</strong>
              <span className="text-[9px] md:text-[10px] text-white/40 uppercase tracking-widest leading-tight">{pick(lang, stat.label)}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
