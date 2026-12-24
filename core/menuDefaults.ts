import type { MenuBlock, MenuNavItem, MenuTextId } from './types';

export const DEFAULT_MENU_CONTENT: Record<MenuTextId, string> = {
  logoText: 'Поток',
  phone: '+7 (342) 000-00-00',
  buttonText: 'Записаться',
};

export function createDefaultMenuItems(): MenuNavItem[] {
  return [
    { id: 'mn-1', label: 'Курсы', href: '#' },
    { id: 'mn-2', label: 'Платформа', href: '#' },
    { id: 'mn-3', label: 'Преподаватели', href: '#' },
    { id: 'mn-4', label: 'Отзывы', href: '#' },
    { id: 'mn-5', label: 'Контакты', href: '#' },
  ];
}

export function createNewMenuItem(index: number): MenuNavItem {
  return {
    id: `mn-${crypto.randomUUID().slice(0, 8)}`,
    label: `Пункт ${index}`,
    href: '#',
  };
}

export function createMenu(): MenuBlock {
  return {
    id: crypto.randomUUID(),
    type: 'menu',
    theme: 'dark',
    align: 'left',
    bordered: true,
    spacing: 'normal',
    logoImage: '',
    content: { ...DEFAULT_MENU_CONTENT },
    items: createDefaultMenuItems(),
    offsets: {},
    sizes: {},
    hidden: false,
  };
}
