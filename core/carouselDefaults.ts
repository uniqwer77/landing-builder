import type {
  CarouselBlock,
  CarouselCourse,
  CarouselCourseStat,
  CarouselCourseTariff,
} from './types';

export interface CarouselAccentOption {
  id: string;
  label: string;
  hex: string;
}

export const CAROUSEL_ACCENT_COLORS: CarouselAccentOption[] = [
  { id: 'coral', label: 'Коралловый', hex: '#FF6A3D' },
  { id: 'blue', label: 'Синий', hex: '#2A6FDB' },
  { id: 'green', label: 'Зелёный', hex: '#1F8A5B' },
  { id: 'purple', label: 'Фиолетовый', hex: '#7C3AED' },
  { id: 'rose', label: 'Малиновый', hex: '#E11D63' },
  { id: 'teal', label: 'Бирюзовый', hex: '#0EA5A5' },
];

export const MIN_CAROUSEL_SPEED = 2;
export const MAX_CAROUSEL_SPEED = 10;
export const DEFAULT_CAROUSEL_SPEED = 4;

export function clampCarouselSpeed(value: number): number {
  if (!Number.isFinite(value)) return DEFAULT_CAROUSEL_SPEED;
  return Math.min(MAX_CAROUSEL_SPEED, Math.max(MIN_CAROUSEL_SPEED, Math.round(value)));
}

export const createDefaultCourseStats = (total = '32 занятия'): CarouselCourseStat[] => [
  { id: 'total', label: 'Всего', value: total },
  { id: 'duration', label: 'Длительность', value: 'урок 90 минут' },
  { id: 'monthly', label: 'В месяц', value: '4 занятия' },
];

export const createDefaultCourseTariffs = (): CarouselCourseTariff[] => [
  {
    id: `trf-${crypto.randomUUID().slice(0, 8)}`,
    name: '4 занятия',
    price: '5 600 ₽',
    oldPrice: '6 000 ₽',
    discount: '-7%',
  },
  {
    id: `trf-${crypto.randomUUID().slice(0, 8)}`,
    name: '18 занятий',
    price: '22 680 ₽',
    oldPrice: '27 000 ₽',
    discount: '-19%',
  },
  {
    id: `trf-${crypto.randomUUID().slice(0, 8)}`,
    name: '36 занятий',
    price: '42 840 ₽',
    oldPrice: '54 000 ₽',
    discount: '-26%',
  },
];

export const createNewCarouselTariff = (): CarouselCourseTariff => ({
  id: `trf-${crypto.randomUUID().slice(0, 8)}`,
  name: '8 занятий',
  price: '10 400 ₽',
  oldPrice: '12 000 ₽',
  discount: '-13%',
});

