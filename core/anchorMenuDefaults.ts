import type { AnchorMenuBlock, AnchorMenuItem } from './types';

export interface AnchorMenuAccentOption {
  id: string;
  label: string;
  hex: string;
}

export const ANCHOR_MENU_ACCENT_COLORS: AnchorMenuAccentOption[] = [
  { id: 'coral', label: 'Коралловый', hex: '#FF6A3D' },
  { id: 'blue', label: 'Синий', hex: '#2A6FDB' },
  { id: 'green', label: 'Зелёный', hex: '#1F8A5B' },
  { id: 'purple', label: 'Фиолетовый', hex: '#7C3AED' },
  { id: 'rose', label: 'Малиновый', hex: '#E11D63' },
  { id: 'teal', label: 'Бирюзовый', hex: '#0EA5A5' },
];

export function createNewAnchorMenuItem(index: number): AnchorMenuItem {
  return {
    id: `am-item-${crypto.randomUUID().slice(0, 8)}`,
    label: `Раздел ${index + 1}`,
    href: `#section-${index + 1}`,
  };
}

export const createAnchorMenu = (): AnchorMenuBlock => ({
  id: crypto.randomUUID(),
  type: 'anchorMenu',
  variant: 'text',
  theme: 'dark',
  spacing: 'normal',
  contentWidth: 'normal',
  accentColor: '',
  items: [
    { id: 'am-1', label: 'О курсе', href: '#about' },
    { id: 'am-2', label: 'Программа', href: '#program' },
    { id: 'am-3', label: 'Преподаватели', href: '#teachers' },
    { id: 'am-4', label: 'Цены', href: '#prices' },
    { id: 'am-5', label: 'Отзывы', href: '#reviews' },
  ],
  ctaLabel: 'Записаться',
  ctaHref: '#lead-form',
  sticky: true,
  offsets: {},
  sizes: {},
  hidden: false,
});
