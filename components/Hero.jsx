import siteConfig from '../data/siteConfig'

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex flex-col justify-end pt-[72px] pb-10 md:pt-0 md:pb-24">
      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=1600&q=80')" }}
      >
        <div className="absolute inset-0 bg-brand-black/70 forest-texture" />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/80 via-transparent to-transparent" />
      </div>

      {/* Floating badge — desktop only */}
      <div className="absolute top-28 right-12 hidden md:flex flex-col items-center text-center z-10">
        <div className="w-24 h-24 rounded-full border border-brand-gold/30 flex flex-col items-center justify-center">
          <strong className="text-2xl font-extrabold text-brand-gold leading-none">12+</strong>
          <span className="text-[9px] text-white/50 uppercase tracking-widest mt-0.5 leading-tight">Years<br/>on site</span>
        </div>
      </div>

      {/* Main content */}
      <div className="relative z-10 max-w-7xl mx-auto px-5 lg:px-8 w-full">
        {/* Label */}
        <div className="flex items-center gap-3 mb-4 md:mb-6">
          <span className="w-6 md:w-8 h-px bg-brand-gold" />
          <span className="text-brand-gold text-2xs font-bold uppercase tracking-[3px]">
            Builder &amp; Construction Specialist
          </span>
        </div>

        {/* Headline */}
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold text-white leading-[1.06] tracking-tight mb-3 md:mb-6 max-w-3xl">
          Building Spaces <br className="hidden md:block" />
          That <em className="not-italic text-brand-gold">Work</em> For You
        </h1>

        {/* Subheadline */}
        <p className="text-white/60 text-sm md:text-lg max-w-xl mb-6 md:mb-10 leading-relaxed">
          {siteConfig.subTagline}
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row sm:items-center gap-3 mb-8 md:mb-16">
          <a href="#contact"
            className="inline-flex items-center justify-center gap-2 bg-brand-gold text-brand-dark font-bold text-sm px-6 py-3.5 md:py-4 rounded hover:bg-brand-gold-dark transition-colors w-full sm:w-auto">
            Get a Free Quote
            <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>
            </svg>
          </a>
          <a href="#projects"
            className="text-white/50 text-sm hover:text-white transition-colors underline underline-offset-4 text-center">
            Browse my work first ↓
          </a>
        </div>

        {/* Stats row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-px border border-white/10 rounded-lg overflow-hidden">
          {siteConfig.stats.map((stat, i) => (
            <div key={i} className="bg-white/5 backdrop-blur-sm px-3 py-3 md:px-5 md:py-4 text-center">
              <strong className="block text-xl md:text-2xl font-extrabold text-brand-gold">{stat.value}</strong>
              <span className="text-[9px] md:text-[10px] text-white/40 uppercase tracking-widest leading-tight">{stat.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