export const createDefaultCarouselCourses = (): CarouselCourse[] => [
  {
    id: 'course-web',
    image: '',
    imagePlaceholder: '«Создание веб-сайтов» · обложка',
    category: 'Веб',
    ageBadge: 'ДЕТЯМ 11–13 ЛЕТ',
    title: 'Создание веб-сайтов',
    age: 'Для детей 11–13 лет',
    description:
      'Навык создания сайтов как конкурентное преимущество в любой профессии будущего.',
    price: 'от 5 600 ₽',
    lessons: '32 урока',
    duration: '8 месяцев',
    stats: createDefaultCourseStats('32 занятия'),
    tariffs: [
      {
        id: 'web-t1',
        name: '4 занятия',
        price: '5 600 ₽',
        oldPrice: '6 000 ₽',
        discount: '-7%',
      },
      {
        id: 'web-t2',
        name: '18 занятий',
        price: '22 680 ₽',
        oldPrice: '27 000 ₽',
        discount: '-19%',
      },
      {
        id: 'web-t3',
        name: '36 занятий',
        price: '42 840 ₽',
        oldPrice: '54 000 ₽',
        discount: '-26%',
      },
    ],
  },
  {
    id: 'course-python-pro',
    image: '',
    imagePlaceholder: '«Python Pro» · обложка',
    category: 'Программирование',
    ageBadge: 'ДЕТЯМ 14–17 ЛЕТ',
    title: 'Python Pro',
    age: 'Для детей 14–17 лет',
    description:
      'Подготовка к востребованной профессии и первое портфолио разработчика.',
    price: 'от 5 600 ₽',
    lessons: '64 урока',
    duration: '16 месяцев',
    stats: createDefaultCourseStats('64 занятия'),
    tariffs: [
      {
        id: 'pypro-t1',
        name: '4 занятия',
        price: '5 600 ₽',
        oldPrice: '6 000 ₽',
        discount: '-7%',
      },
      {
        id: 'pypro-t2',
        name: '18 занятий',
        price: '22 680 ₽',
        oldPrice: '27 000 ₽',
        discount: '-19%',
      },
      {
        id: 'pypro-t3',
        name: '36 занятий',
        price: '42 840 ₽',
        oldPrice: '54 000 ₽',
        discount: '-26%',
      },
    ],
  },
  {
    id: 'course-python-start',
    image: '',
    imagePlaceholder: '«Python Start» · обложка',
    category: 'Программирование',
    ageBadge: 'ДЕТЯМ 12–13 ЛЕТ',
    title: 'Python Start',
    age: 'Для детей 12–13 лет',
    description:
      'Увлекательное программирование на одном из самых популярных языков в мире.',
    price: 'от 5 600 ₽',
    lessons: '68 уроков',
    duration: '17 месяцев',
    stats: createDefaultCourseStats('68 занятий'),
    tariffs: [
      {
        id: 'pystart-t1',
        name: '4 занятия',
        price: '5 600 ₽',
        oldPrice: '6 000 ₽',
        discount: '-7%',
      },
      {
        id: 'pystart-t2',
        name: '18 занятий',
        price: '22 680 ₽',
        oldPrice: '27 000 ₽',
        discount: '-19%',
      },
      {
        id: 'pystart-t3',
        name: '36 занятий',
        price: '42 840 ₽',
        oldPrice: '54 000 ₽',
        discount: '-26%',
      },
    ],
  },
  {
    id: 'course-vlogging',
    image: '',
    imagePlaceholder: '«Видеоблогинг» · обложка',
    category: 'Медиа',
    ageBadge: 'ДЕТЯМ 9–11 ЛЕТ',
    title: 'Видеоблогинг',
    age: 'Для детей 9–11 лет',
    description: 'От создания видео до эффективного продвижения в соцсетях.',
    price: 'от 7 000 ₽',
    lessons: '24 урока',
    duration: '6 месяцев',
    stats: createDefaultCourseStats('24 занятия'),
    tariffs: [
      {
        id: 'vlog-t1',
        name: '4 занятия',
        price: '7 000 ₽',
        oldPrice: '7 600 ₽',
        discount: '-8%',
      },
      {
        id: 'vlog-t2',
        name: '12 занятий',
        price: '19 200 ₽',
        oldPrice: '22 800 ₽',
        discount: '-16%',
      },
      {
        id: 'vlog-t3',
        name: '24 занятия',
        price: '35 520 ₽',
        oldPrice: '45 600 ₽',
        discount: '-22%',
      },
    ],
  },
];

export const createNewCarouselCourse = (): CarouselCourse => ({
  id: `course-${crypto.randomUUID().slice(0, 8)}`,
  image: '',
  imagePlaceholder: '«Новый курс» · обложка',
  category: 'Направление',
  ageBadge: 'ДЕТЯМ 10–14 ЛЕТ',
  title: 'Новый курс',
  age: 'Для детей 10–14 лет',
  description: 'Практический курс с проектами в портфолио и поддержкой наставника.',
  price: 'от 5 600 ₽',
  lessons: '32 урока',
  duration: '8 месяцев',
  stats: createDefaultCourseStats('32 занятия'),
  tariffs: createDefaultCourseTariffs(),
});

export const createCarousel = (): CarouselBlock => ({
  id: crypto.randomUUID(),
  type: 'carousel',
  theme: 'auto',
  spacing: 'normal',
  accentColor: '',
  autoplay: false,
  autoplaySpeed: DEFAULT_CAROUSEL_SPEED,
  content: {
    eyebrow: '<p>Каталог курсов</p>',
    title: '<p>Курсы для детей</p>',
    subtitle: '<p>Выберите направление — от первого кода до будущей профессии</p>',
  },
  courses: createDefaultCarouselCourses(),
  offsets: {},
  sizes: {},
  hidden: false,
});
