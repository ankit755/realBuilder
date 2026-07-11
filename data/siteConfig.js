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

  subTagline:
    'From homes to offices and industrial projects, Aluminium Fort delivers high-quality workmanship, transparent pricing, and on-time completion.',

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
    { value: '160+', label: 'Projects Completed' },
    { value: '90+',  label: 'Happy Clients' },
    { value: '4+',   label: 'Years Experience' },
    { value: '4.9★', label: 'Client Rating' },
  ],

  // ── Hero trust checkmarks ─────────────────
  trustPoints: ['On-Time Delivery', 'Quality Guaranteed'],

  // ── About credentials checkmarks ─────────
  credentials: [
    'Transparent Pricing — No Hidden Charges',
    'Licensed & Insured',
    'Dedicated Site Supervisor',
    'Daily Site Updates',
    '90-Day Work Warranty',
    'No Subcontractor Surprises',
  ],

  // ── Pricing anchors (directional, not commitments) ──
  pricing: [
    { type: 'Office Fit-out',        from: '₹850',   unit: '/sq ft' },
    { type: 'Residential Interior',  from: '₹1,200', unit: '/sq ft' },
    { type: 'Industrial Build',      from: '₹600',   unit: '/sq ft' },
    { type: 'Renovation',            from: '₹400',   unit: '/sq ft' },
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
