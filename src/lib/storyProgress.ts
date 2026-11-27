export interface StoryProgressState {
  total: number;
  hero: number;
  ch1: number;
  ch2: number;
  ch3: number;
  ch4: number;
  activeChapter: number;
  pointerX: number;
  pointerY: number;
  activeDrinkIndex: number;
  swapTrigger: number;
}

export function createStoryProgress(): StoryProgressState {
  return {
    total: 0,
    hero: 0,
    ch1: 0,
    ch2: 0,
    ch3: 0,
    ch4: 0,
    activeChapter: 0,
    pointerX: 0,
    pointerY: 0,
    activeDrinkIndex: 0,
    swapTrigger: 0,
  };
}

export interface HeroDrink {
  id: string;
  name: string;
  headline: string;
  subline: string;
  cutoutSrc: string;
  photoSrc: string;
  hasCutout: boolean;
}

export const HERO_DRINKS: HeroDrink[] = [
  {
    id: 'cappuccino',
    name: 'Classic Cappuccino',
    headline: 'HIGH-ALTITUDE\nESPRESSO CRAFT',
    subline: 'Double-shot crema & velvety micro-foam, pulled fresh in Gilgit.',
    cutoutSrc: '/images/cutouts/appuccino.webp',
    photoSrc: '/images/appuccino.jpg',
    hasCutout: false,
  },
  {
    id: 'flat-white',
    name: 'Velvet Flat White',
    headline: 'SILKY TEXTURE,\nMOUNTAIN ROAST',
    subline: 'Balanced espresso & steamed milk for quiet work corners.',
    cutoutSrc: '/images/cutouts/flat-white.webp',
    photoSrc: '/images/flat-white.jpg',
    hasCutout: false,
  },
  {
    id: 'iced-americano',
    name: 'Iced Americano',
    headline: 'CRISP GLACIER\nCHILLED PULL',
    subline: 'Bright single-origin espresso poured over crystal ice.',
    cutoutSrc: '/images/cutouts/iced-americano.webp',
    photoSrc: '/images/iced-americano.jpg',
    hasCutout: false,
  },
  {
    id: 'iced-latte',
    name: 'Iced Latte',
    headline: 'PURE JOY IN\nEVERY COLD SIP',
    subline: 'Slow-swirled cold milk & rich espresso for sunny afternoons.',
    cutoutSrc: '/images/cutouts/iced-latte.webp',
    photoSrc: '/images/iced-latte.jpg',
    hasCutout: false,
  },
];
