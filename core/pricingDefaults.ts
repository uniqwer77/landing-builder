import type { PricingBlock, PricingPackage, PricingStat } from './types';

export interface PricingAccentOption {
  id: string;
  label: string;
  hex: string;
}

export const PRICING_ACCENT_COLORS: PricingAccentOption[] = [
  { id: 'coral', label: 'Коралловый', hex: '#FF6A3D' },
  { id: 'blue', label: 'Синий', hex: '#2A6FDB' },
  { id: 'green', label: 'Зелёный', hex: '#1F8A5B' },
  { id: 'purple', label: 'Фиолетовый', hex: '#7C3AED' },
  { id: 'rose', label: 'Малиновый', hex: '#E11D63' },
  { id: 'teal', label: 'Бирюзовый', hex: '#0EA5A5' },
];

export const createDefaultPricingStats = (): PricingStat[] => [
  { id: 'total', label: 'Всего', value: '36 занятий' },
  { id: 'duration', label: 'Длительность', value: 'урок 90 минут' },
  { id: 'monthly', label: 'В месяц', value: '4 занятия' },
];

export const createDefaultPricingPackages = (): PricingPackage[] => [
  {
    id: 'pkg-1',
    name: '4 занятия',
    price: '5 600 ₽',
    oldPrice: '6 000 ₽',
    discount: '-7%',
    note: 'Попробовать формат',
    featured: false,
  },
  {
    id: 'pkg-2',
    name: '18 занятий',
    price: '22 680 ₽',
    oldPrice: '27 000 ₽',
    discount: '-19%',
    note: 'Полугодие обучения',
    featured: true,
  },
  {
    id: 'pkg-3',
    name: '36 занятий',
    price: '42 840 ₽',
    oldPrice: '54 000 ₽',
    discount: '-26%',
    note: 'Весь учебный год',
    featured: false,
  },
];

export const createNewPricingPackage = (): PricingPackage => ({
  id: `pkg-${crypto.randomUUID().slice(0, 8)}`,
  name: 'Новый пакет',
  price: '0 ₽',
  oldPrice: '',
  discount: '',
  note: '',
  featured: false,
});

export const createPricing = (): PricingBlock => ({
  id: crypto.randomUUID(),
  type: 'pricing',
  theme: 'light',
  spacing: 'normal',
  contentWidth: 'normal',
  accentColor: '',
  showStats: true,
  content: {
    eyebrow: '<p>Тарифы</p>',
    title: '<p>Стоимость обучения</p>',
    subtitle: '<p>Чем больше занятий в пакете — тем ниже цена за один урок</p>',
    buttonText: '<p>Оставить заявку</p>',
    buttonNote: '<p>Доступна рассрочка 0% и скидка для второго ребёнка в семье</p>',
  },
  stats: createDefaultPricingStats(),
  packages: createDefaultPricingPackages(),
  offsets: {},
  sizes: {},
  hidden: false,
});
