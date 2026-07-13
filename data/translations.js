// ─────────────────────────────────────────────────────────────
//  TRANSLATIONS — static section copy, keyed by section then field.
//  Per-item data (services, projects, testimonials, faq, materials,
//  liveFeed, process steps) carries its own { en, hi } fields in its
//  own data file instead of living here.
// ─────────────────────────────────────────────────────────────

const translations = {
  nav: {
    about:    { en: 'About',    hi: 'हमारे बारे में' },
    services: { en: 'Services', hi: 'सेवाएं' },
    projects: { en: 'Projects', hi: 'प्रोजेक्ट्स' },
    process:  { en: 'Process',  hi: 'प्रक्रिया' },
    faq:      { en: 'FAQ',      hi: 'सामान्य प्रश्न' },
    contact:  { en: 'Contact',  hi: 'संपर्क करें' },
    getQuote: { en: 'Get a Quote', hi: 'कोटेशन पाएं' },
    tagline:  { en: 'Builder & Contractor', hi: 'बिल्डर एवं ठेकेदार' },
  },

  hero: {
    label:        { en: 'Builder & Construction Specialist', hi: 'बिल्डर एवं निर्माण विशेषज्ञ' },
    headline1:    { en: 'Build Better.', hi: 'बेहतर बनाएं।' },
    headline2:    { en: 'Spend Smarter.', hi: 'समझदारी से खर्च करें।' },
    subhead:      { en: 'Premium Construction at Honest Prices.', hi: 'ईमानदार कीमतों पर प्रीमियम निर्माण।' },
    ctaCall:      { en: '📞 Book Free Site Visit', hi: '📞 मुफ्त साइट विज़िट बुक करें' },
    ctaWhatsapp:  { en: '💬 Get Instant WhatsApp Quote', hi: '💬 तुरंत व्हाट्सएप कोटेशन पाएं' },
    ctaWatch:     { en: '▶️ Watch Our Projects', hi: '▶️ हमारे प्रोजेक्ट्स देखें' },
    trustedBy:    { en: 'Trusted by Homeowners & Businesses', hi: 'घर मालिकों और व्यवसायों का भरोसा' },
    clientRating: { en: 'Client Satisfaction', hi: 'ग्राहक संतुष्टि' },
  },

  about: {
    label:    { en: 'About Us', hi: 'हमारे बारे में' },
    heading:  { en: "You'll Always Deal With Us — Not a Subcontractor", hi: 'आप हमेशा हमसे ही बात करेंगे — किसी सबकॉन्ट्रैक्टर से नहीं' },
    intro:    { en: "We're {name}. On every project we quote, we're the ones on site. No middlemen, no surprise crews, no handing you off to someone you've never met.",
                hi: 'हम {name} हैं। जिस भी प्रोजेक्ट का हम कोटेशन देते हैं, उसमें हम खुद साइट पर मौजूद रहते हैं। कोई बिचौलिया नहीं, कोई अनजान टीम नहीं, आपको किसी अनजान व्यक्ति के हवाले नहीं किया जाता।' },
    body:     { en: "Based in {city}, we've delivered projects across {regions} — from single-room renovations to 40,000 sq ft factory builds — with the same commitment every time: quality craftsmanship, honest timelines, and zero surprises on your bill.",
                hi: '{city} में स्थित, हमने {regions} में प्रोजेक्ट्स पूरे किए हैं — एक कमरे के नवीनीकरण से लेकर 40,000 वर्ग फुट के फैक्ट्री निर्माण तक — हर बार एक जैसी प्रतिबद्धता के साथ: गुणवत्तापूर्ण कारीगरी, ईमानदार समय-सीमा, और बिल में कोई छिपा हुआ खर्च नहीं।' },
    cta:      { en: 'Work With Us', hi: 'हमारे साथ काम करें' },
    statLabel:{ en: 'Projects Completed', hi: 'पूर्ण प्रोजेक्ट्स' },
  },

  services: {
    label:       { en: 'What We Do', hi: 'हम क्या करते हैं' },
    heading:     { en: 'Full-Spectrum Construction & Renovation Services', hi: 'पूर्ण निर्माण एवं नवीनीकरण सेवाएं' },
    description: { en: 'From a single-room renovation to a 40,000 sq ft factory build — same contractor, same standards, no subcontracting surprises.',
                    hi: 'एक कमरे के नवीनीकरण से लेकर 40,000 वर्ग फुट के फैक्ट्री निर्माण तक — एक ही ठेकेदार, एक जैसे मानक, कोई सबकॉन्ट्रैक्टिंग की परेशानी नहीं।' },
  },

  pricing: {
    label:       { en: 'Transparent Pricing', hi: 'पारदर्शी मूल्य निर्धारण' },
    heading:     { en: 'Typical Investment Ranges', hi: 'सामान्य निवेश सीमा' },
    description: { en: 'Directional figures to help you plan. Exact quotes after a free site assessment.',
                    hi: 'योजना बनाने में मदद के लिए अनुमानित आंकड़े। मुफ्त साइट मूल्यांकन के बाद सटीक कोटेशन मिलेगा।' },
    cta:         { en: 'Get Exact Quote →', hi: 'सटीक कोटेशन पाएं →' },
  },

  materials: {
    label:       { en: 'Material Standards', hi: 'सामग्री मानक' },
    heading:     { en: 'We Only Build With Brands We Trust', hi: 'हम केवल भरोसेमंद ब्रांड्स के साथ निर्माण करते हैं' },
    description: { en: 'No unnamed, unverified materials. Every project is built with genuine, branded products — confirmed with you before procurement.',
                    hi: 'कोई अनजान, असत्यापित सामग्री नहीं। हर प्रोजेक्ट असली, ब्रांडेड उत्पादों से बनाया जाता है — खरीद से पहले आपसे पुष्टि की जाती है।' },
  },

  liveProjects: {
    label:       { en: 'Live Projects', hi: 'चालू प्रोजेक्ट्स' },
    heading:     { en: "See What's Being Built Right Now", hi: 'देखें अभी क्या बन रहा है' },
    description: { en: 'Real photos and videos straight from active sites — no staged shoots.',
                    hi: 'सक्रिय साइटों से सीधे असली फोटो और वीडियो — कोई नकली शूट नहीं।' },
  },

  projects: {
    label:       { en: 'Portfolio', hi: 'पोर्टफोलियो' },
    heading:     { en: 'Work That Speaks For Itself', hi: 'काम जो खुद बोलता है' },
    description: { en: 'A selection of recent projects — each with real locations and scope.',
                    hi: 'हाल के प्रोजेक्ट्स का चयन — हर एक असली स्थान और दायरे के साथ।' },
  },

  process: {
    label:       { en: 'How It Works', hi: 'यह कैसे काम करता है' },
    heading:     { en: 'Simple, Transparent From Start to Finish', hi: 'शुरू से अंत तक सरल और पारदर्शी' },
    description: { en: 'No guesswork. No surprises. Just a clear path to your finished space — and support after.',
                    hi: 'कोई अंदाज़ा नहीं। कोई आश्चर्य नहीं। आपके तैयार स्थान तक एक स्पष्ट रास्ता — और उसके बाद सहयोग भी।' },
    includedFree:{ en: 'Included Free', hi: 'मुफ्त शामिल' },
  },

  testimonials: {
    label:   { en: 'Client Stories', hi: 'ग्राहकों की कहानियां' },
    heading: { en: 'What Clients Say', hi: 'ग्राहक क्या कहते हैं' },
  },

  faq: {
    label:   { en: 'Questions', hi: 'प्रश्न' },
    heading: { en: 'Frequently Asked Questions', hi: 'अक्सर पूछे जाने वाले प्रश्न' },
  },

  finalCta: {
    heading:     { en: "Let's Build Something That Lasts.", hi: 'आइए कुछ ऐसा बनाएं जो टिकाऊ हो।' },
    description: { en: "Don't risk your investment with inexperienced contractors. Choose {name} for premium quality, fair pricing, and complete peace of mind.",
                    hi: 'अनुभवहीन ठेकेदारों के साथ अपने निवेश को जोखिम में न डालें। प्रीमियम गुणवत्ता, उचित मूल्य, और पूर्ण मानसिक शांति के लिए {name} चुनें।' },
    ctaCall:     { en: '📞 Book Your Free Site Visit Today', hi: '📞 आज ही मुफ्त साइट विज़िट बुक करें' },
    ctaWhatsapp: { en: '💬 Get WhatsApp Quote', hi: '💬 व्हाट्सएप कोटेशन पाएं' },
  },

  contact: {
    label:          { en: 'Get in Touch', hi: 'संपर्क करें' },
    heading:        { en: "Get Your Free Site Assessment — We'll Call You Within 24 Hours",
                       hi: 'अपना मुफ्त साइट मूल्यांकन पाएं — हम 24 घंटे के भीतर आपको कॉल करेंगे' },
    description:    { en: "Tell us about your project below. We'll assess it and give you a realistic ballpark on the call — no obligation.",
                       hi: 'नीचे अपने प्रोजेक्ट के बारे में बताएं। हम इसका आकलन करेंगे और कॉल पर एक वास्तविक अनुमान देंगे — कोई बाध्यता नहीं।' },
    infoHeading:    { en: "Let's Build Something Great Together", hi: 'आइए मिलकर कुछ बेहतरीन बनाएं' },
    phoneLabel:     { en: 'Phone / WhatsApp', hi: 'फ़ोन / व्हाट्सएप' },
    emailLabel:     { en: 'Email', hi: 'ईमेल' },
    locationLabel:  { en: 'Location', hi: 'स्थान' },
    responseLabel:  { en: 'Response Time', hi: 'प्रतिक्रिया समय' },
    responseValue:  { en: 'We call back within 24 hours', hi: 'हम 24 घंटे के भीतर वापस कॉल करते हैं' },
    formHeading:    { en: 'Request a Free Consultation', hi: 'मुफ्त परामर्श का अनुरोध करें' },
    fieldName:      { en: 'Name', hi: 'नाम' },
    fieldNamePh:    { en: 'Your name', hi: 'आपका नाम' },
    fieldPhone:     { en: 'Phone', hi: 'फ़ोन' },
    fieldPhonePh:   { en: '+91 your number', hi: '+91 आपका नंबर' },
    fieldEmail:     { en: 'Email', hi: 'ईमेल' },
    fieldEmailPh:   { en: 'you@example.com', hi: 'you@example.com' },
    fieldType:      { en: 'Project Type', hi: 'प्रोजेक्ट प्रकार' },
    fieldTypePh:    { en: 'Select a service', hi: 'एक सेवा चुनें' },
    fieldBrief:     { en: 'Project Brief', hi: 'प्रोजेक्ट विवरण' },
    fieldBriefPh:   { en: 'Location, approximate size, timeline, and any specific requirements...',
                       hi: 'स्थान, अनुमानित आकार, समय-सीमा, और कोई विशेष आवश्यकताएं...' },
    submit:         { en: 'Request My Free Consultation →', hi: 'मेरा मुफ्त परामर्श अनुरोध करें →' },
    submitNote:     { en: "No obligation. We'll assess your project and give a ballpark figure on the call.",
                       hi: 'कोई बाध्यता नहीं। हम आपके प्रोजेक्ट का आकलन करेंगे और कॉल पर एक अनुमानित आंकड़ा देंगे।' },
    submittedTitle: { en: 'Request received!', hi: 'अनुरोध प्राप्त हुआ!' },
    submittedBody:  { en: "We'll call you within 24 hours to discuss your project.",
                       hi: 'हम आपके प्रोजेक्ट पर चर्चा करने के लिए 24 घंटे के भीतर आपको कॉल करेंगे।' },
  },

  footer: {
    tagline: { en: 'Builder & Construction Specialist', hi: 'बिल्डर एवं निर्माण विशेषज्ञ' },
  },
}

export default translations
