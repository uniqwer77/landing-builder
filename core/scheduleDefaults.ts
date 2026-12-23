import type { ScheduleBlock, ScheduleItem } from './types';

export interface ScheduleAccentOption {
  id: string;
  label: string;
  hex: string;
}

export const SCHEDULE_ACCENT_COLORS: ScheduleAccentOption[] = [
  { id: 'coral', label: 'Коралловый', hex: '#FF6A3D' },
  { id: 'blue', label: 'Синий', hex: '#2A6FDB' },
  { id: 'green', label: 'Зелёный', hex: '#1F8A5B' },
  { id: 'purple', label: 'Фиолетовый', hex: '#7C3AED' },
  { id: 'rose', label: 'Малиновый', hex: '#E11D63' },
  { id: 'teal', label: 'Бирюзовый', hex: '#0EA5A5' },
];

export const createDefaultScheduleItems = (): ScheduleItem[] => [
  {
    id: 'sc-item-1',
    time: '<p>11:00</p>',
    title: '<p>Регистрация и кофе</p>',
    description: '',
    tag: '',
  },
  {
    id: 'sc-item-2',
    time: '<p>11:30</p>',
    title: '<p>Экскурсия по школе</p>',
    description: '<p>Покажем классы, оборудование и работы учеников.</p>',
    tag: '',
  },
  {
    id: 'sc-item-3',
    time: '<p>12:00</p>',
    title: '<p>Пробный урок</p>',
    description: '<p>Дети пишут первую программу, родители — на лекции о профориентации.</p>',
    tag: '<p>Для детей</p>',
  },
  {
    id: 'sc-item-4',
    time: '<p>13:00</p>',
    title: '<p>Ответы на вопросы</p>',
    description: '',
    tag: '',
  },
];

export const createNewScheduleItem = (index?: number): ScheduleItem => ({
  id: `sc-item-${crypto.randomUUID().slice(0, 8)}`,
  time: `<p>${13 + (index ? Math.max(0, index - 4) : 1)}:30</p>`,
  title: `<p>Новый пункт${index ? ` ${index}` : ''}</p>`,
  description: '<p>Краткое описание события или активности.</p>',
  tag: '',
});

export const createSchedule = (): ScheduleBlock => ({
  id: crypto.randomUUID(),
  type: 'schedule',
  layout: 'timeline',
  theme: 'dark',
  spacing: 'normal',
  contentWidth: 'normal',
  accentColor: '',
  content: {
    title: '<p>Программа дня открытых дверей</p>',
    subtitle: '',
  },
  items: createDefaultScheduleItems(),
  offsets: {},
  sizes: {},
  hidden: false,
});
