import type { TeachersBlock, TeachersItem } from './types';

export const createDefaultTeachersItems = (): TeachersItem[] => [
  {
    id: 'teacher-1',
    image: '',
    name: '<p>Иван Петров</p>',
    role: '<p>Python-разработчик · 7 лет в IT</p>',
    bio: '<p>Ведёт курсы программирования. Помог 200+ ученикам собрать первое портфолио.</p>',
  },
  {
    id: 'teacher-2',
    image: '',
    name: '<p>Мария Соколова</p>',
    role: '<p>Продуктовый дизайнер</p>',
    bio: '<p>Преподаёт UX/UI. Любит, когда сложное становится простым и наглядным.</p>',
  },
  {
    id: 'teacher-3',
    image: '',
    name: '<p>Алексей Орлов</p>',
    role: '<p>Геймдизайнер</p>',
    bio: '<p>Создаёт игры и учит детей делать свои. Куратор хакатонов и проектных смен.</p>',
  },
];

export const createNewTeacherItem = (index?: number): TeachersItem => ({
  id: `teacher-${crypto.randomUUID().slice(0, 8)}`,
  image: '',
  name: `<p>Преподаватель${index ? ` ${index}` : ''}</p>`,
  role: '<p>Наставник направления</p>',
  bio: '<p>Практикующий специалист. Помогает ученикам разбирать сложные темы на реальных задачах.</p>',
});

export const createTeachers = (): TeachersBlock => ({
  id: crypto.randomUUID(),
  type: 'teachers',
  theme: 'dark',
  layout: 'cards',
  spacing: 'normal',
  contentWidth: 'normal',
  content: {
    eyebrow: '<p>Команда</p>',
    title: '<p>Наши преподаватели</p>',
    subtitle: '<p>Практикующие специалисты, которые умеют увлечь и понятно объяснить</p>',
  },
  items: createDefaultTeachersItems(),
  offsets: {},
  sizes: {},
  hidden: false,
});
