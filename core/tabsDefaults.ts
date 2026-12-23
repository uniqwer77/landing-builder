import type { TabsBlock, TabsItem } from './types';

export interface TabsAccentOption {
  id: string;
  label: string;
  hex: string;
}

export const TABS_ACCENT_COLORS: TabsAccentOption[] = [
  { id: 'coral', label: 'Коралловый', hex: '#FF6A3D' },
  { id: 'blue', label: 'Синий', hex: '#2A6FDB' },
  { id: 'green', label: 'Зелёный', hex: '#1F8A5B' },
  { id: 'purple', label: 'Фиолетовый', hex: '#7C3AED' },
  { id: 'rose', label: 'Малиновый', hex: '#E11D63' },
  { id: 'teal', label: 'Бирюзовый', hex: '#0EA5A5' },
];

export const createDefaultTabsItems = (): TabsItem[] => [
  {
    id: 'tb-item-1',
    label: 'Старт',
    title: '<p>Основы и первые проекты</p>',
    text: '<p>Знакомимся с инструментами, делаем первые работы и привыкаем к ритму занятий.</p>',
    image: '',
    imagePlaceholder: 'иллюстрация',
  },
  {
    id: 'tb-item-2',
    label: 'Базовый',
    title: '<p>Уверенная практика и портфолио</p>',
    text: '<p>Разбираем реальные задачи, работаем с обратной связью наставника и собираем первые кейсы.</p>',
    image: '',
    imagePlaceholder: 'иллюстрация',
  },
  {
    id: 'tb-item-3',
    label: 'Pro',
    title: '<p>Сложные проекты и защита работы</p>',
    text: '<p>Проектируем полноценный продукт от идеи до презентации и готовимся к реальным проектам.</p>',
    image: '',
    imagePlaceholder: 'иллюстрация',
  },
];

export const createNewTabsItem = (index?: number): TabsItem => ({
  id: `tb-item-${crypto.randomUUID().slice(0, 8)}`,
  label: `Вкладка${index ? ` ${index}` : ''}`,
  title: `<p>Заголовок вкладки${index ? ` ${index}` : ''}</p>`,
  text: '<p>Короткое описание содержания вкладки — 1–2 предложения.</p>',
  image: '',
  imagePlaceholder: 'иллюстрация',
});

export const createTabs = (): TabsBlock => ({
  id: crypto.randomUUID(),
  type: 'tabs',
  layout: 'top',
  theme: 'dark',
  spacing: 'normal',
  contentWidth: 'normal',
  showImage: true,
  accentColor: '',
  content: {
    title: '<p>Программа по уровням</p>',
  },
  items: createDefaultTabsItems(),
  offsets: {},
  sizes: {},
  hidden: false,
});
