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
    subhead:      { en: "Jamshedpur's Most Transparent Builder — Fixed Quotes, Zero Surprises.", hi: 'जमशेदपुर का सबसे पारदर्शी बिल्डर — फिक्स्ड कोटेशन, शून्य आश्चर्य।' },
    ctaCall:      { en: 'Book My Free Site Visit →', hi: 'मुफ्त साइट विज़िट बुक करें →' },
    ctaWhatsapp:  { en: 'WhatsApp Quote', hi: 'व्हाट्सएप कोटेशन' },
    ctaWatch:     { en: 'Watch Our Projects', hi: 'हमारे प्रोजेक्ट्स देखें' },
    trustedBy:    { en: '160+ projects ·', hi: '160+ प्रोजेक्ट्स ·' },
    googleReviews:{ en: 'Read our Google Reviews →', hi: 'हमारी Google समीक्षाएं पढ़ें →' },
    clientRating: { en: 'Client Satisfaction', hi: 'ग्राहक संतुष्टि' },
  },

  about: {
    label:    { en: 'About Us', hi: 'हमारे बारे में' },
    heading:  { en: "You'll Always Deal With Us — Not a Subcontractor", hi: 'आप हमेशा हमसे ही बात करेंगे — किसी सबकॉन्ट्रैक्टर से नहीं' },
    intro:    { en: "Every project you see on this page was built by us — not handed off to a crew you've never met. Ankit and our core team are physically on your site, every day, from groundbreaking to final walkthrough. No subcontractors. No surprises. No excuses.",
                hi: 'इस पेज पर जो भी प्रोजेक्ट आप देखते हैं, वह हमने खुद बनाया है — किसी अनजान टीम को नहीं सौंपा। अंकित और हमारी मुख्य टीम शुरू से अंत तक हर दिन आपकी साइट पर मौजूद रहती है। कोई सबकॉन्ट्रैक्टर नहीं। कोई आश्चर्य नहीं। कोई बहाना नहीं।' },
    body:     { en: "We've delivered across {regions} — from single-room renovations to 40,000 sq ft factory builds. Based in {city}, same commitment every time: quality craftsmanship, honest timelines, and zero surprises on your bill.",
                hi: 'हमने {regions} में प्रोजेक्ट्स पूरे किए हैं — एक कमरे के नवीनीकरण से लेकर 40,000 वर्ग फुट के फैक्ट्री निर्माण तक। {city} में स्थित, हर बार एक जैसी प्रतिबद्धता: गुणवत्तापूर्ण कारीगरी, ईमानदार समय-सीमा, और बिल में कोई छिपा हुआ खर्च नहीं।' },
    cta:      { en: 'Work With Us', hi: 'हमारे साथ काम करें' },
    statLabel:{ en: 'Owner-Supervised Projects', hi: 'मालिक द्वारा निगरानी किए गए प्रोजेक्ट्स' },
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
    cta:         { en: 'WhatsApp for a Quote →', hi: 'व्हाट्सएप पर कोटेशन →' },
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
    ctaCall:     { en: 'Book Your Free Site Visit Today', hi: 'आज ही मुफ्त साइट विज़िट बुक करें' },
    ctaWhatsapp: { en: 'Get WhatsApp Quote', hi: 'व्हाट्सएप कोटेशन पाएं' },
  },

  contact: {
    label:          { en: 'Get in Touch', hi: 'संपर्क करें' },
    heading:        { en: "Get Your Free Site Assessment — We'll Call You Within 2 Hours",
                       hi: 'अपना मुफ्त साइट मूल्यांकन पाएं — हम 2 घंटे के भीतर आपको कॉल करेंगे' },
    description:    { en: "Tell us about your project below. We'll assess it and give you a realistic ballpark on the call — no obligation.",
                       hi: 'नीचे अपने प्रोजेक्ट के बारे में बताएं। हम इसका आकलन करेंगे और कॉल पर एक वास्तविक अनुमान देंगे — कोई बाध्यता नहीं।' },
    infoHeading:    { en: "Let's Build Something Great Together", hi: 'आइए मिलकर कुछ बेहतरीन बनाएं' },
    phoneLabel:     { en: 'Phone / WhatsApp', hi: 'फ़ोन / व्हाट्सएप' },
    emailLabel:     { en: 'Email', hi: 'ईमेल' },
    locationLabel:  { en: 'Location', hi: 'स्थान' },
    responseLabel:  { en: 'Response Time', hi: 'प्रतिक्रिया समय' },
    responseValue:  { en: 'We respond within 2 business hours — usually faster', hi: 'हम 2 कार्य घंटों के भीतर जवाब देते हैं — आमतौर पर जल्दी' },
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
    submitNote:     { en: "We respond to every inquiry within 2 business hours — usually faster. Prefer WhatsApp? Message us directly at +91 70613 40348.",
                       hi: 'हम हर पूछताछ का जवाब 2 कार्य घंटों के भीतर देते हैं — आमतौर पर जल्दी। व्हाट्सएप पसंद है? सीधे +91 70613 40348 पर मैसेज करें।' },
    submittedTitle: { en: 'Got it!', hi: 'मिल गया!' },
    submittedBody:  { en: "Ankit will call you within 2 hours. In a hurry? WhatsApp us now →",
                       hi: 'अंकित 2 घंटे के भीतर आपको कॉल करेंगे। जल्दी है? अभी व्हाट्सएप करें →' },
  },

  footer: {
    tagline: { en: 'Builder & Construction Specialist', hi: 'बिल्डर एवं निर्माण विशेषज्ञ' },
  },
}

export default translations
