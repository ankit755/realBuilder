// ─────────────────────────────────────────────
//  SITE CONFIG  —  edit this file to update
//  name, contact details, stats, and SEO copy
// ─────────────────────────────────────────────

const siteConfig = {
  name: 'Aluminium Fort',
  tagline: 'Building Spaces That Work For You',

  // ── Location — update before going live ──
  city: 'Jamshedpur',                    // ← your base city
  regionLine: 'Jamshedpur & Jharkhand',  // ← shown in hero
  regionsServed: 'Jharkhand, West Bengal, and Odisha', // ← shown in about

  subTagline: {
    en: 'From homes to offices and industrial projects, Aluminium Fort delivers high-quality workmanship, transparent pricing, and on-time completion.',
    hi: 'घरों से लेकर कार्यालयों और औद्योगिक प्रोजेक्ट्स तक, एल्युमिनियम फोर्ट उच्च-गुणवत्ता वाली कारीगरी, पारदर्शी मूल्य निर्धारण, और समय पर पूर्णता प्रदान करता है।',
  },

  rating: '4.9',

  // ── Contact ──────────────────────────────
  phone: '+91 70613 40348',
  phone2: '+91 76670 28260',
  email: 'aluminiumfort25@gmail.com',
  location: '5th Floor, Kaizen Heights, near Daram Katta, Tata Kandra Rd, Industrial Area, Adityapur, Jamshedpur, Jharkhand 832109',
  address: {
    street: '5th Floor, Kaizen Heights, near Daram Katta, Tata Kandra Rd, Industrial Area, Adityapur',
    locality: 'Jamshedpur',
    region: 'Jharkhand',
    postalCode: '832109',
    country: 'IN',
  },
  whatsapp: 'https://wa.me/917061340348',

  // ── Hero Stats ───────────────────────────
  stats: [
    { value: '160+', label: { en: 'Projects Delivered', hi: 'पूर्ण प्रोजेक्ट्स' } },
    { value: '90+',  label: { en: 'Repeat & Referred Clients', hi: 'दोबारा और रेफर्ड ग्राहक' } },
    { value: '4+',   label: { en: 'Years in Business', hi: 'व्यापार में वर्ष' } },
    { value: '4.9★', label: { en: 'Average Rating', hi: 'औसत रेटिंग' } },
  ],

  // ── Hero trust checkmarks ─────────────────
  trustPoints: [
    { en: 'On-Time Delivery', hi: 'समय पर डिलीवरी' },
    { en: 'Quality Guaranteed', hi: 'गुणवत्ता की गारंटी' },
  ],

  // ── About credentials checkmarks ─────────
  credentials: [
    { en: 'Transparent Pricing — No Hidden Charges', hi: 'पारदर्शी मूल्य — कोई छिपा शुल्क नहीं' },
    { en: 'Licensed & Insured', hi: 'लाइसेंस प्राप्त एवं बीमित' },
    { en: 'Dedicated Site Supervisor', hi: 'समर्पित साइट सुपरवाइज़र' },
    { en: 'Daily Site Updates', hi: 'दैनिक साइट अपडेट' },
    { en: '90-Day Work Warranty', hi: '90-दिन की कार्य वारंटी' },
    { en: 'No Subcontractor Surprises', hi: 'कोई सबकॉन्ट्रैक्टर आश्चर्य नहीं' },
  ],

  // ── Pricing anchors (directional, not commitments) ──
  pricing: [
    { type: { en: 'Office Fit-out', hi: 'ऑफिस फिट-आउट' },        from: '₹850',   unit: '/sq ft' },
    { type: { en: 'Residential Interior', hi: 'आवासीय इंटीरियर' },  from: '₹1,200', unit: '/sq ft' },
    { type: { en: 'Industrial Build', hi: 'औद्योगिक निर्माण' },    from: '₹600',   unit: '/sq ft' },
    { type: { en: 'Renovation', hi: 'नवीनीकरण' },            from: '₹400',   unit: '/sq ft' },
  ],

  // ── SEO ──────────────────────────────────
  seo: {
    siteUrl: 'https://aluminiumfort.in', // ← update when domain is live
    // Location in title = local SEO signal for Google
    title: 'Aluminium Fort | Office, Industrial & Home Builder in Jamshedpur, Jharkhand',
    description:
      'Office fit-outs, home interiors & factory builds in Jamshedpur. 3+ years, 200+ projects, free site consultation. Call Aluminium Fort today.',
    keywords:
      'builder Jamshedpur, construction contractor Jharkhand, office fit-out Jamshedpur, renovation Jharkhand, factory builder Jamshedpur, industrial construction Jharkhand, Aluminium Fort',
    ogImage:
      'https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=1200&q=80',
  },
}

export default siteConfig
