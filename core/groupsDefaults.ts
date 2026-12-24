import type { GroupItem, GroupsBlock } from './types';

export interface GroupsAccentOption {
  id: string;
  label: string;
  hex: string;
}

export const GROUPS_ACCENT_COLORS: GroupsAccentOption[] = [
  { id: 'coral', label: 'Коралловый', hex: '#FF6A3D' },
  { id: 'blue', label: 'Синий', hex: '#2A6FDB' },
  { id: 'green', label: 'Зелёный', hex: '#1F8A5B' },
  { id: 'purple', label: 'Фиолетовый', hex: '#7C3AED' },
  { id: 'rose', label: 'Малиновый', hex: '#E11D63' },
  { id: 'teal', label: 'Бирюзовый', hex: '#0EA5A5' },
];

export const LOW_SEATS_THRESHOLD = 3;

export const createDefaultGroupItems = (): GroupItem[] => [
  {
    id: 'gp-1',
    name: 'Python Start',
    age: '12–13 лет',
    start: '7 октября',
    days: 'Пн · Ср',
    time: '17:00–18:30',
    seats: 3,
    price: '5 600 ₽/мес',
  },
  {
    id: 'gp-2',
    name: 'Создание сайтов',
    age: '11–13 лет',
    start: '8 октября',
    days: 'Вт · Чт',
    time: '16:00–17:30',
    seats: 6,
    price: '5 600 ₽/мес',
  },
  {
    id: 'gp-3',
    name: 'Видеоблогинг',
    age: '9–11 лет',
    start: '12 октября',
    days: 'Сб',
    time: '11:00–13:00',
    seats: 2,
    price: '7 000 ₽/мес',
  },
];

export const createNewGroupItem = (index: number): GroupItem => ({
  id: `gp-${crypto.randomUUID().slice(0, 8)}`,
  name: `Новая группа ${index}`,
  age: '10–12 лет',
  start: '15 октября',
  days: 'Пн · Ср',
  time: '16:00–17:30',
  seats: 5,
  price: '5 600 ₽/мес',
});

export const createGroups = (): GroupsBlock => ({
  id: crypto.randomUUID(),
  type: 'groups',
  layout: 'table',
  theme: 'dark',
  spacing: 'normal',
  contentWidth: 'normal',
  accentColor: '',
  groups: createDefaultGroupItems(),
  content: {
    title: '<p>Ближайшие группы</p>',
    subtitle: '<p>Запись открыта — осталось немного мест</p>',
    buttonText: '<p>Записаться</p>',
  },
  offsets: {},
  sizes: {},
  hidden: false,
});
