import type { BonusesBlock, BonusItem } from './types';

export interface BonusesAccentOption {
  id: string;
  label: string;
  hex: string;
}

export const BONUSES_ACCENT_COLORS: BonusesAccentOption[] = [
  { id: 'coral', label: 'Коралловый', hex: '#FF6A3D' },
  { id: 'blue', label: 'Синий', hex: '#2A6FDB' },
  { id: 'green', label: 'Зелёный', hex: '#1F8A5B' },
  { id: 'purple', label: 'Фиолетовый', hex: '#7C3AED' },
  { id: 'rose', label: 'Малиновый', hex: '#E11D63' },
  { id: 'teal', label: 'Бирюзовый', hex: '#0EA5A5' },
];

export const createDefaultBonusItems = (): BonusItem[] => [
  {
    id: 'bn-1',
    title: '<p>Доступ к библиотеке уроков</p>',
    description: '<p>200+ записей по всем направлениям на год.</p>',
    value: '<p>9 900 ₽</p>',
  },
  {
    id: 'bn-2',
    title: '<p>Консультация по профориентации</p>',
    description: '<p>Личная встреча с методистом.</p>',
    value: '<p>3 500 ₽</p>',
  },
  {
    id: 'bn-3',
    title: '<p>Мерч школы</p>',
    description: '<p>Футболка и стикерпак первокурсника.</p>',
    value: '<p>1 500 ₽</p>',
  },
];

export const createNewBonusItem = (index?: number): BonusItem => ({
  id: `bn-${crypto.randomUUID().slice(0, 8)}`,
  title: `<p>Новый бонус${index ? ` ${index}` : ''}</p>`,
  description: '<p>Краткое описание бонуса.</p>',
  value: '<p>2 000 ₽</p>',
});

export const createBonuses = (): BonusesBlock => ({
  id: crypto.randomUUID(),
  type: 'bonuses',
  layout: 'cards',
  theme: 'dark',
  spacing: 'normal',
  contentWidth: 'normal',
  accentColor: '',
  content: {
    title: '<p>Бонусы при записи до конца месяца</p>',
    subtitle: '',
    totalLabel: '<p>Ценность бонусов</p>',
    totalSum: '<p>14 900 ₽</p>',
  },
  items: createDefaultBonusItems(),
  offsets: {},
  sizes: {},
  hidden: false,
});
