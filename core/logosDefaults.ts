import type { LogosBlock, LogosItem } from './types';

export function createDefaultLogosItems(): LogosItem[] {
  return [
    { id: 'lg-1', name: 'Сколково', image: '' },
    { id: 'lg-2', name: 'Яндекс', image: '' },
    { id: 'lg-3', name: 'VK', image: '' },
    { id: 'lg-4', name: 'Ozon', image: '' },
    { id: 'lg-5', name: 'Сбер', image: '' },
    { id: 'lg-6', name: 'Т-Банк', image: '' },
    { id: 'lg-7', name: 'МТС', image: '' },
  ];
}

export function createNewLogosItem(index?: number): LogosItem {
  return {
    id: `lg-${crypto.randomUUID().slice(0, 8)}`,
    name: index ? `Партнёр ${index}` : 'Новый партнёр',
    image: '',
  };
}

export function createLogos(): LogosBlock {
  return {
    id: crypto.randomUUID(),
    type: 'logos',
    layout: 'grid',
    theme: 'dark',
    grayscale: true,
    spacing: 'normal',
    content: {
      label: '<p>Нам доверяют</p>',
    },
    items: createDefaultLogosItems(),
    offsets: {},
    sizes: {},
    hidden: false,
  };
}
