const DOMAIN_NAME = 'Millas.pw'
const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL || 'https://millas.pw'

export function StructuredData() {
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: DOMAIN_NAME,
    description: `Premium domain ${DOMAIN_NAME} for sale - Perfect for tech startups, SaaS brands, and logistics platforms`,
    brand: {
      '@type': 'Brand',
      name: DOMAIN_NAME,
    },
    offers: {
      '@type': 'AggregateOffer',
      priceCurrency: 'USD',
      availability: 'https://schema.org/InStock',
      priceRange: '$5,000 - $15,000+',
    },
    category: 'Domain Name',
    seller: {
      '@type': 'Organization',
      name: 'imrulo.eth',
      email: 'imrulo.eth@proton.me',
    },
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
    />
  )
}

