import type { ImageMetadata } from 'astro';
import type { AreaKey, ServiceKey } from './types';

import additionPorch from '../assets/photos/addition-covered-porch.jpg';
import additionSunroom from '../assets/photos/addition-sunroom-windows.jpg';
import bathShower from '../assets/photos/bathroom-glass-shower-vanity.jpg';
import bathMirror from '../assets/photos/bathroom-marble-round-mirror.jpg';
import bathVanity from '../assets/photos/bathroom-marble-wood-vanity.jpg';
import bathTub from '../assets/photos/bathroom-tub-wood-vanity.jpg';
import cabinetsGray from '../assets/photos/cabinets-gray-shaker-island.jpg';
import cabinetsBrass from '../assets/photos/cabinets-white-brass-quartz.jpg';
import cabinetsQuartz from '../assets/photos/cabinets-white-quartz-counters.jpg';
import cabinetsFarmhouse from '../assets/photos/cabinets-white-shaker-farmhouse-sink.jpg';
import floorHardwood from '../assets/photos/flooring-hardwood-living.jpg';
import floorBay from '../assets/photos/flooring-wood-bay-window.jpg';
import homeWindows from '../assets/photos/home-living-large-windows.jpg';
import homeFireplace from '../assets/photos/home-open-living-fireplace.jpg';
import kitchenCharcoal from '../assets/photos/kitchen-charcoal-shaker.jpg';
import kitchenDarkMarble from '../assets/photos/kitchen-dark-cabinets-marble.jpg';
import kitchenGrayDark from '../assets/photos/kitchen-gray-dark-island.jpg';
import kitchenWaterfall from '../assets/photos/kitchen-quartz-waterfall-island.jpg';
import kitchenGlobe from '../assets/photos/kitchen-white-globe-pendants.jpg';
import kitchenStools from '../assets/photos/kitchen-white-island-stools.jpg';
import kitchenBrass from '../assets/photos/kitchen-white-shaker-brass.jpg';
import kitchenShakerGray from '../assets/photos/kitchen-white-shaker-gray-island.jpg';
import kitchenRange from '../assets/photos/kitchen-white-stainless-range.jpg';
import kitchenWalnut from '../assets/photos/kitchen-white-walnut-island.jpg';
import kitchenWoodIsland from '../assets/photos/kitchen-white-wood-island.jpg';

/**
 * Free-license stock photos (see src/assets/photos/SOURCES.md). They show styles,
 * not Beraja's own projects, so the site labels them as ideas and never as "our work".
 */
export const photos = {
  additionPorch,
  additionSunroom,
  bathShower,
  bathMirror,
  bathVanity,
  bathTub,
  cabinetsGray,
  cabinetsBrass,
  cabinetsQuartz,
  cabinetsFarmhouse,
  floorHardwood,
  floorBay,
  homeWindows,
  homeFireplace,
  kitchenCharcoal,
  kitchenDarkMarble,
  kitchenGrayDark,
  kitchenWaterfall,
  kitchenGlobe,
  kitchenStools,
  kitchenBrass,
  kitchenShakerGray,
  kitchenRange,
  kitchenWalnut,
  kitchenWoodIsland,
} satisfies Record<string, ImageMetadata>;

export type PhotoKey = keyof typeof photos;

export const heroPhoto: PhotoKey = 'kitchenWoodIsland';

export type TileShape = 'big' | 'tall' | 'wide' | 'std';

/**
 * Home page kitchen gallery, in display order. The shapes fill a 4-column grid
 * on desktop and a 2-column grid on phones with no gaps, so change them together.
 */
export const kitchenGallery: { photo: PhotoKey; shape: TileShape }[] = [
  { photo: 'kitchenWaterfall', shape: 'big' },
  { photo: 'kitchenCharcoal', shape: 'tall' },
  { photo: 'kitchenShakerGray', shape: 'std' },
  { photo: 'kitchenWalnut', shape: 'std' },
  { photo: 'kitchenBrass', shape: 'tall' },
  { photo: 'kitchenGrayDark', shape: 'wide' },
  { photo: 'kitchenStools', shape: 'tall' },
  { photo: 'kitchenRange', shape: 'std' },
  { photo: 'kitchenDarkMarble', shape: 'std' },
];

/** `cover` is used on the service card and the page hero; `more` on the page's photo strip. */
export const servicePhotos: Record<ServiceKey, { cover: PhotoKey; more: PhotoKey[] }> = {
  kitchen: { cover: 'kitchenGlobe', more: ['kitchenWaterfall', 'kitchenCharcoal', 'kitchenShakerGray'] },
  bathroom: { cover: 'bathTub', more: ['bathShower', 'bathMirror', 'bathVanity'] },
  cabinets: { cover: 'cabinetsFarmhouse', more: ['cabinetsBrass', 'cabinetsGray', 'cabinetsQuartz'] },
  home: { cover: 'homeFireplace', more: ['homeWindows', 'kitchenRange', 'bathMirror'] },
  additions: { cover: 'additionSunroom', more: ['additionPorch', 'homeWindows', 'floorBay'] },
  flooring: { cover: 'floorHardwood', more: ['floorBay', 'homeFireplace', 'kitchenStools'] },
};

export const areaPhotos: Record<AreaKey, PhotoKey> = {
  alachua: 'kitchenShakerGray',
  newberry: 'cabinetsGray',
  'high-springs': 'bathShower',
  archer: 'kitchenRange',
  ocala: 'kitchenGrayDark',
  'lake-city': 'cabinetsQuartz',
  jacksonville: 'kitchenDarkMarble',
};

export const whyPhoto: PhotoKey = 'bathVanity';
export const contactPhoto: PhotoKey = 'homeWindows';
