import type { MarqueeBlock, MarqueeItem } from './types';

export interface MarqueeAccentOption {
  id: string;
  label: string;
  hex: string;
}

export const MARQUEE_MIN_SPEED = 1;
export const MARQUEE_MAX_SPEED = 10;
export const MARQUEE_DEFAULT_SPEED = 3;

export const MARQUEE_ACCENT_COLORS: MarqueeAccentOption[] = [
  { id: 'coral', label: 'Коралловый', hex: '#FF6A3D' },
  { id: 'blue', label: 'Синий', hex: '#2A6FDB' },
  { id: 'green', label: 'Зелёный', hex: '#1F8A5B' },
  { id: 'purple', label: 'Фиолетовый', hex: '#7C3AED' },
  { id: 'rose', label: 'Малиновый', hex: '#E11D63' },
  { id: 'teal', label: 'Бирюзовый', hex: '#0EA5A5' },
];

export function clampMarqueeSpeed(value: unknown): number {
  if (typeof value !== 'number' || !Number.isFinite(value)) {
    return MARQUEE_DEFAULT_SPEED;
  }
  return Math.min(MARQUEE_MAX_SPEED, Math.max(MARQUEE_MIN_SPEED, Math.round(value)));
}

export function createNewMarqueeItem(index: number): MarqueeItem {
  return {
    id: crypto.randomUUID(),
    text: `Новый тезис ${index}`,
  };
}

export const createMarquee = (): MarqueeBlock => ({
  id: crypto.randomUUID(),
  type: 'marquee',
  variant: 'accent',
  theme: 'dark',
  speed: MARQUEE_DEFAULT_SPEED,
  spacing: 'normal',
  contentWidth: 'normal',
  accentColor: '',
  items: [
    { id: crypto.randomUUID(), text: 'Набор открыт' },
    { id: crypto.randomUUID(), text: 'Первый урок бесплатно' },
    { id: crypto.randomUUID(), text: 'Группы до 8 человек' },
    { id: crypto.randomUUID(), text: 'Рассрочка 0%' },
  ],
  offsets: {},
  sizes: {},
  hidden: false,
});
