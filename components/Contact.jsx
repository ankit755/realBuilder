// Fix #10: CTA copy updated — "what happens next" is now explicit
// Fix #19: Phone shown as placeholder with WhatsApp option noted
import { useState } from 'react'
import siteConfig from '../data/siteConfig'
import translations from '../data/translations'
import { useLanguage, pick } from '../context/LanguageContext'

const projectTypes = [
  { en: 'Office Fit-out', hi: 'ऑफिस फिट-आउट' },
  { en: 'Residential Interior', hi: 'आवासीय इंटीरियर' },
  { en: 'Factory / Industrial Build', hi: 'फैक्ट्री / औद्योगिक निर्माण' },
  { en: 'Repair & Renovation', hi: 'मरम्मत एवं नवीनीकरण' },
  { en: 'Ground-up Construction', hi: 'शुरू से निर्माण' },
  { en: 'Other', hi: 'अन्य' },
]

const emptyForm = { name: '', phone: '', email: '', type: '', message: '' }

export default function Contact() {
  const { lang } = useLanguage()
  const t = translations.contact
  const [form, setForm] = useState(emptyForm)
  const [submitted, setSubmitted] = useState(false)

  const set = (field) => (e) => setForm({ ...form, [field]: e.target.value })

  const handleSubmit = (e) => {
    e.preventDefault()
    // TODO: wire up real handler — Formspree, EmailJS, or backend API
    // Formspree: replace action="" with https://formspree.io/f/YOUR_ID and remove onSubmit
    setSubmitted(true)
    setForm(emptyForm)
    setTimeout(() => setSubmitted(false), 5000)
  }

  return (
    <section id="contact" className="py-24 bg-brand-black">
      <div className="max-w-7xl mx-auto px-6">

        {/* Fix #10: Headline answers "what happens next" */}
        <div className="mb-14">
          <p className="section-label">{pick(lang, t.label)}</p>
          <h2 className="text-4xl font-extrabold text-white leading-tight mb-4">
            {pick(lang, t.heading)}
          </h2>
          <p className="text-white/50 max-w-xl">
            {pick(lang, t.description)}
          </p>
        </div>

        <div className="grid md:grid-cols-[1fr_1.5fr] gap-16">

          {/* Contact info */}
          <div>
            <h3 className="text-xl font-bold text-white mb-8">
              {pick(lang, t.infoHeading)}
            </h3>

            {[
              { icon: PhoneIcon, label: t.phoneLabel, value: `${siteConfig.phone} · ${siteConfig.phone2}` },
              { icon: MailIcon,  label: t.emailLabel,    value: siteConfig.email },
              { icon: PinIcon,   label: t.locationLabel, value: siteConfig.location },
              { icon: ClockIcon, label: t.responseLabel, value: pick(lang, t.responseValue) },
            ].map((item, i) => (
              <div key={i} className="flex items-start gap-4 mb-6">
                <div className="w-11 h-11 bg-white/5 border border-brand-gold/30 rounded-lg flex items-center justify-center flex-shrink-0 text-brand-gold">
                  <item.icon />
                </div>
                <div>
                  <strong className="block text-xs uppercase tracking-widest text-brand-gold mb-0.5">{pick(lang, item.label)}</strong>
                  <span className="text-sm text-white/70">{item.value}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Form */}
          <div className="bg-white rounded-lg p-8">
            <h3 className="text-lg font-bold text-brand-black mb-6">{pick(lang, t.formHeading)}</h3>

            {submitted ? (
              <div className="text-center py-12">
                <div className="text-5xl mb-4">✅</div>
                <p className="font-semibold text-brand-black">{pick(lang, t.submittedTitle)}</p>
                <p className="text-sm text-gray-500 mt-1">
                  {pick(lang, t.submittedBody)}
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-gray-600 mb-1.5">{pick(lang, t.fieldName)}</label>
                    <input type="text" required placeholder={pick(lang, t.fieldNamePh)}
                      value={form.name} onChange={set('name')}
                      className="w-full px-3.5 py-2.5 border border-gray-200 rounded text-sm bg-gray-50 focus:outline-none focus:border-brand-gold transition-colors" />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-gray-600 mb-1.5">{pick(lang, t.fieldPhone)}</label>
                    <input type="tel" required placeholder={pick(lang, t.fieldPhonePh)}
                      value={form.phone} onChange={set('phone')}
                      className="w-full px-3.5 py-2.5 border border-gray-200 rounded text-sm bg-gray-50 focus:outline-none focus:border-brand-gold transition-colors" />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-gray-600 mb-1.5">{pick(lang, t.fieldEmail)}</label>
                  <input type="email" required placeholder={pick(lang, t.fieldEmailPh)}
                    value={form.email} onChange={set('email')}
                    className="w-full px-3.5 py-2.5 border border-gray-200 rounded text-sm bg-gray-50 focus:outline-none focus:border-brand-gold transition-colors" />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-gray-600 mb-1.5">{pick(lang, t.fieldType)}</label>
                  <select required value={form.type} onChange={set('type')}
                    className="w-full px-3.5 py-2.5 border border-gray-200 rounded text-sm bg-gray-50 text-gray-600 focus:outline-none focus:border-brand-gold transition-colors">
                    <option value="" disabled>{pick(lang, t.fieldTypePh)}</option>
                    {projectTypes.map((pt) => <option key={pt.en} value={pt.en}>{pick(lang, pt)}</option>)}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-gray-600 mb-1.5">{pick(lang, t.fieldBrief)}</label>
                  <textarea required rows={4}
                    placeholder={pick(lang, t.fieldBriefPh)}
                    value={form.message} onChange={set('message')}
                    className="w-full px-3.5 py-2.5 border border-gray-200 rounded text-sm bg-gray-50 focus:outline-none focus:border-brand-gold transition-colors resize-none" />
                </div>

                {/* Fix #10: Clear CTA with next-step micro-copy */}
                <button type="submit"
                  className="w-full bg-brand-black text-white font-semibold py-3.5 rounded text-sm hover:bg-brand-gold hover:text-brand-black transition-colors mt-1">
                  {pick(lang, t.submit)}
                </button>
                <p className="text-xs text-gray-400 text-center mt-1">
                  {pick(lang, t.submitNote)}
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

// Inline SVG icons for contact items
const PhoneIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81a19.79 19.79 0 01-3.07-8.64A2 2 0 012.18 1h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.91 8.09a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/>
  </svg>
)
const MailIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/>
  </svg>
)
const PinIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/>
  </svg>
)
const ClockIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
  </svg>
)
