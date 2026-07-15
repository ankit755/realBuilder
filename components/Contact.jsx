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

// ── Validation messages (EN / HI) ───────────────────────────────────────────
const VM = {
  nameRequired:   { en: 'Full name is required',                       hi: 'पूरा नाम आवश्यक है' },
  nameShort:      { en: 'Name must be at least 2 characters',          hi: 'नाम कम से कम 2 अक्षर का होना चाहिए' },
  nameInvalid:    { en: 'Name should only contain letters',            hi: 'नाम में केवल अक्षर होने चाहिए' },
  phoneRequired:  { en: 'Phone number is required',                    hi: 'फ़ोन नंबर आवश्यक है' },
  phoneInvalid:   { en: 'Enter a valid 10-digit Indian mobile number', hi: '10 अंकों का वैध भारतीय मोबाइल नंबर दर्ज करें' },
  emailRequired:  { en: 'Email address is required',                   hi: 'ईमेल पता आवश्यक है' },
  emailInvalid:   { en: 'Enter a valid email address',                 hi: 'वैध ईमेल पता दर्ज करें' },
  typeRequired:   { en: 'Please select a project type',                hi: 'कृपया प्रोजेक्ट का प्रकार चुनें' },
  msgRequired:    { en: 'Please tell us about your project',           hi: 'कृपया अपने प्रोजेक्ट के बारे में बताएं' },
  msgShort:       { en: 'Please provide at least 10 characters',       hi: 'कम से कम 10 अक्षर लिखें' },
  legend:         { en: 'Required fields',                             hi: 'आवश्यक फ़ील्ड' },
}
const vm = (key, lang) => VM[key][lang] || VM[key].en

// ── Validation rules ────────────────────────────────────────────────────────
const validateForm = (form, lang) => {
  const errs = {}

  if (!form.name.trim())
    errs.name = vm('nameRequired', lang)
  else if (form.name.trim().length < 2)
    errs.name = vm('nameShort', lang)
  else if (!/^[a-zA-Zऀ-ॿ\s.'-]+$/.test(form.name.trim()))
    errs.name = vm('nameInvalid', lang)

  const digits = form.phone.replace(/[\s\-()+]/g, '')
  if (!form.phone.trim())
    errs.phone = vm('phoneRequired', lang)
  else if (!/^[6-9]\d{9}$/.test(digits))
    errs.phone = vm('phoneInvalid', lang)

  if (!form.email.trim())
    errs.email = vm('emailRequired', lang)
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim()))
    errs.email = vm('emailInvalid', lang)

  if (!form.type)
    errs.type = vm('typeRequired', lang)

  if (!form.message.trim())
    errs.message = vm('msgRequired', lang)
  else if (form.message.trim().length < 10)
    errs.message = vm('msgShort', lang)

  return errs
}

