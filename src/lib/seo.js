export const SITE_URL = 'https://chapadaeciaecoturismo.com.br'
export const SITE_NAME = 'Chapada e Cia Ecoturismo'
export const SITE_DESCRIPTION =
  'Roteiros exclusivos de ecoturismo na Chapada Diamantina com o Guia Cuinha. Cachoeiras, grutas, trilhas e experiências inesquecíveis em Lençóis, Bahia.'
export const DEFAULT_OG_IMAGE = `${SITE_URL}/og-image.jpg`

const PHONE = '+5575997063323'
const EMAIL = 'chapadaeciaecoturismo@gmail.com'

export const localBusinessSchema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': ['LocalBusiness', 'TouristInformationCenter'],
      '@id': `${SITE_URL}/#business`,
      name: SITE_NAME,
      url: SITE_URL,
      description: SITE_DESCRIPTION,
      telephone: PHONE,
      email: EMAIL,
      foundingDate: '2021',
      founder: { '@type': 'Person', name: 'Cuinha' },
      logo: { '@type': 'ImageObject', url: `${SITE_URL}/favicon.svg` },
      image: DEFAULT_OG_IMAGE,
      priceRange: '$$',
      areaServed: { '@type': 'AdministrativeArea', name: 'Chapada Diamantina, Bahia, Brasil' },
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Rua das Pedras, 123',
        addressLocality: 'Lençóis',
        addressRegion: 'BA',
        postalCode: '46960-000',
        addressCountry: 'BR',
      },
      geo: { '@type': 'GeoCoordinates', latitude: -12.5603, longitude: -41.3895 },
      openingHoursSpecification: [
        {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
          opens: '08:00',
          closes: '18:00',
        },
        {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: ['Sunday'],
          opens: '09:00',
          closes: '13:00',
        },
      ],
      /* SUBSTITUIR: links reais das redes sociais */
      sameAs: [
        'https://www.instagram.com/chapadaecia',
        'https://www.facebook.com/chapadaecia',
      ],
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      url: SITE_URL,
      name: SITE_NAME,
      description: SITE_DESCRIPTION,
      inLanguage: 'pt-BR',
      publisher: { '@id': `${SITE_URL}/#business` },
    },
  ],
}

export function touristTripSchema(roteiro) {
  return {
    '@context': 'https://schema.org',
    '@type': 'TouristTrip',
    name: roteiro.title,
    description: roteiro.fullDescription.replace(/\s+/g, ' ').trim().slice(0, 300),
    url: `${SITE_URL}/roteiros/${roteiro.slug}`,
    image: typeof roteiro.image === 'string' ? roteiro.image : DEFAULT_OG_IMAGE,
    touristType: { '@type': 'Audience', audienceType: 'Turistas e aventureiros' },
    offers: {
      '@type': 'Offer',
      availability: 'https://schema.org/InStock',
      priceCurrency: 'BRL',
      seller: { '@id': `${SITE_URL}/#business` },
    },
    provider: { '@id': `${SITE_URL}/#business` },
    itinerary: {
      '@type': 'ItemList',
      itemListElement: roteiro.highlights.map((h, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: h,
      })),
    },
  }
}

export function articleSchema(post) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.excerpt,
    image: post.image,
    url: `${SITE_URL}/blog/${post.slug}`,
    datePublished: post.publishedAt,
    dateModified: post.publishedAt,
    inLanguage: 'pt-BR',
    author: {
      '@type': 'Organization',
      name: SITE_NAME,
      url: SITE_URL,
    },
    publisher: {
      '@type': 'Organization',
      '@id': `${SITE_URL}/#business`,
      name: SITE_NAME,
      logo: { '@type': 'ImageObject', url: `${SITE_URL}/favicon.svg` },
    },
    mainEntityOfPage: { '@type': 'WebPage', '@id': `${SITE_URL}/blog/${post.slug}` },
  }
}

export function faqSchema(items) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map(({ question, answer }) => ({
      '@type': 'Question',
      name: question,
      acceptedAnswer: { '@type': 'Answer', text: answer },
    })),
  }
}

export function breadcrumbSchema(crumbs) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map(({ name, url }, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name,
      item: `${SITE_URL}${url}`,
    })),
  }
}

export function itemListSchema(items) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    itemListElement: items.map((r, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      url: `${SITE_URL}/roteiros/${r.slug}`,
      name: r.title,
    })),
  }
}
