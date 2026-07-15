import siteConfig from '../data/siteConfig'
import translations from '../data/translations'
import { useLanguage, pick } from '../context/LanguageContext'

export default function FinalCTA() {
  const { lang } = useLanguage()
  const t = translations.finalCta

  return (
    <section className="py-10 md:py-20 bg-brand-black forest-texture">
      <div className="max-w-3xl mx-auto px-6 text-center">
        <h2 className="text-3xl md:text-4xl font-extrabold text-white leading-tight mb-4">
          {pick(lang, t.heading)}
        </h2>
        <p className="text-white/50 mb-8 max-w-xl mx-auto">
          {pick(lang, t.description, { name: siteConfig.name })}
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <a href={`tel:${siteConfig.phone.replace(/\s/g, '')}`}
            className="inline-flex items-center justify-center gap-2 bg-brand-gold text-brand-dark font-bold text-sm px-7 py-3.5 rounded hover:bg-brand-gold-dark transition-colors w-full sm:w-auto">
            {pick(lang, t.ctaCall)}
          </a>
          <a href={siteConfig.whatsapp} target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 bg-white/10 border border-white/20 text-white font-bold text-sm px-7 py-3.5 rounded hover:bg-white/20 transition-colors w-full sm:w-auto">
            {pick(lang, t.ctaWhatsapp)}
          </a>
        </div>
      </div>
    </section>
  )
}