export default function Contact() {
  const { lang } = useLanguage()
  const t = translations.contact
  const [form, setForm] = useState(emptyForm)
  const [fieldErrors, setFieldErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [submitError, setSubmitError] = useState('')

  // Update field value and clear its error on change
  const set = (field) => (e) => {
    setForm(prev => ({ ...prev, [field]: e.target.value }))
    if (fieldErrors[field]) setFieldErrors(prev => ({ ...prev, [field]: '' }))
  }

  // Also validate on blur for early feedback
  const onBlur = (field) => () => {
    const errs = validateForm({ ...form }, lang)
    if (errs[field]) setFieldErrors(prev => ({ ...prev, [field]: errs[field] }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const errs = validateForm(form, lang)
    if (Object.keys(errs).length > 0) {
      setFieldErrors(errs)
      // Scroll to first error
      const firstField = Object.keys(errs)[0]
      document.getElementById(`field-${firstField}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' })
      return
    }
    setLoading(true)
    setSubmitError('')
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error || 'Something went wrong')
      setSubmitted(true)
      setForm(emptyForm)
      setFieldErrors({})
    } catch (err) {
      setSubmitError(err.message || 'Failed to send. Please try WhatsApp instead.')
    } finally {
      setLoading(false)
    }
  }

  // Input class helper — red border when field has error
  const inputCls = (field) =>
    `w-full px-3.5 py-2.5 border rounded text-sm bg-gray-50 focus:outline-none transition-colors ${
      fieldErrors[field]
        ? 'border-red-400 focus:border-red-500 bg-red-50/30'
        : 'border-gray-200 focus:border-brand-gold'
    }`

  return (
    <section id="contact" className="py-12 md:py-24 bg-brand-black">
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
              {
                icon: PhoneIcon,
                label: t.phoneLabel,
                content: (
                  <span className="text-sm text-white/70">
                    <a href={`tel:${siteConfig.phone.replace(/\s/g, '')}`} className="hover:text-white transition-colors">{siteConfig.phone}</a>
                    {' · '}
                    <a href={`tel:${siteConfig.phone2.replace(/\s/g, '')}`} className="hover:text-white transition-colors">{siteConfig.phone2}</a>
                  </span>
                ),
              },
              { icon: MailIcon,  label: t.emailLabel,    content: <a href={`mailto:${siteConfig.email}`} className="text-sm text-white/70 hover:text-white transition-colors">{siteConfig.email}</a> },
              { icon: PinIcon,   label: t.locationLabel, content: <span className="text-sm text-white/70">{siteConfig.location}</span> },
              { icon: ClockIcon, label: t.responseLabel, content: <span className="text-sm text-white/70">{pick(lang, t.responseValue)}</span> },
            ].map((item, i) => (
              <div key={i} className="flex items-start gap-4 mb-6">
                <div className="w-11 h-11 bg-white/5 border border-brand-gold/30 rounded-lg flex items-center justify-center flex-shrink-0 text-brand-gold">
                  <item.icon />
                </div>
                <div>
                  <strong className="block text-xs uppercase tracking-widest text-brand-gold mb-0.5">{pick(lang, item.label)}</strong>
                  {item.content}
                </div>
              </div>
            ))}
          </div>

          {/* Form */}
          <div className="bg-white rounded-lg p-8">
            <h3 className="text-lg font-bold text-brand-black mb-6">{pick(lang, t.formHeading)}</h3>

            {submitted ? (
              <div className="text-center py-12">
                <div className="w-16 h-16 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#16a34a" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                </div>
                <p className="font-bold text-lg text-brand-black">{pick(lang, t.submittedTitle)}</p>
                <p className="text-sm text-gray-500 mt-2 mb-6">
                  {pick(lang, t.submittedBody)}
                </p>
                <a href={`${siteConfig.whatsapp}?text=Hi%2C%20I%20just%20submitted%20a%20form%20and%20want%20to%20discuss%20my%20project`}
                  target="_blank" rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-[#25D366] text-white font-bold text-sm px-6 py-3 rounded hover:bg-[#1da851] transition-colors">
                  <svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                  WhatsApp Us Now →
                </a>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-4">

                {/* Required field legend */}
                <p className="text-xs text-gray-400"><span className="text-red-500 font-bold">*</span> {vm('legend', lang)}</p>

                <div className="grid grid-cols-2 gap-4">
                  {/* Name */}
                  <div id="field-name">
                    <label className="block text-xs font-semibold uppercase tracking-wider text-gray-600 mb-1.5">
                      {pick(lang, t.fieldName)} <span className="text-red-500">*</span>
                    </label>
                    <input type="text" placeholder={pick(lang, t.fieldNamePh)}
                      value={form.name} onChange={set('name')} onBlur={onBlur('name')}
                      className={inputCls('name')} />
                    {fieldErrors.name && (
                      <p className="mt-1 text-xs text-red-500 flex items-center gap-1">
                        <span>⚠</span> {fieldErrors.name}
                      </p>
                    )}
                  </div>

                  {/* Phone */}
                  <div id="field-phone">
                    <label className="block text-xs font-semibold uppercase tracking-wider text-gray-600 mb-1.5">
                      {pick(lang, t.fieldPhone)} <span className="text-red-500">*</span>
                    </label>
                    <input type="tel" placeholder={pick(lang, t.fieldPhonePh)}
                      value={form.phone} onChange={set('phone')} onBlur={onBlur('phone')}
                      className={inputCls('phone')} />
                    {fieldErrors.phone && (
                      <p className="mt-1 text-xs text-red-500 flex items-center gap-1">
                        <span>⚠</span> {fieldErrors.phone}
                      </p>
                    )}
                  </div>
                </div>

                {/* Email */}
                <div id="field-email">
                  <label className="block text-xs font-semibold uppercase tracking-wider text-gray-600 mb-1.5">
                    {pick(lang, t.fieldEmail)} <span className="text-red-500">*</span>
                  </label>
                  <input type="email" placeholder={pick(lang, t.fieldEmailPh)}
                    value={form.email} onChange={set('email')} onBlur={onBlur('email')}
                    className={inputCls('email')} />
                  {fieldErrors.email && (
                    <p className="mt-1 text-xs text-red-500 flex items-center gap-1">
                      <span>⚠</span> {fieldErrors.email}
                    </p>
                  )}
                </div>

                {/* Project type */}
                <div id="field-type">
                  <label className="block text-xs font-semibold uppercase tracking-wider text-gray-600 mb-1.5">
                    {pick(lang, t.fieldType)} <span className="text-red-500">*</span>
                  </label>
                  <select value={form.type} onChange={set('type')} onBlur={onBlur('type')}
                    className={`${inputCls('type')} text-gray-600`}>
                    <option value="" disabled>{pick(lang, t.fieldTypePh)}</option>
                    {projectTypes.map((pt) => <option key={pt.en} value={pt.en}>{pick(lang, pt)}</option>)}
                  </select>
                  {fieldErrors.type && (
                    <p className="mt-1 text-xs text-red-500 flex items-center gap-1">
                      <span>⚠</span> {fieldErrors.type}
                    </p>
                  )}
                </div>

                {/* Message */}
                <div id="field-message">
                  <label className="block text-xs font-semibold uppercase tracking-wider text-gray-600 mb-1.5">
                    {pick(lang, t.fieldBrief)} <span className="text-red-500">*</span>
                  </label>
                  <textarea rows={4}
                    placeholder={pick(lang, t.fieldBriefPh)}
                    value={form.message} onChange={set('message')} onBlur={onBlur('message')}
                    className={`${inputCls('message')} resize-none`} />
                  <div className="flex items-center justify-between mt-1">
                    {fieldErrors.message ? (
                      <p className="text-xs text-red-500 flex items-center gap-1">
                        <span>⚠</span> {fieldErrors.message}
                      </p>
                    ) : <span />}
                    <span className={`text-xs tabular-nums ${form.message.length < 10 ? 'text-gray-400' : 'text-green-600'}`}>
                      {form.message.length} / 10 min
                    </span>
                  </div>
                </div>

                {/* API-level error */}
                {submitError && (
                  <p className="text-red-600 text-sm bg-red-50 border border-red-200 rounded px-3 py-2">
                    {submitError}
                  </p>
                )}

                <button type="submit" disabled={loading}
                  className="w-full bg-brand-black text-white font-semibold py-3.5 rounded text-sm hover:bg-brand-gold hover:text-brand-black transition-colors mt-1 disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2">
                  {loading ? (
                    <>
                      <svg className="animate-spin" xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M21 12a9 9 0 11-18 0 9 9 0 0118 0" strokeOpacity="0.3"/><path d="M21 12a9 9 0 00-9-9"/></svg>
                      Sending…
                    </>
                  ) : pick(lang, t.submit)}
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
