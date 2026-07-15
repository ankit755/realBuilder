import { useState } from 'react'
import faq from '../data/faq'
import translations from '../data/translations'
import { useLanguage, pick } from '../context/LanguageContext'

export default function FAQ() {
  const { lang } = useLanguage()
  const t = translations.faq
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <section id="faq" className="py-12 md:py-24 bg-brand-offwhite">
      <div className="max-w-4xl mx-auto px-6 lg:px-8">

        <div className="mb-12 text-center">
          <span className="section-label">{pick(lang, t.label)}</span>
          <h2 className="section-heading">{pick(lang, t.heading)}</h2>
        </div>

        <div className="space-y-3">
          {faq.map((item, i) => {
            const isOpen = openIndex === i
            return (
              <div key={i} className="bg-white rounded-lg border border-gray-100 overflow-hidden">
                <button
                  onClick={() => setOpenIndex(isOpen ? -1 : i)}
                  className="w-full flex items-center justify-between gap-4 text-left px-6 py-5"
                >
                  <span className="text-sm font-bold text-brand-black">{pick(lang, item.question)}</span>
                  <svg
                    xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24"
                    fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
                    className={`flex-shrink-0 text-brand-gold transition-transform duration-300 ${isOpen ? 'rotate-45' : ''}`}
                  >
                    <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
                  </svg>
                </button>
                <div className={`grid transition-all duration-300 ${isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
                  <div className="overflow-hidden">
                    <p className="px-6 pb-5 text-sm text-brand-muted leading-relaxed">{pick(lang, item.answer)}</p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
