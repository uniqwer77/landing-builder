import type { LocationsBlock, LocationsItem } from './types';

export interface LocationsAccentOption {
  id: string;
  label: string;
  hex: string;
}

export const LOCATIONS_ACCENT_COLORS: LocationsAccentOption[] = [
  { id: 'coral', label: 'Коралловый', hex: '#FF6A3D' },
  { id: 'blue', label: 'Синий', hex: '#2A6FDB' },
  { id: 'green', label: 'Зелёный', hex: '#1F8A5B' },
  { id: 'purple', label: 'Фиолетовый', hex: '#7C3AED' },
  { id: 'rose', label: 'Малиновый', hex: '#E11D63' },
  { id: 'teal', label: 'Бирюзовый', hex: '#0EA5A5' },
];

export const createDefaultLocationsItems = (): LocationsItem[] => [
  {
    id: 'loc-1',
    name: '<p>Центр на Ленина</p>',
    address: '<p>ул. Ленина, 50, 3 этаж</p>',
    phone: '<p>+7 (342) 000-00-00</p>',
    hours: '<p>Пн–Вс 9:00–20:00</p>',
  },
  {
    id: 'loc-2',
    name: '<p>Центр в Мотовилихе</p>',
    address: '<p>ул. Уральская, 95</p>',
    phone: '<p>+7 (342) 000-00-01</p>',
    hours: '<p>Пн–Вс 9:00–20:00</p>',
  },
  {
    id: 'loc-3',
    name: '<p>Центр в Закамске</p>',
    address: '<p>ул. Маршала Рыбалко, 84</p>',
    phone: '<p>+7 (342) 000-00-02</p>',
    hours: '<p>Пн–Вс 10:00–19:00</p>',
  },
];

export const createNewLocationItem = (index?: number): LocationsItem => ({
  id: `loc-${crypto.randomUUID().slice(0, 8)}`,
  name: `<p>Новый центр${index ? ` ${index}` : ''}</p>`,
  address: '<p>ул. Примерная, 1</p>',
  phone: '<p>+7 (342) 000-00-00</p>',
  hours: '<p>Пн–Вс 9:00–20:00</p>',
});

export const createLocations = (): LocationsBlock => ({
  id: crypto.randomUUID(),
  type: 'locations',
  layout: 'right',
  theme: 'dark',
  spacing: 'normal',
  contentWidth: 'normal',
  accentColor: '',
  mapUrl: '',
  mapImage: '',
  content: {
    eyebrow: '<p>Где мы находимся</p>',
    title: '<p>Наши центры</p>',
    subtitle: '<p>Приходите на бесплатное пробное занятие в удобную точку</p>',
  },
  items: createDefaultLocationsItems(),
  offsets: {},
  sizes: {},
  hidden: false,
});
