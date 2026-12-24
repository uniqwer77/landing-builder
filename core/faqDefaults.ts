import type { FaqBlock, FaqItem } from './types';

export const createDefaultFaqItems = (): FaqItem[] => [
  {
    id: 'faq-1',
    question: '<p>Сколько стоит обучение?</p>',
    answer:
      '<p>Стоимость зависит от формата (онлайн или офлайн) и пакета — от 4 до 36 занятий, а также от текущих скидок и льгот. Оставьте заявку, и менеджер рассчитает финальную цену.</p>',
  },
  {
    id: 'faq-2',
    question: '<p>Вернёте ли деньги, если ребёнку не понравится?</p>',
    answer:
      '<p>Да, мы гарантируем возврат средств за неиспользованные занятия по договору без скрытых комиссий и сложных процедур.</p>',
  },
  {
    id: 'faq-3',
    question: '<p>Можно ли заниматься, если рядом нет вашей площадки?</p>',
    answer:
      '<p>Да, доступен полноценный онлайн-формат с живым преподавателем в мини-группе — программа, проекты и результаты полностью совпадают с очными занятиями.</p>',
  },
  {
    id: 'faq-4',
    question: '<p>Что нужно приносить на занятие?</p>',
    answer:
      '<p>Ничего — компьютеры и всё необходимое уже есть в классе. Для онлайна понадобится ноутбук и стабильный интернет.</p>',
  },
  {
    id: 'faq-5',
    question: '<p>Есть ли пробный урок?</p>',
    answer:
      '<p>Да, первый вводный урок бесплатный. Оставьте заявку, чтобы записаться в удобное время.</p>',
  },
];

export const createNewFaqItem = (): FaqItem => ({
  id: `faq-${crypto.randomUUID().slice(0, 8)}`,
  question: '<p>Новый вопрос</p>',
  answer: '<p>Подробный и понятный ответ на частый вопрос учеников или родителей.</p>',
});

export const createFaq = (): FaqBlock => ({
  id: crypto.randomUUID(),
  type: 'faq',
  layout: 'list',
  theme: 'dark',
  spacing: 'normal',
  contentWidth: 'normal',
  content: {
    eyebrow: '<p>FAQ</p>',
    title: '<p>Частые вопросы</p>',
    subtitle: '',
  },
  items: createDefaultFaqItems(),
  offsets: {},
  sizes: {},
  hidden: false,
});
