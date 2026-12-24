import type { AuthorAchievement, AuthorBlock } from './types';

export interface AuthorAccentOption {
  id: string;
  label: string;
  hex: string;
}

export const AUTHOR_ACCENT_COLORS: AuthorAccentOption[] = [
  { id: 'coral', label: 'Коралловый', hex: '#FF6A3D' },
  { id: 'blue', label: 'Синий', hex: '#2A6FDB' },
  { id: 'green', label: 'Зелёный', hex: '#1F8A5B' },
  { id: 'purple', label: 'Фиолетовый', hex: '#7C3AED' },
  { id: 'rose', label: 'Малиновый', hex: '#E11D63' },
  { id: 'teal', label: 'Бирюзовый', hex: '#0EA5A5' },
];

export const createDefaultAuthorAchievements = (): AuthorAchievement[] => [
  {
    id: 'ax-ach-1',
    value: '<p>12 лет</p>',
    label: '<p>в индустрии</p>',
  },
  {
    id: 'ax-ach-2',
    value: '<p>3 000+</p>',
    label: '<p>учеников в год</p>',
  },
  {
    id: 'ax-ach-3',
    value: '<p>4</p>',
    label: '<p>запущенные программы</p>',
  },
];

export const createNewAuthorAchievement = (index?: number): AuthorAchievement => ({
  id: `ax-ach-${crypto.randomUUID().slice(0, 8)}`,
  value: `<p>${index ? `${index * 10}+` : '10+'}</p>`,
  label: '<p>достижение</p>',
});

export const createAuthor = (): AuthorBlock => ({
  id: crypto.randomUUID(),
  type: 'author',
  layout: 'left',
  theme: 'dark',
  spacing: 'normal',
  contentWidth: 'normal',
  accentColor: '',
  image: '',
  content: {
    eyebrow: '<p>Автор курса</p>',
    name: '<p>Анна Смирнова</p>',
    role: '<p>Руководитель направления, 12 лет в разработке</p>',
    bio: '<p>Работала в Яндексе и Авито, запустила 4 образовательных программы. Автор методики, по которой учатся больше 3 000 детей в год.</p>',
    buttonText: '',
  },
  achievements: createDefaultAuthorAchievements(),
  offsets: {},
  sizes: {},
  hidden: false,
});
