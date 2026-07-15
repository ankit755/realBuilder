import services from '../data/services'
import translations from '../data/translations'
import { useLanguage, pick } from '../context/LanguageContext'

const icons = {
  1: <path d="M3 3h18v18H3V3zm6 18V12h6v9M3 9h18M9 3v6M15 3v6" />,
  2: <><path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></>,
  3: <><path d="M2 20V10l5-3v3l5-3v3l5-3v10H2z"/><path d="M10 20v-3h4v3M2 14h5M11 14h5"/></>,
  4: <path d="M14.7 6.3a1 1 0 000 1.4l1.6 1.6a1 1 0 001.4 0l3.77-3.77a6 6 0 01-7.94 7.94l-6.91 6.91a2.12 2.12 0 01-3-3l6.91-6.91a6 6 0 017.94-7.94l-3.76 3.76z"/>,
  5: <><path d="M2 18a1 1 0 001 1h18a1 1 0 001-1v-2a1 1 0 00-1-1H3a1 1 0 00-1 1v2z"/><path d="M10 10V6a2 2 0 114 0v4"/><path d="M4 15v-3a8 8 0 0116 0v3"/></>,
  6: <><path d="M18.37 2.63L14 7l-1.59-1.59a2 2 0 00-2.82 0L8 7l9 9 1.59-1.59a2 2 0 000-2.82L17 10l4.37-4.37a2.12 2.12 0 00-3-3z"/><path d="M9 8c-2 3-4 3.5-7 4l8 10c2-1 6-5 6-7"/></>,
}

const Icon = ({ id }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24"
    fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    {icons[id]}
  </svg>
)

export default function Services() {
  const { lang } = useLanguage()
  const t = translations.services

  return (
    <section id="services" className="py-12 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">

        {/* Header — split layout */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14">
          <div>
            <span className="section-label">{pick(lang, t.label)}</span>
            <h2 className="section-heading">
              {pick(lang, t.heading)}
            </h2>
          </div>
          <p className="text-brand-muted max-w-sm md:text-right leading-relaxed text-sm pb-1">
            {pick(lang, t.description)}
          </p>
        </div>

        {/* Service cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map((s) => (
            <div key={s.id}
              className="group border border-gray-100 rounded-xl p-7 hover:border-brand-gold/40 hover:shadow-md transition-all duration-300 relative overflow-hidden cursor-default"
            >
              {/* Large background number */}
              <span className="absolute top-3 right-4 text-7xl font-extrabold text-brand-pale select-none leading-none">
                {s.id}
              </span>

              {/* Icon */}
              <div className="relative w-11 h-11 bg-brand-pale rounded-lg flex items-center justify-center mb-5 text-brand-black group-hover:bg-brand-gold group-hover:text-white transition-colors duration-300">
                <Icon id={s.id} />
              </div>

              <h3 className="text-base font-bold text-brand-black mb-2">{pick(lang, s.title)}</h3>
              <p className="text-sm text-brand-muted leading-relaxed">{pick(lang, s.description)}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
