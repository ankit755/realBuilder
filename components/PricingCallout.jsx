import siteConfig from '../data/siteConfig'
import translations from '../data/translations'
import { useLanguage, pick } from '../context/LanguageContext'

export default function PricingCallout() {
  const { lang } = useLanguage()
  const t = translations.pricing

  return (
    <section id="pricing" className="py-16 bg-brand-black forest-texture">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-8">

          <div className="max-w-sm">
            <span className="section-label">{pick(lang, t.label)}</span>
            <h2 className="text-2xl font-extrabold text-white leading-tight mb-2">
              {pick(lang, t.heading)}
            </h2>
            <p className="text-white/40 text-sm leading-relaxed">
              {pick(lang, t.description)}
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 flex-1 md:max-w-xl">
            {siteConfig.pricing.map((p, i) => (
              <div key={i} className="bg-white/5 rounded-xl p-4 text-center border border-white/10 hover:border-brand-gold/30 transition-colors">
                <p className="text-[10px] text-white/40 uppercase tracking-wider mb-2 leading-snug">{pick(lang, p.type)}</p>
                <p className="text-xl font-extrabold text-brand-gold">{p.from}</p>
                <p className="text-[10px] text-white/30 mt-0.5">{p.unit}</p>
              </div>
            ))}
          </div>

          <a href="#contact"
            className="flex-shrink-0 inline-block bg-brand-gold text-brand-dark font-bold text-sm px-6 py-3 rounded hover:bg-brand-gold-dark transition-colors text-center">
            {pick(lang, t.cta)}
          </a>
        </div>
      </div>
    </section>
  )
}
