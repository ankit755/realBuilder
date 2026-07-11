import materials from '../data/materials'

export default function MaterialStandards() {
  return (
    <section className="py-16 bg-white border-y border-gray-100">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center">
        <span className="section-label">Material Standards</span>
        <h2 className="text-2xl font-extrabold text-brand-black mb-3">
          We Only Build With Brands We Trust
        </h2>
        <p className="text-brand-muted text-sm max-w-xl mx-auto mb-10">
          No unnamed, unverified materials. Every project is built with genuine, branded products — confirmed with you before procurement.
        </p>

        <div className="flex flex-wrap justify-center gap-3">
          {materials.map((brand) => (
            <span
              key={brand}
              className="text-sm font-semibold text-brand-black bg-brand-pale border border-brand-gold/30 rounded-full px-5 py-2.5"
            >
              {brand}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
