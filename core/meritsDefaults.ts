import type { MeritsBlock, MeritsIconId, MeritsItem, MeritsLogo } from './types';

export interface MeritsAccentOption {
  id: string;
  label: string;
  hex: string;
}

export const MERITS_ACCENT_COLORS: MeritsAccentOption[] = [
  { id: 'coral', label: 'Коралловый', hex: '#FF6A3D' },
  { id: 'blue', label: 'Синий', hex: '#2A6FDB' },
  { id: 'green', label: 'Зелёный', hex: '#1F8A5B' },
  { id: 'purple', label: 'Фиолетовый', hex: '#7C3AED' },
  { id: 'rose', label: 'Малиновый', hex: '#E11D63' },
  { id: 'teal', label: 'Бирюзовый', hex: '#0EA5A5' },
];

export const MERITS_ICONS: { id: MeritsIconId; label: string }[] = [
  { id: 'award', label: 'Медаль' },
  { id: 'shield', label: 'Щит' },
  { id: 'trophy', label: 'Кубок' },
  { id: 'star', label: 'Звезда' },
  { id: 'zap', label: 'Молния' },
  { id: 'check', label: 'Галочка' },
  { id: 'rocket', label: 'Ракета' },
  { id: 'cap', label: 'Образование' },
];

export const createDefaultMeritsItems = (): MeritsItem[] => [
  {
    id: 'merit-1',
    icon: 'award',
    heading: '',
    text: '<p>Мы в списке инновационных продуктов Сколково</p>',
  },
  {
    id: 'merit-2',
    icon: 'shield',
    heading: '',
    text: '<p>Работаем по образовательной лицензии</p>',
  },
  {
    id: 'merit-3',
    icon: 'trophy',
    heading: '',
    text: '<p>Первое место в номинации Python Middle в EDUGAMES URAL 2025 и 2024</p>',
  },
];

export const createNewMeritsItem = (): MeritsItem => ({
  id: `merit-${crypto.randomUUID().slice(0, 8)}`,
  icon: 'star',
  heading: '',
  text: '<p>Новое достижение или регалия</p>',
});

export const createDefaultMeritsLogos = (): MeritsLogo[] => [
  { id: 'logo-1', name: 'Альфа', image: '' },
  { id: 'logo-2', name: 'VK', image: '' },
  { id: 'logo-3', name: 'Газпром', image: '' },
  { id: 'logo-4', name: 'Яндекс', image: '' },
  { id: 'logo-5', name: 'OZON', image: '' },
  { id: 'logo-6', name: 'Система', image: '' },
  { id: 'logo-7', name: 'IQ Option', image: '' },
];

export const createNewMeritsLogo = (): MeritsLogo => ({
  id: `logo-${crypto.randomUUID().slice(0, 8)}`,
  name: 'Компания',
  image: '',
});

export const createMerits = (): MeritsBlock => ({
  id: crypto.randomUUID(),
  type: 'merits',
  theme: 'dark',
  cardStyle: 'cards',
  iconStyle: 'tint',
  titlePosition: 'left',
  spacing: 'normal',
  contentWidth: 'normal',
  accentColor: '',
  showLogos: true,
  content: {
    title: '<p>Кстати</p>',
    subtitle: '',
    logosLabel: '<p>Учим детей сотрудников компаний</p>',
  },
  items: createDefaultMeritsItems(),
  logos: createDefaultMeritsLogos(),
  offsets: {},
  sizes: {},
  hidden: false,
});
