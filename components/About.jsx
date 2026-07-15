import siteConfig from '../data/siteConfig'
import translations from '../data/translations'
import { useLanguage, pick } from '../context/LanguageContext'

export default function About() {
  const { lang } = useLanguage()
  const t = translations.about

  return (
    <section id="about" className="py-12 md:py-24 bg-brand-offwhite">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-14 lg:gap-20 items-center">

          {/* ── Image column ── */}
          <div className="relative">
            <div className="relative rounded-lg overflow-hidden bg-white">
              <img
                src="/headshot.png"
                alt="Ankit Pandey, Founder of Aluminium Fort"
                className="w-full h-[480px] md:h-[560px] object-contain"
              />
              {/* Founder name overlay */}
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-brand-black/90 to-transparent px-5 py-5">
                <p className="text-brand-gold font-extrabold text-lg leading-tight">Ankit Pandey</p>
                <p className="text-white/80 text-sm">Founder &amp; Site Director, Aluminium Fort</p>
                <p className="text-white/60 text-xs italic mt-1">"I'm on every site. You'll have my personal number from day one."</p>
              </div>
            </div>
            {/* Floating stat card */}
            <div className="absolute -top-4 -right-4 md:-right-6 bg-white rounded-lg shadow-xl px-5 py-4 flex items-center gap-4 border border-brand-offwhite">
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

            {/* 90-Day Warranty Callout */}
            <div className="mb-6 inline-flex items-center gap-3 border-2 border-brand-gold rounded-lg px-5 py-3 bg-brand-gold/5">
              <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#c4a882" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
                <polyline points="9 12 11 14 15 10"/>
              </svg>
              <div>
                <p className="text-sm font-bold text-brand-black">90-Day Workmanship Guarantee</p>
                <p className="text-xs text-brand-muted">If anything we built fails within 90 days, we fix it free. No arguments.</p>
              </div>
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
