import siteConfig from '../data/siteConfig'
import translations from '../data/translations'
import { useLanguage, pick } from '../context/LanguageContext'

export default function Hero() {
  const { lang } = useLanguage()
  const t = translations.hero

  return (
    <section id="home" className="relative lg:min-h-screen flex flex-col justify-start lg:justify-end pt-[72px] pb-12 lg:pb-24">
      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1920&q=85')" }}
      >
        <div className="absolute inset-0 bg-brand-black/25 forest-texture" />
        <div className="absolute inset-0" style={{ background: 'linear-gradient(to right, rgba(0,0,0,0.78) 0%, rgba(0,0,0,0.30) 55%, rgba(0,0,0,0.05) 100%)' }} />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/90 via-brand-dark/10 to-transparent" />
      </div>

      {/* Floating rating badge — desktop only */}
      <div className="absolute top-28 right-8 hidden md:flex flex-col items-center text-center z-10">
        <div className="w-24 h-24 rounded-full border border-brand-gold/60 bg-black/55 backdrop-blur-sm flex flex-col items-center justify-center">
          <strong className="text-2xl font-extrabold text-brand-gold leading-none">{siteConfig.rating}★</strong>
          <span className="text-[9px] text-white/80 uppercase tracking-widest mt-0.5 leading-tight">{pick(lang, t.clientRating)}</span>
        </div>
      </div>

      {/* Main content */}
      <div className="relative z-10 max-w-7xl mx-auto px-5 lg:px-8 w-full mt-8 lg:mt-0">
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

        {/* CTAs — one primary, one secondary ghost */}
        <div className="flex flex-col sm:flex-row sm:items-center gap-3 mb-6 md:mb-10">
          <a href={`tel:${siteConfig.phone.replace(/\s/g, '')}`}
            className="inline-flex items-center justify-center gap-2 bg-brand-gold text-brand-dark font-bold text-sm px-8 py-[14px] md:py-[16px] rounded hover:bg-brand-gold-dark transition-colors w-full sm:w-auto min-h-[52px]">
            <svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81a19.79 19.79 0 01-3.07-8.64A2 2 0 012.18 1h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.91 8.09a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/></svg>
            {pick(lang, t.ctaCall)}
          </a>
          <a href={`${siteConfig.whatsapp}?text=Hi%2C%20I%20want%20to%20book%20a%20free%20site%20visit`} target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 bg-transparent border border-white/40 text-white font-semibold text-sm px-5 py-3 rounded hover:bg-white/10 transition-colors w-full sm:w-auto">
            <svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
            {pick(lang, t.ctaWhatsapp)}
          </a>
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
