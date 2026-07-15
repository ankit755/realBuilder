import Head from 'next/head'
import siteConfig from '../data/siteConfig'
import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import About from '../components/About'
import Services from '../components/Services'
import PricingCallout from '../components/PricingCallout'
import MaterialStandards from '../components/MaterialStandards'
import LiveProjects from '../components/LiveProjects'
import Projects from '../components/Projects'
import Process from '../components/Process'
import Testimonials from '../components/Testimonials'
import FAQ from '../components/FAQ'
import FinalCTA from '../components/FinalCTA'
import Contact from '../components/Contact'
import Footer from '../components/Footer'
import BackToTop from '../components/BackToTop'
import FloatingWhatsApp from '../components/FloatingWhatsApp'

// JSON-LD — tells Google this is a local business with specific services
const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  name: siteConfig.name,
  description: siteConfig.seo.description,
  telephone: siteConfig.phone,
  email: siteConfig.email,
  url: siteConfig.seo.siteUrl,
  image: siteConfig.seo.ogImage,
  priceRange: '₹₹',
  address: {
    '@type': 'PostalAddress',
    streetAddress: siteConfig.address.street,
    addressLocality: siteConfig.address.locality,
    addressRegion: siteConfig.address.region,
    postalCode: siteConfig.address.postalCode,
    addressCountry: siteConfig.address.country,
  },
  areaServed: ['Jharkhand', 'West Bengal', 'Odisha'],
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Construction & Renovation Services',
    itemListElement: [
      'Office Fit-out',
      'Residential Interior',
      'Factory & Industrial Construction',
      'Repair & Renovation',
      'Ground-up Construction',
      'Interior Design Execution',
    ].map((name) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name } })),
  },
}

export default function Home() {
  const { seo } = siteConfig

  return (
    <>
      <Head>
        {/* Fix #17: Location keyword in title for local SEO */}
        <title>{seo.title}</title>
        <meta name="description" content={seo.description} />
        <meta name="keywords" content={seo.keywords} />
        <meta name="author" content={siteConfig.name} />
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href={seo.siteUrl} />

        {/* Open Graph */}
        <meta property="og:type" content="website" />
        <meta property="og:title" content={seo.title} />
        <meta property="og:description" content={seo.description} />
        <meta property="og:image" content={seo.ogImage} />
        <meta property="og:url" content={seo.siteUrl} />
        <meta property="og:site_name" content={siteConfig.name} />
        <meta property="og:locale" content="en_IN" />

        {/* Twitter Card */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={seo.title} />
        <meta name="twitter:description" content={seo.description} />
        <meta name="twitter:image" content={seo.ogImage} />

        {/* JSON-LD */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </Head>

      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <PricingCallout />
        <MaterialStandards />
        <LiveProjects />
        <Projects />
        <Process />
        <Testimonials />
        <FAQ />
        <FinalCTA />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
      <FloatingWhatsApp />
    </>
  )
}
