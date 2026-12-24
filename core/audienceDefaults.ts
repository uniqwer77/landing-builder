import type { AudienceBlock, AudienceItem } from './types';

export interface AudienceAccentOption {
  id: string;
  label: string;
  hex: string;
}

export const AUDIENCE_ACCENT_COLORS: AudienceAccentOption[] = [
  { id: 'coral', label: 'Коралловый', hex: '#FF6A3D' },
  { id: 'blue', label: 'Синий', hex: '#2A6FDB' },
  { id: 'green', label: 'Зелёный', hex: '#1F8A5B' },
  { id: 'purple', label: 'Фиолетовый', hex: '#7C3AED' },
  { id: 'rose', label: 'Малиновый', hex: '#E11D63' },
  { id: 'teal', label: 'Бирюзовый', hex: '#0EA5A5' },
];

export const createDefaultAudienceItems = (): AudienceItem[] => [
  {
    id: 'au-item-1',
    tag: '<p>6–9 лет</p>',
    title: '<p>Младшим школьникам</p>',
    text: '<p>Игровой формат, визуальное программирование и первые проекты.</p>',
    image: '',
  },
  {
    id: 'au-item-2',
    tag: '<p>10–13 лет</p>',
    title: '<p>Средняя школа</p>',
    text: '<p>Python, веб-разработка и дизайн — осознанный выбор направления.</p>',
    image: '',
  },
  {
    id: 'au-item-3',
    tag: '<p>14–17 лет</p>',
    title: '<p>Старшеклассникам</p>',
    text: '<p>Профессиональные навыки, портфолио и подготовка к ЕГЭ по информатике.</p>',
    image: '',
  },
];

export const createNewAudienceItem = (index?: number): AudienceItem => ({
  id: `au-item-${crypto.randomUUID().slice(0, 8)}`,
  tag: `<p>Группа${index ? ` ${index}` : ''}</p>`,
  title: `<p>Новая аудитория${index ? ` ${index}` : ''}</p>`,
  text: '<p>Короткое описание того, кому подойдёт программа и какой результат ждёт.</p>',
  image: '',
});

export const createAudience = (): AudienceBlock => ({
  id: crypto.randomUUID(),
  type: 'audience',
  layout: 'cards',
  theme: 'dark',
  spacing: 'normal',
  contentWidth: 'normal',
  accentColor: '',
  content: {
    title: '<p>Кому подойдёт курс</p>',
    subtitle: '',
  },
  items: createDefaultAudienceItems(),
  offsets: {},
  sizes: {},
  hidden: false,
});
