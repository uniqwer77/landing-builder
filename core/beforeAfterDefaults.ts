import type { BeforeAfterBlock, BeforeAfterItem } from './types';

export interface BeforeAfterAccentOption {
  id: string;
  label: string;
  hex: string;
}

export const BEFORE_AFTER_ACCENT_COLORS: BeforeAfterAccentOption[] = [
  { id: 'coral', label: 'Коралловый', hex: '#FF6A3D' },
  { id: 'blue', label: 'Синий', hex: '#2A6FDB' },
  { id: 'green', label: 'Зелёный', hex: '#1F8A5B' },
  { id: 'purple', label: 'Фиолетовый', hex: '#7C3AED' },
  { id: 'rose', label: 'Малиновый', hex: '#E11D63' },
  { id: 'teal', label: 'Бирюзовый', hex: '#0EA5A5' },
];

export const createDefaultBeforeAfterLeftItems = (): BeforeAfterItem[] => [
  {
    id: 'ba-left-1',
    text: '<p>Часы в играх и соцсетях без цели</p>',
  },
  {
    id: 'ba-left-2',
    text: '<p>Нет понимания, кем хочет стать</p>',
  },
  {
    id: 'ba-left-3',
    text: '<p>Боится ошибок и сложных задач</p>',
  },
];

export const createDefaultBeforeAfterRightItems = (): BeforeAfterItem[] => [
  {
    id: 'ba-right-1',
    text: '<p>Создаёт свои игры и приложения</p>',
  },
  {
    id: 'ba-right-2',
    text: '<p>Выбрал направление и строит план</p>',
  },
  {
    id: 'ba-right-3',
    text: '<p>Уверенно решает задачи и защищает проекты</p>',
  },
];

export const createNewBeforeAfterItem = (
  side: 'left' | 'right',
  index?: number,
): BeforeAfterItem => ({
  id: `ba-${side}-${crypto.randomUUID().slice(0, 8)}`,
  text:
    side === 'left'
      ? `<p>Новый пункт «До»${index ? ` ${index}` : ''}</p>`
      : `<p>Новый пункт «После»${index ? ` ${index}` : ''}</p>`,
});

export const createBeforeAfter = (): BeforeAfterBlock => ({
  id: crypto.randomUUID(),
  type: 'beforeAfter',
  layout: 'columns',
  theme: 'dark',
  spacing: 'normal',
  contentWidth: 'normal',
  accentColor: '',
  content: {
    title: '<p>Что меняется после курса</p>',
    subtitle: '',
    leftTitle: '<p>До</p>',
    rightTitle: '<p>После</p>',
  },
  leftItems: createDefaultBeforeAfterLeftItems(),
  rightItems: createDefaultBeforeAfterRightItems(),
  offsets: {},
  sizes: {},
  hidden: false,
});
