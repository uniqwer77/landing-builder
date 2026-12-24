import type { PromoBarBlock } from './types';

export interface PromoBarAccentOption {
  id: string;
  label: string;
  hex: string;
}

export const PROMO_BAR_ACCENT_COLORS: PromoBarAccentOption[] = [
  { id: 'coral', label: 'Коралловый', hex: '#FF6A3D' },
  { id: 'blue', label: 'Синий', hex: '#2A6FDB' },
  { id: 'green', label: 'Зелёный', hex: '#1F8A5B' },
  { id: 'purple', label: 'Фиолетовый', hex: '#7C3AED' },
  { id: 'rose', label: 'Малиновый', hex: '#E11D63' },
  { id: 'teal', label: 'Бирюзовый', hex: '#0EA5A5' },
];

export const createPromoBar = (): PromoBarBlock => ({
  id: crypto.randomUUID(),
  type: 'promoBar',
  variant: 'accent',
  theme: 'dark',
  spacing: 'normal',
  contentWidth: 'normal',
  accentColor: '',
  badge: '',
  ctaLabel: 'Записаться',
  ctaUrl: '#',
  dismissible: true,
  content: {
    text: '<p>Набор в осенние группы открыт — первый урок бесплатно</p>',
  },
  offsets: {},
  sizes: {},
  hidden: false,
});
