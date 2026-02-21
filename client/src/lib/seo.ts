/**
 * SEO Utilities for Cactus Digital Media
 * 
 * Provides metadata, OpenGraph, Twitter cards, and JSON-LD schema generation
 */

export interface SEOMetadata {
  title: string;
  description: string;
  canonical?: string;
  ogTitle?: string;
  ogDescription?: string;
  ogImage?: string;
  ogType?: string;
  twitterCard?: string;
  twitterTitle?: string;
  twitterDescription?: string;
  twitterImage?: string;
  keywords?: string[];
}

const SITE_NAME = 'Cactus Digital Media';
const SITE_URL = 'https://cactusdigitalmedia.com';
const DEFAULT_IMAGE = `${SITE_URL}/og-image.png`;

export function generateMetaTags(seo: SEOMetadata): string {
  const tags: string[] = [];

  // Basic meta tags
  tags.push(`<title>${seo.title}</title>`);
  tags.push(`<meta name="description" content="${seo.description}" />`);
  
  if (seo.keywords?.length) {
    tags.push(`<meta name="keywords" content="${seo.keywords.join(', ')}" />`);
  }

  // Canonical URL
  const canonical = seo.canonical || `${SITE_URL}`;
  tags.push(`<link rel="canonical" href="${canonical}" />`);

  // OpenGraph tags
  tags.push(`<meta property="og:title" content="${seo.ogTitle || seo.title}" />`);
  tags.push(`<meta property="og:description" content="${seo.ogDescription || seo.description}" />`);
  tags.push(`<meta property="og:image" content="${seo.ogImage || DEFAULT_IMAGE}" />`);
  tags.push(`<meta property="og:type" content="${seo.ogType || 'website'}" />`);
  tags.push(`<meta property="og:site_name" content="${SITE_NAME}" />`);
  tags.push(`<meta property="og:url" content="${canonical}" />`);

  // Twitter Card tags
  tags.push(`<meta name="twitter:card" content="${seo.twitterCard || 'summary_large_image'}" />`);
  tags.push(`<meta name="twitter:title" content="${seo.twitterTitle || seo.title}" />`);
  tags.push(`<meta name="twitter:description" content="${seo.twitterDescription || seo.description}" />`);
  tags.push(`<meta name="twitter:image" content="${seo.twitterImage || DEFAULT_IMAGE}" />`);

  return tags.join('\n');
}

export function generateOrganizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: SITE_NAME,
    url: SITE_URL,
    logo: `${SITE_URL}/logo.png`,
    description: 'Premium software delivery for growth-focused brands',
    sameAs: [
      'https://linkedin.com/company/cactus-digital-media',
      'https://twitter.com/cactusdigital',
    ],
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: '+1-234-567-890',
      contactType: 'Customer Service',
      email: 'hello@cactusdigital.com',
    },
    address: {
      '@type': 'PostalAddress',
      streetAddress: '123 Innovation Street',
      addressLocality: 'San Francisco',
      addressRegion: 'CA',
      postalCode: '94105',
      addressCountry: 'US',
    },
  };
}

export function generateLocalBusinessSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: SITE_NAME,
    image: `${SITE_URL}/logo.png`,
    description: 'Premium software delivery for growth-focused brands',
    address: {
      '@type': 'PostalAddress',
      streetAddress: '123 Innovation Street',
      addressLocality: 'San Francisco',
      addressRegion: 'CA',
      postalCode: '94105',
      addressCountry: 'US',
    },
    telephone: '+1-234-567-890',
    url: SITE_URL,
    priceRange: '$$',
  };
}

export function generateBreadcrumbSchema(items: Array<{ name: string; url: string }>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

export function generateServiceSchema(service: {
  name: string;
  description: string;
  image?: string;
  price?: string;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: service.name,
    description: service.description,
    image: service.image,
    provider: {
      '@type': 'Organization',
      name: SITE_NAME,
      url: SITE_URL,
    },
    ...(service.price && {
      offers: {
        '@type': 'Offer',
        price: service.price,
        priceCurrency: 'USD',
      },
    }),
  };
}

export function generateArticleSchema(article: {
  headline: string;
  description: string;
  image?: string;
  datePublished: string;
  dateModified?: string;
  author?: string;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.headline,
    description: article.description,
    image: article.image,
    datePublished: article.datePublished,
    dateModified: article.dateModified || article.datePublished,
    author: {
      '@type': 'Organization',
      name: article.author || SITE_NAME,
    },
    publisher: {
      '@type': 'Organization',
      name: SITE_NAME,
      logo: {
        '@type': 'ImageObject',
        url: `${SITE_URL}/logo.png`,
      },
    },
  };
}

export function injectSchemaTag(schema: object): string {
  return `<script type="application/ld+json">${JSON.stringify(schema)}</script>`;
}
