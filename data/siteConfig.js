// ─────────────────────────────────────────────
//  SITE CONFIG  —  edit this file to update
//  name, contact details, stats, and SEO copy
// ─────────────────────────────────────────────

const siteConfig = {
  name: 'Ankit Pandey',
  tagline: 'Building Spaces That Work For You',

  // ── Location — update before going live ──
  city: 'Pune',                    // ← your base city
  regionLine: 'Pune, Mumbai & Maharashtra',  // ← shown in hero
  regionsServed: 'Maharashtra, Gujarat, and Delhi NCR', // ← shown in about

  subTagline:
    'Based in Pune · Serving Pune, Mumbai & Maharashtra. One contractor for offices, homes, and industrial builds — end-to-end.',

  // ── Contact ──────────────────────────────
  // ⚠️  Replace with real number before launch
  phone: '+91 00000 00000',
  // ⚠️  Replace with professional email e.g. contact@ankitpandey.in
  email: 'contact@ankitpandey.in',
  location: 'Based in Pune, Maharashtra',
  whatsapp: 'https://wa.me/91XXXXXXXXXX', // ← update with real number

  // ── Hero Stats ───────────────────────────
  // Fix: '50+ Happy Clients' contradicted '200+ Projects' — changed to 'Repeat Clients'
  stats: [
    { value: '12+',  label: 'Years Experience' },
    { value: '200+', label: 'Projects Completed' },
    { value: '50+',  label: 'Repeat Clients' },
    { value: '8',    label: 'States Served' },
  ],

  // ── About credentials checkmarks ─────────
  credentials: [
    'Licensed & Insured',
    'On-time Delivery',
    'Transparent Pricing',
    'End-to-end Service',
    '90-Day Defect Warranty',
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
    siteUrl: 'https://ankitpandey.in', // ← update when domain is live
    // Location in title = local SEO signal for Google
    title: 'Ankit Pandey | Office, Industrial & Home Builder in Pune, Maharashtra',
    description:
      'Office fit-outs, home interiors & factory builds in Pune. 12+ years, 200+ projects, free site consultation. Call Ankit Pandey today.',
    keywords:
      'builder Pune, construction contractor Pune, office fit-out Pune, renovation Maharashtra, factory builder India, industrial construction Pune, Ankit Pandey',
    ogImage:
      'https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=1200&q=80',
  },
}

export default siteConfig
