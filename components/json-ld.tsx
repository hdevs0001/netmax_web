import { courses } from '@/data/courses'
import { site } from '@/data/site'

export function JsonLd() {
  const address = {
    '@type': 'PostalAddress',
    streetAddress: 'SCO-112, 1st Floor, Sector 34A',
    addressLocality: 'Chandigarh',
    addressCountry: 'IN',
  }
  const data = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': ['EducationalOrganization', 'LocalBusiness'],
        '@id': `${site.url}/#org`,
        name: site.name,
        url: site.url,
        logo: site.logo,
        telephone: site.phone,
        email: site.email,
        foundingDate: '2001',
        address,
        geo: { '@type': 'GeoCoordinates', latitude: site.geo.lat, longitude: site.geo.lng },
        aggregateRating: { '@type': 'AggregateRating', ratingValue: site.rating, reviewCount: 120 },
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: 'Courses',
          itemListElement: courses.map((c) => ({
            '@type': 'Course',
            name: c.card.title,
            description: c.card.blurb,
            timeRequired: c.card.durationLabel,
            provider: { '@type': 'EducationalOrganization', name: site.name, url: site.url },
          })),
        },
      },
    ],
  }
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  )
}
