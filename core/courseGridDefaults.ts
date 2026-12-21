import type { CourseGridBlock, CourseGridCard } from './types';

export interface CourseGridColorOption {
  id: string;
  label: string;
  hex: string;
}

export const COURSE_GRID_ACCENT_COLORS: CourseGridColorOption[] = [
  { id: 'coral', label: 'Коралловый', hex: '#FF6A3D' },
  { id: 'blue', label: 'Синий', hex: '#2A6FDB' },
  { id: 'green', label: 'Зелёный', hex: '#1F8A5B' },
  { id: 'purple', label: 'Фиолетовый', hex: '#7C3AED' },
  { id: 'rose', label: 'Малиновый', hex: '#E11D63' },
  { id: 'teal', label: 'Бирюзовый', hex: '#0EA5A5' },
];

export const COURSE_GRID_TITLE_COLORS: CourseGridColorOption[] = [
  { id: 'dark', label: 'Тёмный', hex: '#17171C' },
  { id: 'purple', label: 'Фиолетовый', hex: '#7C3AED' },
  { id: 'pink', label: 'Розовый', hex: '#E1357A' },
  { id: 'amber', label: 'Янтарный', hex: '#F59E0B' },
  { id: 'green', label: 'Зелёный', hex: '#1F8A5B' },
  { id: 'blue', label: 'Синий', hex: '#2A6FDB' },
];

export function parseCourseGridAges(raw: string): string[] {
  return raw
    .split(',')
    .map((part) => part.trim())
    .filter((part) => part.length > 0);
}

export const createDefaultCourseGridCards = (): CourseGridCard[] => [
  {
    id: 'grid-vlogging',
    image: '',
    ages: 'Детям 9–11 лет',
    title: 'Видео-блогинг',
    titleColor: '#E1357A',
    description: 'От создания видеоконтента до эффективного продвижения в соцсетях',
    name: 'Видеоблогинг 9-11 лет',
    price: '4 500 ₽',
  },
  {
    id: 'grid-graphic-design',
    image: '',
    ages: '8–10 лет, 11–12 лет',
    title: 'Графический дизайн',
    titleColor: '#F59E0B',
    description: 'Погружение в основы мира визуальных коммуникаций',
    name: 'Графический дизайн 8-10 и 11-12 лет',
    price: '4 500 ₽',
  },
  {
    id: 'grid-game-design',
    image: '',
    ages: 'Детям 10–11 лет',
    title: 'Гейм-дизайн',
    titleColor: '#7C3AED',
    description: 'Знакомство с миром разработки игр и первый шаг к востребованной профессии',
    name: 'Геймдизайн, создание 3D игр 10-11 лет',
    price: '4 500 ₽',
  },
  {
    id: 'grid-computer-literacy',
    image: '',
    ages: '10–12 лет',
    title: 'Компьютерная грамотность 2.0',
    titleColor: '#17171C',
    description: 'Формирование базовых компетенций работы с техникой и цифровыми инструментами',
    name: 'Компьютерная грамотность 2.0 10-12 лет',
    price: '4 500 ₽',
  },
  {
    id: 'grid-web-dev',
    image: '',
    ages: 'Детям 11–12 лет',
    title: 'Создание веб-сайтов',
    titleColor: '#1F8A5B',
    description: 'Навык создания сайтов как конкурентное преимущество',
    name: 'Создание веб-сайтов 11-12 лет',
    price: '4 500 ₽',
  },
  {
    id: 'grid-minecraft',
    image: '',
    ages: '11–13 лет',
    title: 'Программирование в Майнкрафт',
    titleColor: '#17171C',
    description: 'Программирование игровых механик в любимой игре',
    name: 'Программирование в Майнкрафт 11-13 лет',
    price: '4 500 ₽',
  },
  {
    id: 'grid-python-start',
    image: '',
    ages: 'Детям 12–13 лет',
    title: 'Питон Старт',
    titleColor: '#17171C',
    description: 'Увлекательное программирование на одном из самых популярных языков в мире',
    name: 'Питон Старт 12-13 лет',
    price: '4 500 ₽',
  },
  {
    id: 'grid-blender-3d',
    image: '',
    ages: '12–14 лет',
    title: '3-D моделирование в Блендер',
    titleColor: '#E1357A',
    description: 'Изучаем бесплатный 3D-редактор и создаём свои модели',
    name: '3Д моделирование в Блендер 12-14 лет',
    price: '4 500 ₽',
  },
];

export const createNewCourseGridCard = (): CourseGridCard => ({
  id: `grid-card-${crypto.randomUUID().slice(0, 8)}`,
  image: '',
  ages: 'Детям 10–12 лет',
  title: 'Новый курс',
  titleColor: '#17171C',
  description: 'Практический курс с проектами и поддержкой наставника',
  name: 'Новый курс 10-12 лет',
  price: '4 500 ₽',
});

export const createCourseGrid = (): CourseGridBlock => ({
  id: crypto.randomUUID(),
  type: 'grid',
  theme: 'light',
  columns: 4,
  spacing: 'normal',
  contentWidth: 'normal',
  accentColor: '',
  brand: 'Поток',
  content: {
    eyebrow: '<p>Каталог</p>',
    title: '<p>Все курсы</p>',
    subtitle: '<p>Выберите направление по возрасту ребёнка</p>',
  },
  cards: createDefaultCourseGridCards(),
  offsets: {},
  sizes: {},
  hidden: false,
});
