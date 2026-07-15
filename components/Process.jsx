import translations from '../data/translations'
import { useLanguage, pick } from '../context/LanguageContext'

const steps = [
  {
    num: '01',
    title: { en: 'We Visit Your Site (Free)', hi: 'हम आपकी साइट पर आते हैं (मुफ्त)' },
    desc: { en: 'We come to you, measure up, and understand exactly what you want. No cost, no commitment.',
            hi: 'हम आपके पास आते हैं, माप लेते हैं, और समझते हैं कि आप वास्तव में क्या चाहते हैं। कोई शुल्क नहीं, कोई बाध्यता नहीं।' },
  },
  {
    num: '02',
    title: { en: 'You Get a Fixed Quote', hi: 'आपको फिक्स्ड कोटेशन मिलता है' },
    desc: { en: 'A detailed written quote with every cost line itemised. No surprises later — what we quote is what you pay.',
            hi: 'हर खर्च की लाइन के साथ विस्तृत लिखित कोटेशन। बाद में कोई आश्चर्य नहीं — जो हम कोटेशन देते हैं, वही आप चुकाते हैं।' },
  },
  {
    num: '03',
    title: { en: 'We Choose Materials Together', hi: 'हम साथ मिलकर सामग्री चुनते हैं' },
    desc: { en: 'You approve every brand and finish before we buy anything. No substitutions without your say-so.',
            hi: 'हम कुछ भी खरीदने से पहले आप हर ब्रांड और फिनिश को मंज़ूरी देते हैं। आपकी अनुमति के बिना कोई बदलाव नहीं।' },
  },
  {
    num: '04',
    title: { en: 'Daily WhatsApp Updates', hi: 'रोज़ाना व्हाट्सएप अपडेट' },
    desc: { en: "Photos and progress notes every evening. You always know exactly what happened on site today.",
            hi: 'हर शाम फोटो और प्रगति नोट्स। आप हमेशा जानते हैं कि आज साइट पर क्या हुआ।' },
  },
  {
    num: '05',
    title: { en: 'Walkthrough & Sign-Off', hi: 'वॉकथ्रू और साइन-ऑफ' },
    desc: { en: "We walk every room with you before we call it done. Nothing is signed off until you're satisfied.",
            hi: 'काम पूरा कहने से पहले हम आपके साथ हर कमरे में चलते हैं। जब तक आप संतुष्ट नहीं होते, साइन-ऑफ नहीं होता।' },
  },
  {
    num: '06',
    title: { en: '90-Day Support', hi: '90-दिन का सहयोग' },
    desc: { en: "Any snag, any issue — call us and we're back on site within 48 hours. No arguments, no extra invoice.",
            hi: 'कोई भी समस्या — हमें कॉल करें और हम 48 घंटे के भीतर साइट पर वापस। कोई बहस नहीं, कोई अतिरिक्त बिल नहीं।' },
    highlight: true,
  },
]

export default function Process() {
  const { lang } = useLanguage()
  const t = translations.process

  return (
    <section id="process" className="py-12 md:py-24 bg-white">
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
