import type { TextPhotoBlock, TextPhotoFact } from './types';

export interface TextPhotoAccentOption {
  id: string;
  label: string;
  hex: string;
}

export const TEXT_PHOTO_ACCENT_COLORS: TextPhotoAccentOption[] = [
  { id: 'coral', label: 'Коралловый', hex: '#FF6A3D' },
  { id: 'blue', label: 'Синий', hex: '#2A6FDB' },
  { id: 'green', label: 'Зелёный', hex: '#1F8A5B' },
  { id: 'purple', label: 'Фиолетовый', hex: '#7C3AED' },
  { id: 'rose', label: 'Малиновый', hex: '#E11D63' },
  { id: 'teal', label: 'Бирюзовый', hex: '#0EA5A5' },
];

export const createDefaultTextPhotoFacts = (): TextPhotoFact[] => [
  {
    id: 'tp-fact-1',
    value: '<p>9 лет</p>',
    label: '<p>на рынке</p>',
  },
  {
    id: 'tp-fact-2',
    value: '<p>12 000+</p>',
    label: '<p>выпускников</p>',
  },
  {
    id: 'tp-fact-3',
    value: '<p>4.9</p>',
    label: '<p>средняя оценка</p>',
  },
];

export const createNewTextPhotoFact = (index?: number): TextPhotoFact => ({
  id: `tp-fact-${crypto.randomUUID().slice(0, 8)}`,
  value: `<p>${index ? `${index * 10}+` : '100+'}</p>`,
  label: '<p>новый факт</p>',
});

export const createTextPhoto = (): TextPhotoBlock => ({
  id: crypto.randomUUID(),
  type: 'textPhoto',
  layout: 'right',
  theme: 'dark',
  spacing: 'normal',
  contentWidth: 'normal',
  accentColor: '',
  image: '',
  imagePlaceholder: 'фото школы',
  content: {
    eyebrow: '<p>О школе</p>',
    title: '<p>Учим детей думать, а не зубрить</p>',
    description:
      '<p>С 2016 года мы выпустили больше 12 000 учеников. Преподаватели — практикующие разработчики и дизайнеры, программа обновляется каждый семестр.</p>',
    buttonText: '<p>Узнать больше</p>',
  },
  facts: createDefaultTextPhotoFacts(),
  offsets: {},
  sizes: {},
  hidden: false,
});
