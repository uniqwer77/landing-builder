import type { CardsGridBlock, CardsGridItem } from './types';

export interface CardsGridAccentOption {
  id: string;
  label: string;
  hex: string;
}

export const CARDS_GRID_ACCENT_COLORS: CardsGridAccentOption[] = [
  { id: 'coral', label: 'Коралловый', hex: '#FF6A3D' },
  { id: 'blue', label: 'Синий', hex: '#2A6FDB' },
  { id: 'green', label: 'Зелёный', hex: '#1F8A5B' },
  { id: 'purple', label: 'Фиолетовый', hex: '#7C3AED' },
  { id: 'rose', label: 'Малиновый', hex: '#E11D63' },
  { id: 'teal', label: 'Бирюзовый', hex: '#0EA5A5' },
];

export const createDefaultCardsGridItems = (): CardsGridItem[] => [
  {
    id: 'cg-card-1',
    title: '<p>Быстрый старт</p>',
    text: '<p>Первый результат уже на втором занятии.</p>',
    icon: 'bolt',
    image: '',
  },
  {
    id: 'cg-card-2',
    title: '<p>Гарантия</p>',
    text: '<p>Вернём деньги, если не подойдёт после первого месяца.</p>',
    icon: 'shield',
    image: '',
  },
  {
    id: 'cg-card-3',
    title: '<p>Портфолио</p>',
    text: '<p>3 законченных проекта к концу курса.</p>',
    icon: 'briefcase',
    image: '',
  },
];

export const createNewCardsGridItem = (index?: number): CardsGridItem => ({
  id: `cg-card-${crypto.randomUUID().slice(0, 8)}`,
  title: `<p>Карточка${index ? ` ${index}` : ''}</p>`,
  text: '<p>Короткое описание преимущества или результата в 1–2 предложения.</p>',
  icon: 'star',
  image: '',
});

export const createCardsGrid = (): CardsGridBlock => ({
  id: crypto.randomUUID(),
  type: 'cardsGrid',
  layout: 'icon',
  columns: 3,
  theme: 'dark',
  spacing: 'normal',
  contentWidth: 'normal',
  accentColor: '',
  content: {
    title: '<p>Что вы получите</p>',
    subtitle: '',
  },
  items: createDefaultCardsGridItems(),
  offsets: {},
  sizes: {},
  hidden: false,
});
