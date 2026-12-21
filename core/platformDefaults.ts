import type { PlatformBlock, PlatformBullet, PlatformScreen } from './types';

export interface PlatformColorOption {
  id: string;
  label: string;
  hex: string;
}

export const PLATFORM_ACCENT_COLORS: PlatformColorOption[] = [
  { id: 'coral', label: 'Коралловый', hex: '#FF6A3D' },
  { id: 'blue', label: 'Синий', hex: '#2A6FDB' },
  { id: 'green', label: 'Зелёный', hex: '#1F8A5B' },
  { id: 'purple', label: 'Фиолетовый', hex: '#7C3AED' },
  { id: 'rose', label: 'Малиновый', hex: '#E11D63' },
  { id: 'teal', label: 'Бирюзовый', hex: '#0EA5A5' },
];

export const createDefaultPlatformScreens = (): PlatformScreen[] => [
  { id: 'plat-screen-1', caption: 'дашборд ученика' },
  { id: 'plat-screen-2', caption: 'урок-тренажёр' },
  { id: 'plat-screen-3', caption: 'прогресс и достижения' },
];

export const createDefaultPlatformBullets = (): PlatformBullet[] => [
  { id: 'plat-bullet-1', text: 'Интерактивные тренажёры вместо лекций' },
  { id: 'plat-bullet-2', text: 'Автопроверка заданий и мгновенная обратная связь' },
  { id: 'plat-bullet-3', text: 'Доступ к урокам и записям 24/7' },
  { id: 'plat-bullet-4', text: 'Личный кабинет с прогрессом для родителей' },
];

export const createNewPlatformScreen = (index: number): PlatformScreen => ({
  id: `plat-screen-${crypto.randomUUID().slice(0, 8)}`,
  caption: `экран платформы ${index}`,
});

export const createNewPlatformBullet = (): PlatformBullet => ({
  id: `plat-bullet-${crypto.randomUUID().slice(0, 8)}`,
  text: 'Новая выгода платформы',
});

export const createPlatform = (): PlatformBlock => ({
  id: crypto.randomUUID(),
  type: 'platform',
  layout: 'split',
  theme: 'light',
  spacing: 'normal',
  contentWidth: 'normal',
  accentColor: '',
  content: {
    eyebrow: '<p>Онлайн-платформа</p>',
    title: '<p>Учимся на собственной интерактивной платформе</p>',
    description:
      '<p>Никаких скучных лекций: ребёнок проходит интерактивные тренажёры, сразу получает обратную связь, а родитель видит прогресс в личном кабинете.</p>',
    buttonText: '<p>Открыть демо-урок</p>',
  },
  screens: createDefaultPlatformScreens(),
  bullets: createDefaultPlatformBullets(),
  offsets: {},
  sizes: {},
  hidden: false,
});
