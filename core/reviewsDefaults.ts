import type { ReviewsBlock, ReviewsItem } from './types';

export const createDefaultReviewsItems = (): ReviewsItem[] => [
  {
    id: 'rev-1',
    name: '<p>Алина Ковалёва</p>',
    role: '<p>учится на курсе дизайна</p>',
    text: '<p>Пришла без опыта, через 5 месяцев — оффер. Наставник буквально вёл за руку, но при этом заставлял думать самой.</p>',
    sourceLabel: '<p>Яндекс Карты</p>',
    sourceUrl: 'https://yandex.ru/maps',
  },
  {
    id: 'rev-2',
    name: '<p>Дмитрий Орлов</p>',
    role: '<p>родитель ученика</p>',
    text: '<p>Лучшее — это практика. К концу курса ребёнок собрал портфолио из трёх проектов.</p>',
    sourceLabel: '<p>2ГИС</p>',
    sourceUrl: 'https://2gis.ru',
  },
  {
    id: 'rev-3',
    name: '<p>Марина Зак</p>',
    role: '<p>родитель ученика</p>',
    text: '<p>Структура курса не даёт расслабиться, но это и держит в тонусе. Ребёнок в восторге.</p>',
    sourceLabel: '<p>Яндекс Карты</p>',
    sourceUrl: 'https://yandex.ru/maps',
  },
];

export const createNewReviewItem = (): ReviewsItem => ({
  id: `rev-${crypto.randomUUID().slice(0, 8)}`,
  name: '<p>Новый автор</p>',
  role: '<p>выпускник курса</p>',
  text: '<p>Поделитесь впечатлениями о курсе, наставниках и полученных результатах.</p>',
  sourceLabel: '<p>Яндекс Карты</p>',
  sourceUrl: 'https://yandex.ru/maps',
});

export const createReviews = (): ReviewsBlock => ({
  id: crypto.randomUUID(),
  type: 'reviews',
  layout: 'grid3',
  theme: 'dark',
  spacing: 'normal',
  contentWidth: 'normal',
  content: {
    eyebrow: '<p>Отзывы</p>',
    title: '<p>Что говорят выпускники</p>',
    subtitle: '<p>4.9 из 5 — средняя оценка курса за 2025 год</p>',
  },
  items: createDefaultReviewsItems(),
  offsets: {},
  sizes: {},
  hidden: false,
});
