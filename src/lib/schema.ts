/**
 * schema.org structured data (JSON-LD).
 *
 * Every page outputs one @graph with the business, the website, the page and,
 * where relevant, a Service, a BreadcrumbList and a FAQPage node.
 */
import { areaKeys, areaMeta, getServices, ui } from '../data/content';
import { absoluteUrl, business, homePath, htmlLang, siteUrl, type Locale } from '../data/site';
import type { Faq } from '../data/types';

export const businessId = `${siteUrl}/#business`;
export const websiteId = `${siteUrl}/#website`;

type Node = Record<string, unknown>;

const city = (name: string, county: string): Node => ({
  '@type': 'City',
  name,
  containedInPlace: { '@type': 'AdministrativeArea', name: `${county}, Florida` },
});

export function businessNode(locale: Locale): Node {
  const { address, geo, hours } = business;

  return {
    '@type': 'GeneralContractor',
    '@id': businessId,
    name: business.name,
    alternateName: business.shortName,
    description: ui[locale].meta.description,
    url: absoluteUrl(homePath(locale)),
    telephone: '+1-352-246-3543',
    image: absoluteUrl('/og-image.jpg'),
    logo: absoluteUrl('/logo.png'),
    address: {
      '@type': 'PostalAddress',
      streetAddress: address.street,
      addressLocality: address.city,
      addressRegion: address.region,
      postalCode: address.postalCode,
      addressCountry: address.country,
    },
    geo: { '@type': 'GeoCoordinates', latitude: geo.latitude, longitude: geo.longitude },
    hasMap: business.mapUrl,
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: hours.days,
        opens: hours.opens,
        closes: hours.closes,
      },
    ],
    areaServed: [
      city('Gainesville', 'Alachua County'),
      ...areaKeys.map((key) => city(areaMeta[key].name, areaMeta[key].county)),
      { '@type': 'AdministrativeArea', name: 'Alachua County, Florida' },
    ],
    knowsLanguage: ['en', 'es'],
    sameAs: [business.facebookUrl, business.mapUrl],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: ui[locale].services.heading,
      itemListElement: getServices(locale).map((service) => ({
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: service.name,
          url: absoluteUrl(service.path),
        },
      })),
    },
  };
}

export function websiteNode(): Node {
  return {
    '@type': 'WebSite',
    '@id': websiteId,
    name: business.shortName,
    url: `${siteUrl}/`,
    inLanguage: ['en-US', 'es-US'],
    publisher: { '@id': businessId },
  };
}

export function webPageNode(opts: {
  locale: Locale;
  path: string;
  title: string;
  description: string;
}): Node {
  const url = absoluteUrl(opts.path);

  return {
    '@type': 'WebPage',
    '@id': `${url}#webpage`,
    url,
    name: opts.title,
    description: opts.description,
    inLanguage: htmlLang[opts.locale],
    isPartOf: { '@id': websiteId },
    about: { '@id': businessId },
  };
}

export function breadcrumbNode(path: string, items: { name: string; path: string }[]): Node {
  return {
    '@type': 'BreadcrumbList',
    '@id': `${absoluteUrl(path)}#breadcrumb`,
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function serviceNode(opts: {
  path: string;
  name: string;
  description: string;
  city: string;
  county: string;
}): Node {
  const url = absoluteUrl(opts.path);

  return {
    '@type': 'Service',
    '@id': `${url}#service`,
    name: opts.name,
    serviceType: opts.name,
    description: opts.description,
    url,
    provider: { '@id': businessId },
    areaServed: city(opts.city, opts.county),
  };
}

export function faqNode(path: string, faqs: readonly Faq[]): Node {
  return {
    '@type': 'FAQPage',
    '@id': `${absoluteUrl(path)}#faq`,
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.q,
      acceptedAnswer: { '@type': 'Answer', text: faq.a },
    })),
  };
}
