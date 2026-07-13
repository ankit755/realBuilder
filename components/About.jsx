import siteConfig from '../data/siteConfig'
import translations from '../data/translations'
import { useLanguage, pick } from '../context/LanguageContext'

export default function About() {
  const { lang } = useLanguage()
  const t = translations.about

  return (
    <section id="about" className="py-24 bg-brand-offwhite">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-14 lg:gap-20 items-center">

          {/* ── Image column ── */}
          <div className="relative">
            <img
              src="/headshot.png"
              alt="Ankit Pandey, founder of Aluminium Fort"
              className="w-full h-[480px] md:h-[560px] object-contain bg-white rounded-lg"
            />
            {/* Floating stat card */}
            <div className="absolute -bottom-5 -right-4 md:-right-6 bg-white rounded-lg shadow-xl px-5 py-4 flex items-center gap-4 border border-brand-offwhite">
              <div className="w-12 h-12 rounded bg-brand-pale flex items-center justify-center text-brand-black">
                <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>
                </svg>
              </div>
              <div>
                <strong className="block text-2xl font-extrabold text-brand-black leading-none">100%</strong>
                <span className="text-[11px] text-brand-muted uppercase tracking-wide">{pick(lang, t.statLabel)}</span>
              </div>
            </div>
            {/* Decorative vertical line */}
            <div className="absolute -left-3 top-12 bottom-12 w-px bg-brand-gold/40 hidden md:block" />
          </div>

          {/* ── Text column ── */}
          <div>
            <span className="section-label">{pick(lang, t.label)}</span>

            <h2 className="section-heading mb-6">
              {pick(lang, t.heading)}
            </h2>

            <p className="text-brand-muted leading-relaxed mb-4">
              {pick(lang, t.intro, { name: siteConfig.name })}
            </p>
            <p className="text-brand-muted leading-relaxed mb-8">
              {pick(lang, t.body, { city: siteConfig.city, regions: siteConfig.regionsServed })}
            </p>

            {/* Credential grid */}
            <div className="grid grid-cols-2 gap-y-3 gap-x-4 mb-8">
              {siteConfig.credentials.map((item, i) => (
                <div key={i} className="flex items-center gap-2.5">
                  <div className="w-4 h-4 rounded-full bg-brand-pale border border-brand-gold/40 flex items-center justify-center flex-shrink-0">
                    <svg xmlns="http://www.w3.org/2000/svg" width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="#c4a882" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12"/>
                    </svg>
                  </div>
                  <span className="text-sm text-brand-text font-medium">{pick(lang, item)}</span>
                </div>
              ))}
            </div>

            <a
              href="#contact"
              className="inline-block bg-brand-black text-white text-sm font-semibold px-6 py-3 rounded hover:bg-brand-gold hover:text-brand-dark transition-colors"
            >
              {pick(lang, t.cta)}
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
