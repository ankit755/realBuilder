import testimonials from '../data/testimonials'
import translations from '../data/translations'
import { useLanguage, pick } from '../context/LanguageContext'

export default function Testimonials() {
  const { lang } = useLanguage()
  const t = translations.testimonials

  return (
    <section id="testimonials" className="py-24 bg-brand-offwhite">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">

        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-14">
          <div>
            <span className="section-label">{pick(lang, t.label)}</span>
            <h2 className="section-heading">{pick(lang, t.heading)}</h2>
          </div>
          {/* Large decorative quote */}
          <span className="text-[8rem] leading-none font-serif text-brand-gold/20 select-none hidden md:block mb-[-1rem]">
            &ldquo;
          </span>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((item, i) => (
            <div key={item.id}
              className={`bg-white rounded-xl p-7 shadow-sm border border-gray-100 flex flex-col ${
                i === 1 ? 'md:translate-y-4' : ''
              }`}
            >
              {/* Stars */}
              <div className="flex gap-0.5 mb-5">
                {Array.from({ length: item.rating }).map((_, j) => (
                  <svg key={j} xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="#c4a882">
                    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
                  </svg>
                ))}
              </div>

              <p className="text-brand-muted text-sm leading-relaxed flex-1 mb-6">
                &ldquo;{pick(lang, item.text)}&rdquo;
              </p>

              <div className="flex items-center gap-3 pt-5 border-t border-gray-100">
                <img src={item.avatar} alt={item.name}
                  className="w-10 h-10 rounded-full object-cover ring-2 ring-brand-offwhite" />
                <div>
                  <strong className="block text-sm text-brand-black font-bold">{item.name}</strong>
                  <span className="text-xs text-brand-muted">{pick(lang, item.role)}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
