import type { FeaturesBlock, FeaturesItem } from './types';

export const createDefaultFeaturesItems = (): FeaturesItem[] => [
  {
    id: 'feat-1',
    title: '<p>80% практики</p>',
    description: '<p>Каждый модуль заканчивается реальной задачей, а не тестом.</p>',
  },
  {
    id: 'feat-2',
    title: '<p>Личный наставник</p>',
    description: '<p>Проверяет работы и отвечает на вопросы 6 дней в неделю.</p>',
  },
  {
    id: 'feat-3',
    title: '<p>Кейс в портфолио</p>',
    description: '<p>Дипломный проект, который не стыдно показать на собеседовании.</p>',
  },
  {
    id: 'feat-4',
    title: '<p>Помощь с работой</p>',
    description: '<p>Карьерный центр, ревью резюме и подготовка к интервью.</p>',
  },
];

export const createNewFeatureItem = (index?: number): FeaturesItem => ({
  id: `feat-${crypto.randomUUID().slice(0, 8)}`,
  title: `<p>Преимущество${index ? ` ${index}` : ''}</p>`,
  description: '<p>Короткое описание пользы, которую получит ученик на этом этапе.</p>',
});

export const createFeatures = (): FeaturesBlock => ({
  id: crypto.randomUUID(),
  type: 'features',
  layout: 'cards4',
  theme: 'dark',
  spacing: 'normal',
  contentWidth: 'normal',
  content: {
    eyebrow: '<p>Преимущества</p>',
    title: '<p>Почему выбирают этот курс</p>',
    subtitle: '<p>Не записи лекций, а структурированная программа с поддержкой на каждом шаге</p>',
  },
  items: createDefaultFeaturesItems(),
  offsets: {},
  sizes: {},
  hidden: false,
});
