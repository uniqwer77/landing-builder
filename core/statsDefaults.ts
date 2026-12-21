import type { StatsBlock, StatsMetric } from './types';

export interface StatsAccentOption {
  id: string;
  label: string;
  hex: string;
}

export const STATS_ACCENT_COLORS: StatsAccentOption[] = [
  { id: 'coral', label: 'Коралловый', hex: '#FF6A3D' },
  { id: 'blue', label: 'Синий', hex: '#2A6FDB' },
  { id: 'green', label: 'Зелёный', hex: '#1F8A5B' },
  { id: 'purple', label: 'Фиолетовый', hex: '#7C3AED' },
  { id: 'rose', label: 'Малиновый', hex: '#E11D63' },
  { id: 'teal', label: 'Бирюзовый', hex: '#0EA5A5' },
];

export const createDefaultStatsMetrics = (): StatsMetric[] => [
  {
    id: 'metric-1',
    value: '<p>10</p>',
    suffix: '<p>лет</p>',
    label: '<p>учим детей программировать</p>',
  },
  {
    id: 'metric-2',
    value: '<p>150</p>',
    suffix: '<p>тыс.</p>',
    label: '<p>выпускников по всей стране</p>',
  },
  {
    id: 'metric-3',
    value: '<p>92</p>',
    suffix: '<p>%</p>',
    label: '<p>учеников продолжают обучение</p>',
  },
  {
    id: 'metric-4',
    value: '<p>4.9</p>',
    suffix: '',
    label: '<p>средняя оценка на картах</p>',
  },
];

export const createNewStatsMetric = (): StatsMetric => ({
  id: `metric-${crypto.randomUUID().slice(0, 8)}`,
  value: '<p>100</p>',
  suffix: '<p>+</p>',
  label: '<p>Новая метрика</p>',
});

export const createStats = (): StatsBlock => ({
  id: crypto.randomUUID(),
  type: 'stats',
  theme: 'accent',
  spacing: 'normal',
  contentWidth: 'normal',
  accentColor: '',
  content: {
    title: '<p>Школа в цифрах</p>',
    subtitle: '',
  },
  metrics: createDefaultStatsMetrics(),
  offsets: {},
  sizes: {},
  hidden: false,
});
