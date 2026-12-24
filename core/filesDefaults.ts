import type { FilesBlock, FilesItem } from './types';

export interface FilesAccentOption {
  id: string;
  label: string;
  hex: string;
}

export const FILES_ACCENT_COLORS: FilesAccentOption[] = [
  { id: 'coral', label: 'Коралловый', hex: '#FF6A3D' },
  { id: 'blue', label: 'Синий', hex: '#2A6FDB' },
  { id: 'green', label: 'Зелёный', hex: '#1F8A5B' },
  { id: 'purple', label: 'Фиолетовый', hex: '#7C3AED' },
  { id: 'rose', label: 'Малиновый', hex: '#E11D63' },
  { id: 'teal', label: 'Бирюзовый', hex: '#0EA5A5' },
];

export const createDefaultFilesItems = (): FilesItem[] => [
  {
    id: 'fl-item-1',
    title: '<p>Программа курса</p>',
    meta: '<p>PDF · 2,4 МБ</p>',
    href: '',
  },
  {
    id: 'fl-item-2',
    title: '<p>Расписание групп</p>',
    meta: '<p>PDF · 0,8 МБ</p>',
    href: '',
  },
  {
    id: 'fl-item-3',
    title: '<p>Договор-оферта</p>',
    meta: '<p>DOCX · 120 КБ</p>',
    href: '',
  },
];

export const createNewFilesItem = (index?: number): FilesItem => ({
  id: `fl-item-${crypto.randomUUID().slice(0, 8)}`,
  title: `<p>Новый документ${index ? ` ${index}` : ''}</p>`,
  meta: '<p>PDF · 1,0 МБ</p>',
  href: '',
});

export const createFiles = (): FilesBlock => ({
  id: crypto.randomUUID(),
  type: 'files',
  layout: 'list',
  theme: 'dark',
  spacing: 'normal',
  contentWidth: 'normal',
  accentColor: '',
  content: {
    title: '<p>Материалы</p>',
    subtitle: '',
  },
  items: createDefaultFilesItems(),
  offsets: {},
  sizes: {},
  hidden: false,
});
