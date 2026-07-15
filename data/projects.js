// ─────────────────────────────────────────────────────────────────────
//  PROJECTS  —  Replace image URLs with real project photos.
//  Each project now includes location, size, and duration for credibility.
//  Set featured: true on ONE project — it displays larger in the grid.
//  Categories: 'Commercial' | 'Residential' | 'Industrial' | 'Renovation'
//  ⚠️ Locations (Mumbai/Pune/Nashik) are leftover placeholder data —
//  replace with real Jamshedpur-area project details.
// ─────────────────────────────────────────────────────────────────────

const projects = [
  {
    id: 1,
    title: { en: 'Corporate Office Fit-out', hi: 'कॉर्पोरेट ऑफिस फिट-आउट' },
    category: { en: 'Commercial', hi: 'वाणिज्यिक' },
    location: 'Adityapur Industrial Zone, Jamshedpur',
    size: '18,000 sq ft',
    duration: { en: 'Completed in 14 weeks', hi: '14 सप्ताह में पूर्ण' },
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=900&q=80',
    featured: true,
  },
  {
    id: 2,
    title: { en: 'Bistupur Residential Interior', hi: 'बिष्टुपुर आवासीय इंटीरियर' },
    category: { en: 'Residential', hi: 'आवासीय' },
    location: 'Bistupur, Jamshedpur',
    size: '3,800 sq ft',
    duration: { en: 'Completed in 9 weeks', hi: '9 सप्ताह में पूर्ण' },
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=700&q=80',
    featured: false,
  },
  {
    id: 3,
    title: { en: 'Factory Build — Gamharia', hi: 'फैक्ट्री निर्माण — गम्हरिया' },
    category: { en: 'Industrial', hi: 'औद्योगिक' },
    location: 'Gamharia, Jharkhand',
    size: '40,000 sq ft',
    duration: { en: 'Completed in 18 weeks', hi: '18 सप्ताह में पूर्ण' },
    image: 'https://images.unsplash.com/photo-1565043589221-1a6fd9ae45c7?w=700&q=80',
    featured: false,
  },
  {
    id: 4,
    title: { en: 'Full Home Renovation', hi: 'पूर्ण गृह नवीनीकरण' },
    category: { en: 'Renovation', hi: 'नवीनीकरण' },
    location: 'Sakchi, Jamshedpur',
    size: '1,800 sq ft',
    duration: { en: 'Completed in 4 weeks', hi: '4 सप्ताह में पूर्ण' },
    image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600&q=80',
    featured: false,
  },
  {
    id: 5,
    title: { en: 'Commercial Office Space', hi: 'वाणिज्यिक कार्यालय स्थान' },
    category: { en: 'Commercial', hi: 'वाणिज्यिक' },
    location: 'Telco Colony, Jamshedpur',
    size: '6,500 sq ft',
    duration: { en: 'Completed in 5 weeks', hi: '5 सप्ताह में पूर्ण' },
    image: 'https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=600&q=80',
    featured: false,
  },
  {
    id: 6,
    title: { en: 'New Home — Ground Up', hi: 'नया घर — शुरू से निर्माण' },
    category: { en: 'Residential', hi: 'आवासीय' },
    location: 'Mango, Jharkhand',
    size: '3,000 sq ft',
    duration: { en: 'Completed in 24 weeks', hi: '24 सप्ताह में पूर्ण' },
    image: 'https://images.unsplash.com/photo-1505691723518-36a5ac3be353?w=600&q=80',
    featured: false,
  },
]

export default projects
