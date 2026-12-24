import type { PromoBlock } from './types';

export interface PromoAccentOption {
  id: string;
  label: string;
  hex: string;
}

export const PROMO_ACCENT_COLORS: PromoAccentOption[] = [
  { id: 'coral', label: 'Коралловый', hex: '#FF6A3D' },
  { id: 'blue', label: 'Синий', hex: '#2A6FDB' },
  { id: 'green', label: 'Зелёный', hex: '#1F8A5B' },
  { id: 'purple', label: 'Фиолетовый', hex: '#7C3AED' },
  { id: 'rose', label: 'Малиновый', hex: '#E11D63' },
  { id: 'teal', label: 'Бирюзовый', hex: '#0EA5A5' },
];

export const createPromo = (): PromoBlock => ({
  id: crypto.randomUUID(),
  type: 'promo',
  layout: 'strip',
  theme: 'dark',
  spacing: 'normal',
  contentWidth: 'normal',
  accentColor: '',
  code: 'START10',
  note: 'Действует для новых учеников на любой курс',
  copyLabel: 'Копировать',
  content: {
    eyebrow: '<p>Только до конца месяца</p>',
    title: '<p>Скидка 10% на первый месяц</p>',
    description: '<p>Назовите промокод менеджеру или введите при оплате на сайте.</p>',
  },
  offsets: {},
  sizes: {},
  hidden: false,
});
