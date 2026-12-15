/**
 * Core business facts and routing helpers.
 *
 * Name, address, phone, hours and rating mirror the Google Business Profile.
 * Keep them identical here and there: consistent NAP is a local ranking signal.
 */

export type Locale = 'en' | 'es';

export const locales: Locale[] = ['en', 'es'];
export const defaultLocale: Locale = 'en';

export const siteUrl = 'https://berajaremodeling.com';

export const htmlLang: Record<Locale, string> = { en: 'en-US', es: 'es-US' };
export const ogLocale: Record<Locale, string> = { en: 'en_US', es: 'es_US' };

export const business = {
  name: 'Beraja Remodeling LLC',
  shortName: 'Beraja Remodeling',
  phone: '(352) 246-3543',
  phones: ['(352) 246-3543', '(352) 246-5346', '(352) 246-2103'],
  address: {
    street: '3006 NE 20th Way',
    city: 'Gainesville',
    region: 'FL',
    regionName: 'Florida',
    postalCode: '32609',
    country: 'US',
    county: 'Alachua County',
  },
  geo: { latitude: 29.6803102, longitude: -82.2962524 },
  hours: {
    days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
    opens: '09:00',
    closes: '17:00',
  },
  mapUrl:
    'https://www.google.com/maps/place/Beraja+Remodeling+LLC/@29.6803102,-82.2962524,17z/data=!3m1!4b1!4m6!3m5!1s0x88e8a7ba8b3ef58b:0x4477fe32f390eeba!8m2!3d29.6803102!4d-82.2962524!16s%2Fg%2F11zg3ttp8g',
  mapEmbedUrl:
    'https://www.google.com/maps?q=Beraja+Remodeling+LLC,+3006+NE+20th+Way,+Gainesville,+FL+32609&z=12&output=embed',
  facebookUrl: 'https://www.facebook.com/profile.php?id=61559592172474',
  /** Shown on the site as a trust signal. Update when the Google rating changes. */
  googleRating: { value: '5.0', count: 8 },
  yearsExperience: '20+',
} as const;

export const fullAddress = `${business.address.street}, ${business.address.city}, ${business.address.region} ${business.address.postalCode}`;

export function phoneHref(phone: string = business.phone) {
  const digits = phone.replace(/\D/g, '');
  return `tel:+${digits.length === 10 ? `1${digits}` : digits}`;
}

export function absoluteUrl(path: string) {
  return new URL(path, siteUrl).toString();
}

/** English lives at the root of the domain; Spanish under /es/. */
export function homePath(locale: Locale) {
  return locale === 'en' ? '/' : '/es/';
}

export function pagePath(locale: Locale, slug: string) {
  return locale === 'en' ? `/${slug}/` : `/es/${slug}/`;
}

export type Alternates = Record<Locale, string>;

export const homeAlternates: Alternates = { en: homePath('en'), es: homePath('es') };

/** Who built and maintains this website; shown in the footer credit. */
export const siteCredit = {
  agency: { name: 'DreCom LLC', url: 'https://drecom.dev/' },
  software: { name: 'Warasoft', url: 'https://warasoft.com/' },
};
