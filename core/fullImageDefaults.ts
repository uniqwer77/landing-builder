import type { FullImageBlock } from './types';

export const createFullImage = (): FullImageBlock => ({
  id: crypto.randomUUID(),
  type: 'fullImage',
  theme: 'dark',
  height: 'medium',
  align: 'left',
  scrim: true,
  spacing: 'normal',
  image: '',
  imagePlaceholder: 'фото-баннер · загрузите фото',
  content: {
    eyebrow: '<p>Набор открыт</p>',
    title: '<p>IT-курсы для детей 6–17 лет</p>',
    subtitle: '<p>Очно и онлайн · первый урок бесплатно</p>',
    buttonText: '<p>Записаться на пробный</p>',
  },
  offsets: {},
  sizes: {},
  hidden: false,
});
