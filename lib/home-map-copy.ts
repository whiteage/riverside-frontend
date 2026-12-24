import type { Locale } from './locales';

type MapCopy = {
  pageTitle: string;
  pageDescription: string;
  imageAlt: string;
  pinsLabel: string;
};

export const resortMapPath = '/map/';

export const homeMapCopy: Record<Locale, MapCopy> = {
  ru: {
    pageTitle: 'Карта RiverSide',
    pageDescription: 'Интерактивная карта территории RiverSide в Калининграде. Найдите отель, бассейны, Суворовскую баню и причал.',
    imageAlt: 'Территория RiverSide с высоты',
    pinsLabel: 'Объекты на карте',
  },
  en: {
    pageTitle: 'RiverSide map',
    pageDescription: 'Explore the RiverSide grounds in Kaliningrad and locate the hotel, pools, Suvorov Bathhouse and pier.',
    imageAlt: 'Aerial view of RiverSide',
    pinsLabel: 'Places on the map',
  },
  de: {
    pageTitle: 'RiverSide-Lageplan',
    pageDescription: 'Interaktiver Lageplan von RiverSide in Kaliningrad mit Hotel, Pools, Suworow-Badehaus und Anleger.',
    imageAlt: 'Luftaufnahme von RiverSide',
    pinsLabel: 'Orte auf der Karte',
  },
  zh: {
    pageTitle: 'RiverSide 地图',
    pageDescription: '探索加里宁格勒 RiverSide 园区的互动地图，查找酒店、泳池、苏沃洛夫浴场和码头。',
    imageAlt: 'RiverSide 度假区鸟瞰图',
    pinsLabel: '地图上的地点',
  },
};
