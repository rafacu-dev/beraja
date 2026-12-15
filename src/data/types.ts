import type { PhotoKey } from './photos';

export interface Faq {
  q: string;
  a: string;
}

export interface Section {
  heading: string;
  paragraphs: string[];
}

export type ServiceKey = 'kitchen' | 'bathroom' | 'cabinets' | 'home' | 'additions' | 'flooring';

export type AreaKey =
  | 'alachua'
  | 'newberry'
  | 'high-springs'
  | 'archer'
  | 'ocala'
  | 'lake-city'
  | 'jacksonville';

export interface ServiceContent {
  /** URL slug, unique per language. */
  slug: string;
  /** Short service name, e.g. "Kitchen Remodeling". */
  name: string;
  /** <title> tag. Keep near 60 characters. */
  title: string;
  /** Meta description. Keep near 155 characters. */
  description: string;
  h1: string;
  intro: string;
  /** Home page card. */
  cardText: string;
  /** One short line shown over the service photo. */
  cardShort: string;
  /** Keyword-rich anchor text used for internal links. */
  linkLabel: string;
  includesHeading: string;
  includes: { title: string; text: string }[];
  sections: Section[];
  faqs: Faq[];
}

export interface AreaContent {
  slug: string;
  title: string;
  description: string;
  h1: string;
  intro: string;
  /** Keyword-rich anchor text used for internal links. */
  linkLabel: string;
  sections: Section[];
  faqs: Faq[];
}

export interface UiContent {
  langName: string;
  /** Label for the link that switches to the other language. */
  switchTo: string;
  skipToContent: string;
  meta: { title: string; description: string; ogImageAlt: string };
  nav: {
    home: string;
    gallery: string;
    services: string;
    work: string;
    areas: string;
    faq: string;
    contact: string;
    menu: string;
  };
  cta: {
    call: string;
    callNow: string;
    estimate: string;
    seeIdeas: string;
    directions: string;
    reviews: string;
    learnMore: string;
    allServices: string;
    allAreas: string;
  };
  topbar: { hours: string; bilingual: string };
  hero: {
    eyebrow: string;
    /** Rendered as: {h1Lead}<em>{h1Accent}</em> */
    h1Lead: string;
    h1Accent: string;
    body: string;
  };
  trust: {
    rating: string;
    /** "{count}" is replaced with the number of Google reviews. */
    ratingNote: string;
    years: string;
    yearsNote: string;
    local: string;
    localNote: string;
    bilingual: string;
    bilingualNote: string;
  };
  gallery: {
    eyebrow: string;
    heading: string;
    /** Tells visitors the photos are style ideas, not finished Beraja projects. */
    note: string;
    open: string;
    close: string;
    prev: string;
    next: string;
  };
  services: { eyebrow: string; heading: string; body: string };
  work: {
    eyebrow: string;
    heading: string;
    before: string;
    after: string;
    beforeAlt: string;
    afterAlt: string;
    sliderLabel: string;
    hint: string;
    benefits: string[];
  };
  process: {
    eyebrow: string;
    heading: string;
    steps: { title: string; text: string }[];
  };
  why: {
    eyebrow: string;
    heading: string;
    points: { title: string; text: string }[];
  };
  areas: {
    eyebrow: string;
    heading: string;
    body: string;
    citiesLabel: string;
    neighborhoodsLabel: string;
    neighborhoods: string[];
    mapTitle: string;
  };
  faq: { eyebrow: string; heading: string; items: Faq[] };
  contact: {
    eyebrow: string;
    heading: string;
    body: string;
    phoneLabel: string;
    addressLabel: string;
    hoursLabel: string;
    hoursValue: string;
    closedValue: string;
  };
  footer: {
    summary: string;
    servicesHeading: string;
    areasHeading: string;
    contactHeading: string;
    rights: string;
    tagline: string;
    /** Footer credit: "{creditAgency} DreCom LLC · {creditSoftware} Warasoft{creditSoftwareNote}". */
    creditAgency: string;
    creditSoftware: string;
    creditSoftwareNote: string;
  };
  /** Shared labels for the service and city page templates. */
  page: {
    breadcrumbLabel: string;
    /** Label above the photo strip on service pages. */
    ideasLabel: string;
    faqHeading: string;
    relatedServices: string;
    otherAreas: string;
    servicesIn: string;
    /** "{city}" is replaced with the city name. */
    servicesInBody: string;
    basedIn: string;
    ctaHeading: string;
    ctaBody: string;
  };
  langSuggest: { text: string; action: string; dismiss: string };
  notFound: { title: string; heading: string; body: string; home: string };
}

export type PhotoText = Record<PhotoKey, { alt: string; caption: string }>;
