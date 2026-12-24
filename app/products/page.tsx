import type { Metadata } from 'next'
import { SiteHeader } from '@/components/header/site-header'
import { ProductsHero } from '@/components/products/products-hero'
import { ProductsOverview } from '@/components/products/products-overview'
import { ProductsTrust, ProductsInsights, ProductsDemo, ProductsEngineering, ProductsFeatures, ProductsRecognition, ProductsBenefits, ProductsProcess, ProductsFaq, ProductsContact } from '@/components/products/products-sections'
import { SiteFooter } from '@/components/sections/site-footer'
import { StickyCallBar } from '@/components/sticky-call-bar'
import { productsPage } from '@/data/products'

export const metadata: Metadata = {
  title: productsPage.metadata.title,
  description: productsPage.metadata.description,
  alternates: { canonical: '/products' },
  openGraph: { title: productsPage.metadata.title, description: productsPage.metadata.description, url: '/products', type: 'website', images: [productsPage.metadata.image] },
  twitter: { card: 'summary_large_image', title: productsPage.metadata.title, description: productsPage.metadata.description, images: [productsPage.metadata.image] },
}

export default function ProductsPage() {
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'Organization', '@id': 'https://netmaxtech.com/#organization', name: 'Netmax Technologies', url: 'https://netmaxtech.com' },
      ...productsPage.offerings.items.map(item => ({ '@type': 'Service', name: item.title, description: item.description, provider: { '@id': 'https://netmaxtech.com/#organization' } })),
      { '@type': 'FAQPage', mainEntity: productsPage.faq.items.map(item => ({ '@type': 'Question', name: item.question, acceptedAnswer: { '@type': 'Answer', text: item.answer } })) },
    ],
  }
  return <><script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(schema).replace(/</g, '\\u003c')}}/><SiteHeader/><main id="main"><ProductsHero/><ProductsTrust/><ProductsInsights/><ProductsOverview/><ProductsDemo/><ProductsEngineering/><ProductsFeatures/><ProductsRecognition/><ProductsBenefits/><ProductsProcess/><ProductsFaq/><ProductsContact/></main><SiteFooter/><StickyCallBar/></>
}
