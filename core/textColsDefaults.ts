import type { TextColsBlock, TextColsItem } from './types';

export const createDefaultTextColsItems = (): TextColsItem[] => [
  {
    id: 'tc-1',
    title: '<p>Живые занятия</p>',
    text: '<p>Группы до 8 человек, преподаватель видит каждого и успевает ответить на все вопросы.</p>',
  },
  {
    id: 'tc-2',
    title: '<p>Проекты вместо тестов</p>',
    text: '<p>Каждый модуль заканчивается работающим проектом, который остаётся в портфолио.</p>',
  },
  {
    id: 'tc-3',
    title: '<p>Поддержка 24/7</p>',
    text: '<p>Куратор на связи в чате: поможет с домашкой и напомнит о занятии.</p>',
  },
];

export const createNewTextColsItem = (index?: number): TextColsItem => ({
  id: `tc-${crypto.randomUUID().slice(0, 8)}`,
  title: `<p>Колонка${index ? ` ${index}` : ''}</p>`,
  text: '<p>Короткое пояснение к этому пункту: пара предложений о том, как всё устроено.</p>',
});

export const createTextCols = (): TextColsBlock => ({
  id: crypto.randomUUID(),
  type: 'textCols',
  mode: 'cols',
  numbered: false,
  headAlign: 'left',
  quoteAlign: 'left',
  quoteSize: 'md',
  theme: 'dark',
  spacing: 'normal',
  contentWidth: 'normal',
  content: {
    title: '<p>Как устроено обучение</p>',
    subtitle: '',
    quote:
      '<p>Самое ценное — ребёнок сам просит продолжать заниматься. За год мы ни разу не уговаривали.</p>',
    authorName: '<p>Екатерина Смирнова</p>',
    authorRole: '<p>мама ученика, Python Start</p>',
  },
  items: createDefaultTextColsItems(),
  offsets: {},
  sizes: {},
  hidden: false,
});
