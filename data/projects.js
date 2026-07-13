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
    title: { en: 'Corporate HQ Office Fit-out', hi: 'कॉर्पोरेट मुख्यालय ऑफिस फिट-आउट' },
    category: { en: 'Commercial', hi: 'वाणिज्यिक' },
    location: 'Mumbai',
    size: '12,000 sq ft',
    duration: { en: 'Completed in 6 weeks', hi: '6 सप्ताह में पूर्ण' },
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=900&q=80',
    featured: true,
  },
  {
    id: 2,
    title: { en: 'Luxury Villa Interior', hi: 'लक्जरी विला इंटीरियर' },
    category: { en: 'Residential', hi: 'आवासीय' },
    location: 'Pune',
    size: '4,200 sq ft',
    duration: { en: 'Completed in 10 weeks', hi: '10 सप्ताह में पूर्ण' },
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=700&q=80',
    featured: false,
  },
  {
    id: 3,
    title: { en: 'Manufacturing Unit Build', hi: 'विनिर्माण इकाई निर्माण' },
    category: { en: 'Industrial', hi: 'औद्योगिक' },
    location: 'Nashik',
    size: '40,000 sq ft',
    duration: { en: 'Completed in 18 weeks', hi: '18 सप्ताह में पूर्ण' },
    image: 'https://images.unsplash.com/photo-1565043589221-1a6fd9ae45c7?w=700&q=80',
    featured: false,
  },
  {
    id: 4,
    title: { en: 'Full Kitchen & Living Overhaul', hi: 'पूर्ण किचन एवं लिविंग रूम सुधार' },
    category: { en: 'Renovation', hi: 'नवीनीकरण' },
    location: 'Pune',
    size: '1,800 sq ft',
    duration: { en: 'Completed in 4 weeks', hi: '4 सप्ताह में पूर्ण' },
    image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600&q=80',
    featured: false,
  },
  {
    id: 5,
    title: { en: 'Co-working Space Setup', hi: 'को-वर्किंग स्पेस सेटअप' },
    category: { en: 'Commercial', hi: 'वाणिज्यिक' },
    location: 'Mumbai',
    size: '6,500 sq ft',
    duration: { en: 'Completed in 5 weeks', hi: '5 सप्ताह में पूर्ण' },
    image: 'https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=600&q=80',
    featured: false,
  },
  {
    id: 6,
    title: { en: 'New Home — Ground Up', hi: 'नया घर — शुरू से निर्माण' },
    category: { en: 'Residential', hi: 'आवासीय' },
    location: 'Pune',
    size: '3,000 sq ft',
    duration: { en: 'Completed in 24 weeks', hi: '24 सप्ताह में पूर्ण' },
    image: 'https://images.unsplash.com/photo-1505691723518-36a5ac3be353?w=600&q=80',
    featured: false,
  },
]

export default projects
