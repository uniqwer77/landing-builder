import type { ArticlesBlock, ArticlesItem } from './types';

export interface ArticlesAccentOption {
  id: string;
  label: string;
  hex: string;
}

export const ARTICLES_ACCENT_COLORS: ArticlesAccentOption[] = [
  { id: 'coral', label: 'Коралловый', hex: '#FF6A3D' },
  { id: 'blue', label: 'Синий', hex: '#2A6FDB' },
  { id: 'green', label: 'Зелёный', hex: '#1F8A5B' },
  { id: 'purple', label: 'Фиолетовый', hex: '#7C3AED' },
  { id: 'rose', label: 'Малиновый', hex: '#E11D63' },
  { id: 'teal', label: 'Бирюзовый', hex: '#0EA5A5' },
];

export const createDefaultArticlesItems = (): ArticlesItem[] => [
  {
    id: 'ar-1',
    title: 'Как понять, что ребёнку подойдёт программирование',
    excerpt: '5 признаков и простой тест на 10 минут.',
    category: 'Профориентация',
    date: '28 сен 2026',
    image: '',
    href: '',
  },
  {
    id: 'ar-2',
    title: 'Онлайн или очно: что выбрать в 2026 году',
    excerpt: 'Сравниваем форматы по результатам наших учеников.',
    category: 'Обучение',
    date: '15 сен 2026',
    image: '',
    href: '',
  },
  {
    id: 'ar-3',
    title: 'Выпускник школы попал в финал олимпиады',
    excerpt: 'История Миши, который начал с Scratch.',
    category: 'Истории',
    date: '2 сен 2026',
    image: '',
    href: '',
  },
];

export const createNewArticlesItem = (index: number): ArticlesItem => ({
  id: `ar-${crypto.randomUUID().slice(0, 8)}`,
  title: `Новая статья ${index}`,
  excerpt: 'Краткий анонс статьи в одну или две строки.',
  category: 'Новости',
  date: 'Сегодня',
  image: '',
  href: '',
});

export const createArticles = (): ArticlesBlock => ({
  id: crypto.randomUUID(),
  type: 'articles',
  layout: 'cards',
  theme: 'dark',
  spacing: 'normal',
  contentWidth: 'normal',
  accentColor: '',
  items: createDefaultArticlesItems(),
  content: {
    title: '<p>Полезное для родителей</p>',
    subtitle: '',
  },
  offsets: {},
  sizes: {},
  hidden: false,
});
