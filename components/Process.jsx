import translations from '../data/translations'
import { useLanguage, pick } from '../context/LanguageContext'

const steps = [
  {
    num: '01',
    title: { en: 'Free Site Visit', hi: 'मुफ्त साइट विज़िट' },
    desc: { en: 'We visit your site, walk through your requirements and budget. No cost, no obligation.',
            hi: 'हम आपकी साइट पर आते हैं, आपकी आवश्यकताओं और बजट पर चर्चा करते हैं। कोई शुल्क नहीं, कोई बाध्यता नहीं।' },
  },
  {
    num: '02',
    title: { en: 'BOQ & Detailed Quotation', hi: 'बीओक्यू एवं विस्तृत कोटेशन' },
    desc: { en: 'A full itemised Bill of Quantities — materials, labour, timeline — before anything begins. No hidden costs.',
            hi: 'काम शुरू होने से पहले पूर्ण विस्तृत बिल ऑफ क्वांटिटी — सामग्री, श्रम, समय-सीमा। कोई छिपा हुआ खर्च नहीं।' },
  },
  {
    num: '03',
    title: { en: 'Material Selection', hi: 'सामग्री चयन' },
    desc: { en: 'You approve every material against our standards before we procure — no surprise substitutions.',
            hi: 'खरीद से पहले आप हमारे मानकों के अनुसार हर सामग्री को मंज़ूरी देते हैं — कोई अनचाहा बदलाव नहीं।' },
  },
  {
    num: '04',
    title: { en: 'Execution & Daily Updates', hi: 'क्रियान्वयन एवं दैनिक अपडेट' },
    desc: { en: "Work begins on schedule. You get daily progress photos, not just milestone updates. We're on site every day, not a sub.",
            hi: 'काम समय पर शुरू होता है। आपको केवल मील के पत्थर पर ही नहीं, बल्कि रोज़ाना प्रगति की तस्वीरें मिलती हैं। हम हर दिन खुद साइट पर मौजूद रहते हैं, कोई सबकॉन्ट्रैक्टर नहीं।' },
  },
  {
    num: '05',
    title: { en: 'Final Inspection & Handover', hi: 'अंतिम निरीक्षण एवं हैंडओवर' },
    desc: { en: 'Final walkthrough together, snag list cleared, keys handed over. You move in with full peace of mind.',
            hi: 'साथ में अंतिम निरीक्षण, सभी कमियां दूर, चाबियां सौंपी जाती हैं। आप पूरी मानसिक शांति के साथ प्रवेश करते हैं।' },
  },
  {
    num: '06',
    title: { en: 'Post-Handover Support', hi: 'हैंडओवर के बाद सहयोग' },
    desc: { en: "Every project includes a 90-day defect liability period. If anything isn't right, we fix it — no arguments, no extra invoice.",
            hi: 'हर प्रोजेक्ट में 90-दिन की दोष दायित्व अवधि शामिल है। कुछ भी सही न हो तो हम उसे ठीक करते हैं — कोई बहस नहीं, कोई अतिरिक्त बिल नहीं।' },
    highlight: true,
  },
]

export default function Process() {
  const { lang } = useLanguage()
  const t = translations.process

  return (
    <section id="process" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">

        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-14">
          <div>
            <span className="section-label">{pick(lang, t.label)}</span>
            <h2 className="section-heading">
              {pick(lang, t.heading)}
            </h2>
          </div>
          <p className="text-brand-muted max-w-xs text-sm leading-relaxed pb-1 md:text-right">
            {pick(lang, t.description)}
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
                {pick(lang, step.title)}
              </h3>
              <p className={`text-xs leading-relaxed ${step.highlight ? 'text-white/60' : 'text-brand-muted'}`}>
                {pick(lang, step.desc)}
              </p>
              {step.highlight && (
                <span className="inline-block mt-4 text-2xs font-bold text-brand-gold uppercase tracking-widest border border-brand-gold/30 rounded px-2 py-1">
                  {pick(lang, t.includedFree)}
                </span>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
