// ─────────────────────────────────────────────
//  SERVICES  —  add, remove, or edit services
// ─────────────────────────────────────────────

const services = [
  {
    id: 1,
    icon: '🏢',
    title: { en: 'Office Fit-outs', hi: 'ऑफिस फिट-आउट' },
    description: {
      en: 'Custom office interiors built for productivity — layout planning, partitioning, flooring, lighting, and furniture installation.',
      hi: 'उत्पादकता के लिए बनाए गए कस्टम ऑफिस इंटीरियर — लेआउट प्लानिंग, पार्टिशनिंग, फ्लोरिंग, लाइटिंग, और फर्नीचर इंस्टॉलेशन।',
    },
  },
  {
    id: 2,
    icon: '🏠',
    title: { en: 'Residential Interiors', hi: 'आवासीय इंटीरियर' },
    description: {
      en: 'Transform your home with thoughtful design and quality materials. Living rooms, kitchens, bedrooms — every room, done right.',
      hi: 'सोच-समझकर किए गए डिज़ाइन और गुणवत्तापूर्ण सामग्री से अपने घर को नया रूप दें। लिविंग रूम, किचन, बेडरूम — हर कमरा सही तरीके से।',
    },
  },
  {
    id: 3,
    icon: '🏭',
    title: { en: 'Factory & Industrial', hi: 'फैक्ट्री एवं औद्योगिक' },
    description: {
      en: 'Functional, compliant, and durable industrial construction — warehouses, manufacturing units, and large-scale factory builds.',
      hi: 'कार्यात्मक, अनुपालनशील, और टिकाऊ औद्योगिक निर्माण — गोदाम, विनिर्माण इकाइयां, और बड़े पैमाने की फैक्ट्री निर्माण।',
    },
  },
  {
    id: 4,
    icon: '🔨',
    title: { en: 'Repair & Renovation', hi: 'मरम्मत एवं नवीनीकरण' },
    description: {
      en: 'Breathe new life into existing structures. Structural repairs, complete gut-renovations, or targeted upgrades — handled professionally.',
      hi: 'मौजूदा संरचनाओं में नई जान डालें। संरचनात्मक मरम्मत, पूर्ण नवीनीकरण, या लक्षित अपग्रेड — पेशेवर तरीके से संभाला जाता है।',
    },
  },
  {
    id: 5,
    icon: '🏗️',
    title: { en: 'Ground-up Construction', hi: 'शुरू से निर्माण' },
    description: {
      en: 'Building from scratch? We manage the entire process — foundation to finish — so you can focus on what matters.',
      hi: 'शुरू से निर्माण करवा रहे हैं? हम पूरी प्रक्रिया संभालते हैं — नींव से लेकर पूर्णता तक — ताकि आप बाकी चीज़ों पर ध्यान दे सकें।',
    },
  },
  {
    id: 6,
    icon: '🎨',
    title: { en: 'Interior Design Execution', hi: 'इंटीरियर डिज़ाइन क्रियान्वयन' },
    description: {
      en: "Already have a design? We'll execute it with precision, working alongside your architect or designer to bring the vision to life.",
      hi: 'पहले से डिज़ाइन तैयार है? हम इसे सटीकता से क्रियान्वित करेंगे, आपके आर्किटेक्ट या डिज़ाइनर के साथ मिलकर विज़न को साकार करेंगे।',
    },
  },
]

export default services
