// ─────────────────────────────────────────────────────────────────────
//  PROJECTS  —  Replace image URLs with real project photos.
//  Each project now includes location, size, and duration for credibility.
//  Set featured: true on ONE project — it displays larger in the grid.
//  Categories: 'Commercial' | 'Residential' | 'Industrial' | 'Renovation'
// ─────────────────────────────────────────────────────────────────────

const projects = [
  {
    id: 1,
    title: 'Corporate HQ Office Fit-out',
    category: 'Commercial',
    location: 'Mumbai',
    size: '12,000 sq ft',
    duration: 'Completed in 6 weeks',
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=900&q=80',
    featured: true,
  },
  {
    id: 2,
    title: 'Luxury Villa Interior',
    category: 'Residential',
    location: 'Pune',
    size: '4,200 sq ft',
    duration: 'Completed in 10 weeks',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=700&q=80',
    featured: false,
  },
  {
    id: 3,
    title: 'Manufacturing Unit Build',
    category: 'Industrial',
    location: 'Nashik',
    size: '40,000 sq ft',
    duration: 'Completed in 18 weeks',
    image: 'https://images.unsplash.com/photo-1565043589221-1a6fd9ae45c7?w=700&q=80',
    featured: false,
  },
  {
    id: 4,
    title: 'Full Kitchen & Living Overhaul',
    category: 'Renovation',
    location: 'Pune',
    size: '1,800 sq ft',
    duration: 'Completed in 4 weeks',
    image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600&q=80',
    featured: false,
  },
  {
    id: 5,
    title: 'Co-working Space Setup',
    category: 'Commercial',
    location: 'Mumbai',
    size: '6,500 sq ft',
    duration: 'Completed in 5 weeks',
    image: 'https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=600&q=80',
    featured: false,
  },
  {
    id: 6,
    title: 'New Home — Ground Up',
    category: 'Residential',
    location: 'Pune',
    size: '3,000 sq ft',
    duration: 'Completed in 24 weeks',
    image: 'https://images.unsplash.com/photo-1505691723518-36a5ac3be353?w=600&q=80',
    featured: false,
  },
]

export default projects
