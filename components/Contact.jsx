// Fix #10: CTA copy updated — "what happens next" is now explicit
// Fix #19: Phone shown as placeholder with WhatsApp option noted
import { useState } from 'react'
import siteConfig from '../data/siteConfig'

const projectTypes = [
  'Office Fit-out',
  'Residential Interior',
  'Factory / Industrial Build',
  'Repair & Renovation',
  'Ground-up Construction',
  'Other',
]

const emptyForm = { name: '', phone: '', email: '', type: '', message: '' }

export default function Contact() {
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
          <p className="section-label">Get in Touch</p>
          <h2 className="text-4xl font-extrabold text-white leading-tight mb-4">
            Get Your Free Site Assessment<br />— We'll Call You Within 24 Hours
          </h2>
          <p className="text-white/50 max-w-xl">
            Tell us about your project below. We'll assess it and give you a realistic ballpark on the call — no obligation.
          </p>
        </div>

        <div className="grid md:grid-cols-[1fr_1.5fr] gap-16">

          {/* Contact info */}
          <div>
            <h3 className="text-xl font-bold text-white mb-8">
              Let's Build Something<br />Great Together
            </h3>

            {[
              { icon: PhoneIcon, label: 'Phone / WhatsApp', value: `${siteConfig.phone} · ${siteConfig.phone2}` },
              { icon: MailIcon,  label: 'Email',            value: siteConfig.email },
              { icon: PinIcon,   label: 'Location',         value: siteConfig.location },
              { icon: ClockIcon, label: 'Response Time',    value: 'We call back within 24 hours' },
            ].map((item, i) => (
              <div key={i} className="flex items-start gap-4 mb-6">
                <div className="w-11 h-11 bg-white/5 border border-brand-gold/30 rounded-lg flex items-center justify-center flex-shrink-0 text-brand-gold">
                  <item.icon />
                </div>
                <div>
                  <strong className="block text-xs uppercase tracking-widest text-brand-gold mb-0.5">{item.label}</strong>
                  <span className="text-sm text-white/70">{item.value}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Form */}
          <div className="bg-white rounded-lg p-8">
            <h3 className="text-lg font-bold text-brand-black mb-6">Request a Free Consultation</h3>

            {submitted ? (
              <div className="text-center py-12">
                <div className="text-5xl mb-4">✅</div>
                <p className="font-semibold text-brand-black">Request received!</p>
                <p className="text-sm text-gray-500 mt-1">
                  We'll call you within 24 hours to discuss your project.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-gray-600 mb-1.5">Name</label>
                    <input type="text" required placeholder="Your name"
                      value={form.name} onChange={set('name')}
                      className="w-full px-3.5 py-2.5 border border-gray-200 rounded text-sm bg-gray-50 focus:outline-none focus:border-brand-gold transition-colors" />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-gray-600 mb-1.5">Phone</label>
                    <input type="tel" required placeholder="+91 your number"
                      value={form.phone} onChange={set('phone')}
                      className="w-full px-3.5 py-2.5 border border-gray-200 rounded text-sm bg-gray-50 focus:outline-none focus:border-brand-gold transition-colors" />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-gray-600 mb-1.5">Email</label>
                  <input type="email" required placeholder="you@example.com"
                    value={form.email} onChange={set('email')}
                    className="w-full px-3.5 py-2.5 border border-gray-200 rounded text-sm bg-gray-50 focus:outline-none focus:border-brand-gold transition-colors" />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-gray-600 mb-1.5">Project Type</label>
                  <select required value={form.type} onChange={set('type')}
                    className="w-full px-3.5 py-2.5 border border-gray-200 rounded text-sm bg-gray-50 text-gray-600 focus:outline-none focus:border-brand-gold transition-colors">
                    <option value="" disabled>Select a service</option>
                    {projectTypes.map((t) => <option key={t}>{t}</option>)}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-gray-600 mb-1.5">Project Brief</label>
                  <textarea required rows={4}
                    placeholder="Location, approximate size, timeline, and any specific requirements..."
                    value={form.message} onChange={set('message')}
                    className="w-full px-3.5 py-2.5 border border-gray-200 rounded text-sm bg-gray-50 focus:outline-none focus:border-brand-gold transition-colors resize-none" />
                </div>

                {/* Fix #10: Clear CTA with next-step micro-copy */}
                <button type="submit"
                  className="w-full bg-brand-black text-white font-semibold py-3.5 rounded text-sm hover:bg-brand-gold hover:text-brand-black transition-colors mt-1">
                  Request My Free Consultation →
                </button>
                <p className="text-xs text-gray-400 text-center mt-1">
                  No obligation. We'll assess your project and give a ballpark figure on the call.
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
