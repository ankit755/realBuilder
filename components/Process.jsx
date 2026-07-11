const steps = [
  { num: '01', title: 'Free Site Visit',        desc: 'We visit your site, walk through your requirements and budget. No cost, no obligation.' },
  { num: '02', title: 'BOQ & Detailed Quotation', desc: 'A full itemised Bill of Quantities — materials, labour, timeline — before anything begins. No hidden costs.' },
  { num: '03', title: 'Material Selection',     desc: 'You approve every material against our standards before we procure — no surprise substitutions.' },
  { num: '04', title: 'Execution & Daily Updates', desc: "Work begins on schedule. You get daily progress photos, not just milestone updates. We're on site every day, not a sub." },
  { num: '05', title: 'Final Inspection & Handover', desc: 'Final walkthrough together, snag list cleared, keys handed over. You move in with full peace of mind.' },
  { num: '06', title: 'Post-Handover Support', desc: "Every project includes a 90-day defect liability period. If anything isn't right, we fix it — no arguments, no extra invoice.", highlight: true },
]

export default function Process() {
  return (
    <section id="process" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">

        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-14">
          <div>
            <span className="section-label">How It Works</span>
            <h2 className="section-heading">
              Simple, Transparent<br />From Start to Finish
            </h2>
          </div>
          <p className="text-brand-muted max-w-xs text-sm leading-relaxed pb-1 md:text-right">
            No guesswork. No surprises. Just a clear path to your finished space — and support after.
          </p>
        </div>

        {/* Steps — horizontal scroll on mobile */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {steps.map((step) => (
            <div key={step.num}
              className={`rounded-xl p-6 border transition-colors ${
                step.highlight
                  ? 'bg-brand-black text-white border-brand-black'
                  : 'bg-brand-offwhite border-transparent'
              }`}
            >
              <span className={`block text-3xl font-extrabold leading-none mb-4 ${
                step.highlight ? 'text-brand-gold' : 'text-brand-gold/40'
              }`}>
                {step.num}
              </span>
              <h3 className={`text-sm font-bold mb-2 ${step.highlight ? 'text-white' : 'text-brand-black'}`}>
                {step.title}
              </h3>
              <p className={`text-xs leading-relaxed ${step.highlight ? 'text-white/60' : 'text-brand-muted'}`}>
                {step.desc}
              </p>
              {step.highlight && (
                <span className="inline-block mt-4 text-2xs font-bold text-brand-gold uppercase tracking-widest border border-brand-gold/30 rounded px-2 py-1">
                  Included Free
                </span>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
