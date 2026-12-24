import type { RatingItem, RatingsBlock } from './types';

export interface RatingsAccentOption {
  id: string;
  label: string;
  hex: string;
}

export const RATINGS_ACCENT_COLORS: RatingsAccentOption[] = [
  { id: 'coral', label: 'Коралловый', hex: '#FF6A3D' },
  { id: 'blue', label: 'Синий', hex: '#2A6FDB' },
  { id: 'green', label: 'Зелёный', hex: '#1F8A5B' },
  { id: 'purple', label: 'Фиолетовый', hex: '#7C3AED' },
  { id: 'rose', label: 'Малиновый', hex: '#E11D63' },
  { id: 'teal', label: 'Бирюзовый', hex: '#0EA5A5' },
];

export const createDefaultRatingItems = (): RatingItem[] => [
  {
    id: 'rt-1',
    platform: 'Яндекс Карты',
    rating: '4.9',
    reviewsCount: '312 отзывов',
    url: '',
  },
  {
    id: 'rt-2',
    platform: '2ГИС',
    rating: '4.8',
    reviewsCount: '148 отзывов',
    url: '',
  },
  {
    id: 'rt-3',
    platform: 'Google',
    rating: '5.0',
    reviewsCount: '96 отзывов',
    url: '',
  },
];

export const createNewRatingItem = (index: number): RatingItem => ({
  id: `rt-${crypto.randomUUID().slice(0, 8)}`,
  platform: `Площадка ${index}`,
  rating: '5.0',
  reviewsCount: '42 отзыва',
  url: '',
});

export const createRatings = (): RatingsBlock => ({
  id: crypto.randomUUID(),
  type: 'ratings',
  layout: 'row',
  theme: 'dark',
  spacing: 'normal',
  contentWidth: 'normal',
  accentColor: '',
  items: createDefaultRatingItems(),
  content: {
    title: '<p>Нам доверяют</p>',
    subtitle: '',
  },
  offsets: {},
  sizes: {},
  hidden: false,
});
