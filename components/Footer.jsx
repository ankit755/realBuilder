import siteConfig from '../data/siteConfig'
import translations from '../data/translations'
import { useLanguage, pick } from '../context/LanguageContext'

export default function Footer() {
  const { lang } = useLanguage()
  const t = translations.footer

  return (
    <footer className="bg-brand-dark text-white/30 py-8 px-6">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-sm">
        <p>
          © {new Date().getFullYear()}{' '}
          <span className="text-brand-gold">{siteConfig.name}</span>
          {' '}· {pick(lang, t.tagline)}
        </p>
        <div className="flex items-center gap-6">
          <a href={`tel:${siteConfig.phone.replace(/\s/g, '')}`} className="hover:text-white transition-colors">{siteConfig.phone}</a>
          <a href={`mailto:${siteConfig.email}`} className="hover:text-white transition-colors">{siteConfig.email}</a>
        </div>
      </div>
    </footer>
  )
}
