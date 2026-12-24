import type { CoursesBlock, CoursesItem } from './types';

export const createDefaultCoursesItems = (): CoursesItem[] => [
  {
    id: 'crs-1',
    tag: '<p>Модуль 1</p>',
    title: '<p>Основы UX-мышления</p>',
    description: '<p>Исследование, JTBD, путь пользователя, сценарии.</p>',
    lessons: '<p>12 уроков</p>',
    hours: '<p>14 ч</p>',
  },
  {
    id: 'crs-2',
    tag: '<p>Модуль 2</p>',
    title: '<p>Интерфейсы в Figma</p>',
    description: '<p>Сетки, компоненты, авто-лейаут, дизайн-система.</p>',
    lessons: '<p>16 уроков</p>',
    hours: '<p>22 ч</p>',
  },
  {
    id: 'crs-3',
    tag: '<p>Модуль 3</p>',
    title: '<p>Прототипы и анимация</p>',
    description: '<p>Интерактив, микроанимации, проверка гипотез.</p>',
    lessons: '<p>10 уроков</p>',
    hours: '<p>16 ч</p>',
  },
  {
    id: 'crs-4',
    tag: '<p>Диплом</p>',
    title: '<p>Реальный проект</p>',
    description: '<p>Сквозной кейс от брифа до защиты перед командой.</p>',
    lessons: '<p>Менторство</p>',
    hours: '<p>40 ч</p>',
  },
];

export const createNewCourseItem = (index?: number): CoursesItem => ({
  id: `crs-${crypto.randomUUID().slice(0, 8)}`,
  tag: `<p>Модуль${index ? ` ${index}` : ''}</p>`,
  title: '<p>Новый модуль</p>',
  description: '<p>Краткое описание тем и практических задач модуля.</p>',
  lessons: '<p>8 уроков</p>',
  hours: '<p>12 ч</p>',
});

export const createCourses = (): CoursesBlock => ({
  id: crypto.randomUUID(),
  type: 'courses',
  layout: 'list',
  theme: 'dark',
  spacing: 'normal',
  contentWidth: 'normal',
  content: {
    eyebrow: '<p>Программа</p>',
    title: '<p>Программа курса</p>',
    subtitle: '<p>8 модулей · 120 часов · от основ до защиты диплома</p>',
  },
  items: createDefaultCoursesItems(),
  offsets: {},
  sizes: {},
  hidden: false,
});
