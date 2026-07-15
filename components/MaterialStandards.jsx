import materials from '../data/materials'
import translations from '../data/translations'
import { useLanguage, pick } from '../context/LanguageContext'

export default function MaterialStandards() {
  const { lang } = useLanguage()
  const t = translations.materials

  return (
    <section className="py-8 md:py-16 bg-white border-y border-gray-100">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center">
        <span className="section-label">{pick(lang, t.label)}</span>
        <h2 className="text-2xl font-extrabold text-brand-black mb-3">
          {pick(lang, t.heading)}
        </h2>
        <p className="text-brand-muted text-sm max-w-xl mx-auto mb-3">
          {pick(lang, t.description)}
        </p>
        <p className="text-brand-black font-semibold text-sm max-w-xl mx-auto mb-8">
          Every material we use is from these brands — verified receipts available on request.
        </p>

        <div className="flex flex-wrap justify-center gap-4 items-center">
          {materials.map((brand) => (
            <span
              key={brand}
              className="text-sm font-bold text-brand-black bg-white border border-brand-gold/40 rounded-lg px-6 py-3 min-h-[40px] flex items-center shadow-sm hover:border-brand-gold transition-colors"
            >
              {brand}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
