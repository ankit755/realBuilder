// Fix #11: lazy loading on all images
// Fix #12: Removed filter tabs (too few projects per category — looks sparse).
//           Replaced with project detail labels for credibility.
import projects from '../data/projects'
import siteConfig from '../data/siteConfig'
import translations from '../data/translations'
import { useLanguage, pick } from '../context/LanguageContext'

export default function Projects() {
  const { lang } = useLanguage()
  const t = translations.projects

  return (
    <section id="projects" className="py-12 md:py-24 bg-brand-black">
      <div className="max-w-7xl mx-auto px-6">

        <div className="mb-10">
          <p className="section-label">{pick(lang, t.label)}</p>
          <h2 className="text-4xl font-extrabold text-white leading-tight mb-4">
            {pick(lang, t.heading)}
          </h2>
          <p className="text-white/50 max-w-xl">
            {pick(lang, t.description)}
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {projects.map((project, i) => {
            const isFeatured = project.featured
            return (
              <div
                key={project.id}
                className={`group relative overflow-hidden rounded-lg ${isFeatured ? 'md:col-span-2 md:row-span-2' : ''}`}
              >
                <img
                  src={project.image}
                  alt={`${pick(lang, project.title)} — ${pick(lang, project.category)} project by ${siteConfig.name} in ${project.location}`}
                  loading="lazy"
                  className="w-full object-cover group-hover:scale-105 transition-transform duration-500"
                  style={{
                    height: isFeatured ? '100%' : '260px',
                    minHeight: isFeatured ? '460px' : '220px',
                  }}
                />

                {/* Always-visible label strip at bottom */}
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/90 via-black/60 to-transparent p-4 translate-y-1 group-hover:translate-y-0 transition-transform duration-300">
                  <span className="text-brand-gold text-xs font-bold uppercase tracking-widest">{pick(lang, project.category)}</span>
                  <h3 className="text-white font-bold text-sm mt-0.5">{pick(lang, project.title)}</h3>
                  <p className="text-white/50 text-xs mt-1">
                    {project.location} · {project.size} · {pick(lang, project.duration)}
                  </p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
