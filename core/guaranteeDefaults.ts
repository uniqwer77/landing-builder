import type { GuaranteeBlock, GuaranteeItem } from './types';

export interface GuaranteeAccentOption {
  id: string;
  label: string;
  hex: string;
}

export const GUARANTEE_ACCENT_COLORS: GuaranteeAccentOption[] = [
  { id: 'coral', label: 'Коралловый', hex: '#FF6A3D' },
  { id: 'blue', label: 'Синий', hex: '#2A6FDB' },
  { id: 'green', label: 'Зелёный', hex: '#1F8A5B' },
  { id: 'purple', label: 'Фиолетовый', hex: '#7C3AED' },
  { id: 'rose', label: 'Малиновый', hex: '#E11D63' },
  { id: 'teal', label: 'Бирюзовый', hex: '#0EA5A5' },
];

export const createDefaultGuaranteeItems = (): GuaranteeItem[] => [
  { id: 'gu-1', text: 'Возврат в течение 14 дней' },
  { id: 'gu-2', text: 'Без объяснения причин' },
  { id: 'gu-3', text: 'Деньги на карту за 3 дня' },
  { id: 'gu-4', text: 'Можно сменить курс бесплатно' },
];

export const createNewGuaranteeItem = (index: number): GuaranteeItem => ({
  id: `gu-${crypto.randomUUID().slice(0, 8)}`,
  text: `Новое условие ${index}`,
});

export const createGuarantee = (): GuaranteeBlock => ({
  id: crypto.randomUUID(),
  type: 'guarantee',
  layout: 'card',
  theme: 'dark',
  spacing: 'normal',
  contentWidth: 'normal',
  accentColor: '',
  badgeValue: '100%',
  badgeLabel: 'гарантия',
  items: createDefaultGuaranteeItems(),
  content: {
    title: '<p>Вернём деньги, если не понравится</p>',
    description:
      '<p>Если после первых двух занятий ребёнок не захочет продолжать — вернём полную стоимость без вопросов.</p>',
  },
  offsets: {},
  sizes: {},
  hidden: false,
});
