import type { QuizBlock, QuizBullet, QuizQuestion } from './types';

export interface QuizAccentOption {
  id: string;
  label: string;
  hex: string;
}

export const QUIZ_ACCENT_COLORS: QuizAccentOption[] = [
  { id: 'coral', label: 'Коралловый', hex: '#FF6A3D' },
  { id: 'blue', label: 'Синий', hex: '#2A6FDB' },
  { id: 'green', label: 'Зелёный', hex: '#1F8A5B' },
  { id: 'purple', label: 'Фиолетовый', hex: '#7C3AED' },
  { id: 'rose', label: 'Малиновый', hex: '#E11D63' },
  { id: 'teal', label: 'Бирюзовый', hex: '#0EA5A5' },
];

export function parseQuizOptions(raw: string): string[] {
  return raw
    .split('|')
    .map((opt) => opt.trim())
    .filter((opt) => opt.length > 0);
}

export const createDefaultQuizQuestions = (): QuizQuestion[] => [
  {
    id: 'qz-q-1',
    question: 'Сколько лет ребёнку?',
    options: '6–9 лет | 10–13 лет | 14–17 лет',
  },
  {
    id: 'qz-q-2',
    question: 'Что интереснее всего?',
    options: 'Создание игр | Сайты и дизайн | Программирование',
  },
  {
    id: 'qz-q-3',
    question: 'Какой формат удобнее?',
    options: 'Онлайн из дома | Очно в классе | Пока не решили',
  },
];

export const createNewQuizQuestion = (index?: number): QuizQuestion => ({
  id: `qz-q-${crypto.randomUUID().slice(0, 8)}`,
  question: index ? `Вопрос ${index}` : 'Новый вопрос',
  options: 'Вариант 1 | Вариант 2 | Вариант 3',
});

export const createDefaultQuizBullets = (): QuizBullet[] => [
  {
    id: 'qz-b-1',
    text: 'Персональная подборка курсов',
  },
  {
    id: 'qz-b-2',
    text: 'Расписание ближайших групп',
  },
  {
    id: 'qz-b-3',
    text: 'Бесплатный пробный урок',
  },
];

export const createNewQuizBullet = (index?: number): QuizBullet => ({
  id: `qz-b-${crypto.randomUUID().slice(0, 8)}`,
  text: index ? `Преимущество ${index}` : 'Новый пункт',
});

export const createQuiz = (): QuizBlock => ({
  id: crypto.randomUUID(),
  type: 'quiz',
  layout: 'card',
  theme: 'dark',
  spacing: 'normal',
  contentWidth: 'normal',
  accentColor: '',
  content: {
    eyebrow: '<p>Подбор курса</p>',
    title: '<p>Подберём курс за 1 минуту</p>',
    subtitle:
      '<p>Ответьте на 3 вопроса — пришлём программу и расписание подходящей группы.</p>',
    finalTitle: '<p>Мы подобрали 2 курса</p>',
    finalText: '<p>Оставьте контакты — пришлём программу и подарим пробное занятие.</p>',
    finalButton: '<p>Получить подборку</p>',
    doneTitle: '<p>Заявка отправлена</p>',
    doneText: '<p>Спасибо! Мы уже готовим персональную подборку и скоро свяжемся с вами.</p>',
  },
  questions: createDefaultQuizQuestions(),
  bullets: createDefaultQuizBullets(),
  offsets: {},
  sizes: {},
  hidden: false,
});
