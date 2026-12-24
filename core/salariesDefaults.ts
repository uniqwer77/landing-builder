import type { SalariesBlock, SalariesItem } from './types';

export interface SalariesAccentOption {
  id: string;
  label: string;
  hex: string;
}

export const SALARIES_ACCENT_COLORS: SalariesAccentOption[] = [
  { id: 'coral', label: 'Коралловый', hex: '#FF6A3D' },
  { id: 'blue', label: 'Синий', hex: '#2A6FDB' },
  { id: 'green', label: 'Зелёный', hex: '#1F8A5B' },
  { id: 'purple', label: 'Фиолетовый', hex: '#7C3AED' },
  { id: 'rose', label: 'Малиновый', hex: '#E11D63' },
  { id: 'teal', label: 'Бирюзовый', hex: '#0EA5A5' },
];

export const createDefaultSalariesItems = (): SalariesItem[] => [
  { id: 'sal-1', level: 'Junior', experience: '0–1 год', salary: 'от 80 000 ₽', percent: 35 },
  { id: 'sal-2', level: 'Middle', experience: '1–3 года', salary: 'от 180 000 ₽', percent: 70 },
  { id: 'sal-3', level: 'Senior', experience: '3+ лет', salary: 'от 300 000 ₽', percent: 100 },
];

export const createNewSalariesItem = (index: number): SalariesItem => ({
  id: `sal-${crypto.randomUUID().slice(0, 8)}`,
  level: `Уровень ${index}`,
  experience: '1–2 года',
  salary: 'от 120 000 ₽',
  percent: 50,
});

export const createSalaries = (): SalariesBlock => ({
  id: crypto.randomUUID(),
  type: 'salaries',
  layout: 'bars',
  theme: 'dark',
  spacing: 'normal',
  contentWidth: 'normal',
  accentColor: '',
  note: 'По данным hh.ru, Москва, 2026',
  items: createDefaultSalariesItems(),
  content: {
    title: '<p>Сколько зарабатывают разработчики</p>',
    subtitle: '',
  },
  offsets: {},
  sizes: {},
  hidden: false,
});
