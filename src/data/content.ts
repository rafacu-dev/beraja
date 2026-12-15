import { homePath, pagePath, type Alternates, type Locale } from './site';
import type {
  AreaContent,
  AreaKey,
  PhotoText,
  ServiceContent,
  ServiceKey,
  UiContent,
} from './types';
import { ui as uiEn } from './en/ui';
import { ui as uiEs } from './es/ui';
import { services as servicesEn } from './en/services';
import { services as servicesEs } from './es/services';
import { areas as areasEn } from './en/areas';
import { areas as areasEs } from './es/areas';
import { photoText as photoTextEn } from './en/photos';
import { photoText as photoTextEs } from './es/photos';

export const ui: Record<Locale, UiContent> = { en: uiEn, es: uiEs };

export const photoText: Record<Locale, PhotoText> = { en: photoTextEn, es: photoTextEs };

/** Display order across the site. */
export const serviceKeys: ServiceKey[] = [
  'kitchen',
  'bathroom',
  'cabinets',
  'home',
  'additions',
  'flooring',
];

export const areaKeys: AreaKey[] = [
  'alachua',
  'newberry',
  'high-springs',
  'archer',
  'ocala',
  'lake-city',
  'jacksonville',
];

export const areaMeta: Record<AreaKey, { name: string; county: string }> = {
  alachua: { name: 'Alachua', county: 'Alachua County' },
  newberry: { name: 'Newberry', county: 'Alachua County' },
  'high-springs': { name: 'High Springs', county: 'Alachua County' },
  archer: { name: 'Archer', county: 'Alachua County' },
  ocala: { name: 'Ocala', county: 'Marion County' },
  'lake-city': { name: 'Lake City', county: 'Columbia County' },
  jacksonville: { name: 'Jacksonville', county: 'Duval County' },
};

const serviceContent: Record<Locale, Record<ServiceKey, ServiceContent>> = {
  en: servicesEn,
  es: servicesEs,
};

const areaContent: Record<Locale, Record<AreaKey, AreaContent>> = {
  en: areasEn,
  es: areasEs,
};

export interface ServiceEntry extends ServiceContent {
  key: ServiceKey;
  path: string;
  alternates: Alternates;
}

export interface AreaEntry extends AreaContent {
  key: AreaKey;
  name: string;
  county: string;
  path: string;
  alternates: Alternates;
}

export function getService(locale: Locale, key: ServiceKey): ServiceEntry {
  return {
    ...serviceContent[locale][key],
    key,
    path: pagePath(locale, serviceContent[locale][key].slug),
    alternates: {
      en: pagePath('en', serviceContent.en[key].slug),
      es: pagePath('es', serviceContent.es[key].slug),
    },
  };
}

export function getServices(locale: Locale): ServiceEntry[] {
  return serviceKeys.map((key) => getService(locale, key));
}

export function getArea(locale: Locale, key: AreaKey): AreaEntry {
  return {
    ...areaContent[locale][key],
    ...areaMeta[key],
    key,
    path: pagePath(locale, areaContent[locale][key].slug),
    alternates: {
      en: pagePath('en', areaContent.en[key].slug),
      es: pagePath('es', areaContent.es[key].slug),
    },
  };
}

export function getAreas(locale: Locale): AreaEntry[] {
  return areaKeys.map((key) => getArea(locale, key));
}

/** Every indexable page, used by the sitemap. */
export function allRoutes(): { path: string; alternates: Alternates }[] {
  const home = { en: homePath('en'), es: homePath('es') };
  const routes: { path: string; alternates: Alternates }[] = [
    { path: home.en, alternates: home },
    { path: home.es, alternates: home },
  ];

  for (const locale of ['en', 'es'] as Locale[]) {
    for (const service of getServices(locale)) {
      routes.push({ path: service.path, alternates: service.alternates });
    }
    for (const area of getAreas(locale)) {
      routes.push({ path: area.path, alternates: area.alternates });
    }
  }

  return routes;
}
