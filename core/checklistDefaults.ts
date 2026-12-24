import type { ChecklistBlock, ChecklistItem } from './types';

export interface ChecklistAccentOption {
  id: string;
  label: string;
  hex: string;
}

export const CHECKLIST_ACCENT_COLORS: ChecklistAccentOption[] = [
  { id: 'coral', label: 'Коралловый', hex: '#FF6A3D' },
  { id: 'blue', label: 'Синий', hex: '#2A6FDB' },
  { id: 'green', label: 'Зелёный', hex: '#1F8A5B' },
  { id: 'purple', label: 'Фиолетовый', hex: '#7C3AED' },
  { id: 'rose', label: 'Малиновый', hex: '#E11D63' },
  { id: 'teal', label: 'Бирюзовый', hex: '#0EA5A5' },
];

export const createDefaultChecklistItems = (): ChecklistItem[] => [
  {
    id: 'cl-item-1',
    text: '<p>Создавать сайты и приложения с нуля</p>',
  },
  {
    id: 'cl-item-2',
    text: '<p>Работать в команде по гибким методологиям</p>',
  },
  {
    id: 'cl-item-3',
    text: '<p>Презентовать и защищать свои проекты</p>',
  },
  {
    id: 'cl-item-4',
    text: '<p>Разбираться в современных инструментах</p>',
  },
  {
    id: 'cl-item-5',
    text: '<p>Самостоятельно искать решения задач</p>',
  },
  {
    id: 'cl-item-6',
    text: '<p>Собирать портфолио и проходить собеседования</p>',
  },
];

export const createNewChecklistItem = (index?: number): ChecklistItem => ({
  id: `cl-item-${crypto.randomUUID().slice(0, 8)}`,
  text: `<p>Новый пункт${index ? ` ${index}` : ''}</p>`,
});

export const createChecklist = (): ChecklistBlock => ({
  id: crypto.randomUUID(),
  type: 'checklist',
  layout: 'plain',
  columns: 2,
  theme: 'dark',
  spacing: 'normal',
  contentWidth: 'normal',
  accentColor: '',
  content: {
    title: '<p>Чему научитесь</p>',
    subtitle: '',
  },
  items: createDefaultChecklistItems(),
  offsets: {},
  sizes: {},
  hidden: false,
});
