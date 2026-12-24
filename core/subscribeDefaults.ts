import type { SubscribeBlock } from './types';

export interface SubscribeAccentOption {
  id: string;
  label: string;
  hex: string;
}

export const SUBSCRIBE_ACCENT_COLORS: SubscribeAccentOption[] = [
  { id: 'coral', label: 'Коралловый', hex: '#FF6A3D' },
  { id: 'blue', label: 'Синий', hex: '#2A6FDB' },
  { id: 'green', label: 'Зелёный', hex: '#1F8A5B' },
  { id: 'purple', label: 'Фиолетовый', hex: '#7C3AED' },
  { id: 'rose', label: 'Малиновый', hex: '#E11D63' },
  { id: 'teal', label: 'Бирюзовый', hex: '#0EA5A5' },
];

export const createSubscribe = (): SubscribeBlock => ({
  id: crypto.randomUUID(),
  type: 'subscribe',
  layout: 'band',
  bandTone: 'accent',
  theme: 'dark',
  spacing: 'normal',
  contentWidth: 'normal',
  accentColor: '',
  placeholder: 'Ваш email',
  content: {
    title: '<p>Подпишитесь на новости школы</p>',
    description:
      '<p>Раз в месяц: новые курсы, бесплатные уроки и скидки для подписчиков.</p>',
    buttonText: '<p>Подписаться</p>',
    note: '<p>Без спама. Отписаться можно в один клик.</p>',
  },
  offsets: {},
  sizes: {},
  hidden: false,
});
