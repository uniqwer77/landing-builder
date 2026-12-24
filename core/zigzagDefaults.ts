import type { ZigzagBlock, ZigzagItem } from './types';

export interface ZigzagAccentOption {
  id: string;
  label: string;
  hex: string;
}

export const ZIGZAG_ACCENT_COLORS: ZigzagAccentOption[] = [
  { id: 'coral', label: 'Коралловый', hex: '#FF6A3D' },
  { id: 'blue', label: 'Синий', hex: '#2A6FDB' },
  { id: 'green', label: 'Зелёный', hex: '#1F8A5B' },
  { id: 'purple', label: 'Фиолетовый', hex: '#7C3AED' },
  { id: 'rose', label: 'Малиновый', hex: '#E11D63' },
  { id: 'teal', label: 'Бирюзовый', hex: '#0EA5A5' },
];

export const createDefaultZigzagItems = (): ZigzagItem[] => [
  {
    id: 'zz-item-1',
    title: '<p>Живые уроки в мини-группах</p>',
    text: '<p>До 8 человек в группе — преподаватель успевает уделить внимание каждому.</p>',
    image: '',
    imagePlaceholder: 'урок',
  },
  {
    id: 'zz-item-2',
    title: '<p>Практика на реальных проектах</p>',
    text: '<p>Каждый модуль заканчивается проектом, который идёт в портфолио.</p>',
    image: '',
    imagePlaceholder: 'проект',
  },
  {
    id: 'zz-item-3',
    title: '<p>Поддержка наставника</p>',
    text: '<p>Вопросы можно задавать в чате 7 дней в неделю — отвечаем в течение часа.</p>',
    image: '',
    imagePlaceholder: 'чат',
  },
];

export const createNewZigzagItem = (index?: number): ZigzagItem => ({
  id: `zz-item-${crypto.randomUUID().slice(0, 8)}`,
  title: `<p>Новый пункт${index ? ` ${index}` : ''}</p>`,
  text: '<p>Короткое описание преимущества или этапа — 1–2 предложения.</p>',
  image: '',
  imagePlaceholder: 'фото',
});

export const createZigzag = (): ZigzagBlock => ({
  id: crypto.randomUUID(),
  type: 'zigzag',
  layout: 'zigzag',
  theme: 'dark',
  spacing: 'normal',
  contentWidth: 'normal',
  accentColor: '',
  content: {
    title: '<p>Как устроено обучение</p>',
    subtitle: '',
  },
  items: createDefaultZigzagItems(),
  offsets: {},
  sizes: {},
  hidden: false,
});
