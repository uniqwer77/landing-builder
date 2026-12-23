import type { MapBlock } from './types';

export function createMap(): MapBlock {
  return {
    id: crypto.randomUUID(),
    type: 'map',
    view: 'card',
    height: 'md',
    theme: 'dark',
    spacing: 'normal',
    embedCode: '',
    content: {
      title: '<p>Как нас найти</p>',
      subtitle: '',
      address: '<p>г. Пермь, ул. Ленина, 50, 3 этаж</p>',
      hint: '<p>Вход со двора, домофон 12</p>',
      buttonText: '<p>Построить маршрут</p>',
    },
    offsets: {},
    sizes: {},
    hidden: false,
  };
}
