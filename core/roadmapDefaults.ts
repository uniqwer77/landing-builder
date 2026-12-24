import type { RoadmapBlock, RoadmapItem } from './types';

export interface RoadmapAccentOption {
  id: string;
  label: string;
  hex: string;
}

export const ROADMAP_ACCENT_COLORS: RoadmapAccentOption[] = [
  { id: 'coral', label: 'Коралловый', hex: '#FF6A3D' },
  { id: 'blue', label: 'Синий', hex: '#2A6FDB' },
  { id: 'green', label: 'Зелёный', hex: '#1F8A5B' },
  { id: 'purple', label: 'Фиолетовый', hex: '#7C3AED' },
  { id: 'rose', label: 'Малиновый', hex: '#E11D63' },
  { id: 'teal', label: 'Бирюзовый', hex: '#0EA5A5' },
];

export const createDefaultRoadmapItems = (): RoadmapItem[] => [
  {
    id: 'rm-1',
    period: 'Месяц 1–2',
    title: 'Основы',
    description: 'Инструменты, первые проекты, привычка к ритму.',
  },
  {
    id: 'rm-2',
    period: 'Месяц 3–5',
    title: 'Практика',
    description: 'Командные проекты, разбор ошибок, обратная связь.',
  },
  {
    id: 'rm-3',
    period: 'Месяц 6–8',
    title: 'Свой проект',
    description: 'Идея, прототип, защита перед группой.',
  },
  {
    id: 'rm-4',
    period: 'Месяц 9',
    title: 'Выпуск',
    description: 'Портфолио, сертификат, рекомендации.',
  },
];

export const createNewRoadmapItem = (index: number): RoadmapItem => ({
  id: `rm-${crypto.randomUUID().slice(0, 8)}`,
  period: `Этап ${index}`,
  title: 'Новый этап',
  description: 'Краткое описание результата и активностей этого этапа.',
});

export const createRoadmap = (): RoadmapBlock => ({
  id: crypto.randomUUID(),
  type: 'roadmap',
  layout: 'horizontal',
  theme: 'dark',
  spacing: 'normal',
  contentWidth: 'normal',
  accentColor: '',
  items: createDefaultRoadmapItems(),
  content: {
    title: '<p>Как будет проходить год</p>',
    subtitle: '',
  },
  offsets: {},
  sizes: {},
  hidden: false,
});
