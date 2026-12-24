import type { StepsBlock, StepsItem } from './types';

export interface StepsAccentOption {
  id: string;
  label: string;
  hex: string;
}

export const STEPS_ACCENT_COLORS: StepsAccentOption[] = [
  { id: 'coral', label: 'Коралловый', hex: '#FF6A3D' },
  { id: 'blue', label: 'Синий', hex: '#2A6FDB' },
  { id: 'green', label: 'Зелёный', hex: '#1F8A5B' },
  { id: 'purple', label: 'Фиолетовый', hex: '#7C3AED' },
  { id: 'rose', label: 'Малиновый', hex: '#E11D63' },
  { id: 'teal', label: 'Бирюзовый', hex: '#0EA5A5' },
];

export const createDefaultStepsItems = (): StepsItem[] => [
  {
    id: 'step-1',
    image: '',
    title: '<p>Заявка</p>',
    description:
      '<p>Оставляете заявку — менеджер подбирает курс под возраст и интересы ребёнка.</p>',
  },
  {
    id: 'step-2',
    image: '',
    title: '<p>Бесплатный урок</p>',
    description: '<p>Знакомитесь с платформой и преподавателем на вводном занятии.</p>',
  },
  {
    id: 'step-3',
    image: '',
    title: '<p>Обучение</p>',
    description: '<p>Занимаетесь онлайн или в классе по 90 минут с личным наставником.</p>',
  },
  {
    id: 'step-4',
    image: '',
    title: '<p>Проект и сертификат</p>',
    description: '<p>Защищаете собственный проект и получаете сертификат школы.</p>',
  },
];

export const createNewStepsItem = (index?: number): StepsItem => ({
  id: `step-${crypto.randomUUID().slice(0, 8)}`,
  image: '',
  title: `<p>Шаг ${index ? index : ''}</p>`.replace(' </p>', '</p>'),
  description: '<p>Краткое описание этого этапа обучения.</p>',
});

export const createSteps = (): StepsBlock => ({
  id: crypto.randomUUID(),
  type: 'steps',
  theme: 'dark',
  layout: 'timeline',
  columns: 3,
  spacing: 'normal',
  contentWidth: 'normal',
  accentColor: '',
  content: {
    eyebrow: '<p>Процесс</p>',
    title: '<p>Как проходят занятия</p>',
    subtitle: '<p>От заявки до первого проекта — четыре простых шага</p>',
  },
  items: createDefaultStepsItems(),
  offsets: {},
  sizes: {},
  hidden: false,
});
