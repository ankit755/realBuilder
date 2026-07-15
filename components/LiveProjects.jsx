import { useState } from 'react'
import liveFeed from '../data/liveFeed'
import translations from '../data/translations'
import { useLanguage, pick } from '../context/LanguageContext'

function PlayIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="#0d0d0d">
      <polygon points="6 3 20 12 6 21 6 3" />
    </svg>
  )
}

function StatusLabel({ item, lang }) {
  return (
    <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/90 via-black/60 to-transparent p-4 translate-y-1 group-hover:translate-y-0 transition-transform duration-300">
      <span className="text-brand-gold text-xs font-bold uppercase tracking-widest">{pick(lang, item.status)}</span>
      <h3 className="text-white font-bold text-sm mt-0.5">{pick(lang, item.caption)}</h3>
    </div>
  )
}

function LiveCard({ item, lang }) {
  const [playing, setPlaying] = useState(false)
  const isFeatured = !!item.featured
  const heightStyle = { height: isFeatured ? '100%' : '260px', minHeight: isFeatured ? '460px' : '220px' }

  if (item.type === 'video' && playing) {
    return (
      <video
        src={item.src}
        controls
        autoPlay
        playsInline
        className="w-full rounded-lg bg-black"
        style={heightStyle}
      />
    )
  }

  if (item.type === 'video') {
    return (
      <button
        onClick={() => setPlaying(true)}
        className={`group relative w-full overflow-hidden rounded-lg bg-brand-black flex items-center justify-center ${isFeatured ? 'md:col-span-2 md:row-span-2' : ''}`}
        style={heightStyle}
      >
        <span className="absolute inset-0 bg-gradient-to-br from-brand-dark to-black" />
        <span className="relative z-10 w-16 h-16 rounded-full bg-brand-gold flex items-center justify-center group-hover:scale-110 transition-transform">
          <PlayIcon />
        </span>
        <StatusLabel item={item} lang={lang} />
      </button>
    )
  }

  return (
    <div className={`group relative overflow-hidden rounded-lg ${isFeatured ? 'md:col-span-2 md:row-span-2' : ''}`}>
      <img
        src={item.src}
        alt={pick(lang, item.caption)}
        loading="lazy"
        className="w-full object-cover group-hover:scale-105 transition-transform duration-500"
        style={heightStyle}
      />
      <StatusLabel item={item} lang={lang} />
    </div>
  )
}

export default function LiveProjects() {
  const { lang } = useLanguage()
  const t = translations.liveProjects

  return (
    <section id="live-projects" className="py-12 md:py-24 bg-brand-offwhite">
      <div className="max-w-7xl mx-auto px-6">

        <div className="mb-10">
          <p className="section-label">{pick(lang, t.label)}</p>
          <h2 className="text-4xl font-extrabold text-brand-black leading-tight mb-4">
            {pick(lang, t.heading)}
          </h2>
          <p className="text-brand-muted max-w-xl">
            {pick(lang, t.description)}
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {liveFeed.map((item, i) => (
            <LiveCard key={i} item={item} lang={lang} />
          ))}
        </div>
      </div>
    </section>
  )
}
