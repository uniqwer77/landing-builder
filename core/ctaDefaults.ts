import type { CtaBlock } from './types';

export interface CtaButtonColorOption {
  id: string;
  label: string;
  hex: string;
}

export const CTA_BUTTON_COLORS: CtaButtonColorOption[] = [
  { id: 'white', label: 'Белый', hex: '#FFFFFF' },
  { id: 'dark', label: 'Тёмный', hex: '#17171C' },
  { id: 'purple', label: 'Фиолетовый', hex: '#7C3AED' },
  { id: 'blue', label: 'Синий', hex: '#2A6FDB' },
  { id: 'green', label: 'Зелёный', hex: '#1F8A5B' },
  { id: 'coral', label: 'Коралловый', hex: '#FF6A3D' },
  { id: 'rose', label: 'Малиновый', hex: '#E11D63' },
];

export const createCta = (): CtaBlock => ({
  id: crypto.randomUUID(),
  type: 'cta',
  layout: 'band',
  theme: 'accent',
  spacing: 'normal',
  contentWidth: 'normal',
  buttonColor: '',
  content: {
    title: '<p>Готовы начать карьеру в дизайне?</p>',
    subtitle:
      '<p>Бесплатный вводный урок — посмотрите формат и познакомьтесь с наставником.</p>',
    buttonText: '<p>Перейти к бесплатному уроку</p>',
  },
  offsets: {},
  sizes: {},
  hidden: false,
});
