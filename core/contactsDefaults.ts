import type {
  ContactChannelType,
  ContactsBlock,
  ContactsItem,
  ContactsNavLink,
} from './types';

export interface ContactsAccentOption {
  id: string;
  label: string;
  hex: string;
}

export const CONTACTS_ACCENT_COLORS: ContactsAccentOption[] = [
  { id: 'coral', label: 'Коралловый', hex: '#FF6A3D' },
  { id: 'blue', label: 'Синий', hex: '#2A6FDB' },
  { id: 'green', label: 'Зелёный', hex: '#1F8A5B' },
  { id: 'purple', label: 'Фиолетовый', hex: '#7C3AED' },
  { id: 'rose', label: 'Малиновый', hex: '#E11D63' },
  { id: 'teal', label: 'Бирюзовый', hex: '#0EA5A5' },
];

export interface ContactChannelMeta {
  type: ContactChannelType;
  label: string;
  color: string;
  defaultValue: string;
  defaultHref: string;
}

export const CONTACT_CHANNELS: ContactChannelMeta[] = [
  {
    type: 'phone',
    label: 'Телефон',
    color: '#1F8A5B',
    defaultValue: '+7 (342) 000-00-00',
    defaultHref: 'tel:+73420000000',
  },
  {
    type: 'telegram',
    label: 'Telegram',
    color: '#2AABEE',
    defaultValue: '@potok_school',
    defaultHref: 'https://t.me/potok_school',
  },
  {
    type: 'max',
    label: 'MAX',
    color: '#7C3AED',
    defaultValue: 'potok.school',
    defaultHref: 'https://max.ru/potok_school',
  },
  {
    type: 'whatsapp',
    label: 'WhatsApp',
    color: '#25D366',
    defaultValue: '+7 (342) 000-00-00',
    defaultHref: 'https://wa.me/73420000000',
  },
  {
    type: 'vk',
    label: 'ВКонтакте',
    color: '#0077FF',
    defaultValue: 'vk.com/potok',
    defaultHref: 'https://vk.com/potok',
  },
  {
    type: 'email',
    label: 'Почта',
    color: '#E1357A',
    defaultValue: 'hello@potok.school',
    defaultHref: 'mailto:hello@potok.school',
  },
  {
    type: 'website',
    label: 'Сайт',
    color: '#0EA5A5',
    defaultValue: 'potok.school',
    defaultHref: 'https://potok.school',
  },
];

export const CONTACT_CHANNEL_BY_TYPE: Record<ContactChannelType, ContactChannelMeta> =
  Object.fromEntries(CONTACT_CHANNELS.map((c) => [c.type, c])) as Record<
    ContactChannelType,
    ContactChannelMeta
  >;

export const createDefaultContactsItems = (): ContactsItem[] => [
  {
    id: 'cnt-1',
    channel: 'phone',
    label: 'Телефон',
    value: '+7 (342) 000-00-00',
    href: 'tel:+73420000000',
  },
  {
    id: 'cnt-2',
    channel: 'telegram',
    label: 'Telegram',
    value: '@potok_school',
    href: 'https://t.me/potok_school',
  },
  {
    id: 'cnt-3',
    channel: 'max',
    label: 'MAX',
    value: 'potok.school',
    href: 'https://max.ru/potok_school',
  },
  {
    id: 'cnt-4',
    channel: 'whatsapp',
    label: 'WhatsApp',
    value: '+7 (342) 000-00-00',
    href: 'https://wa.me/73420000000',
  },
  {
    id: 'cnt-5',
    channel: 'vk',
    label: 'ВКонтакте',
    value: 'vk.com/potok',
    href: 'https://vk.com/potok',
  },
  {
    id: 'cnt-6',
    channel: 'email',
    label: 'Почта',
    value: 'hello@potok.school',
    href: 'mailto:hello@potok.school',
  },
];

export const createDefaultContactsNavLinks = (): ContactsNavLink[] => [
  { id: 'cnav-1', label: 'Главная страница', href: '#' },
  { id: 'cnav-2', label: 'Летние смены', href: '#' },
  { id: 'cnav-3', label: 'Магазин бонусов', href: '#' },
];

export const createNewContactItem = (channel: ContactChannelType = 'telegram'): ContactsItem => {
  const meta = CONTACT_CHANNEL_BY_TYPE[channel];
  return {
    id: `cnt-${crypto.randomUUID().slice(0, 8)}`,
    channel,
    label: meta.label,
    value: meta.defaultValue,
    href: meta.defaultHref,
  };
};

export const createNewContactNavLink = (index?: number): ContactsNavLink => ({
  id: `cnav-${crypto.randomUUID().slice(0, 8)}`,
  label: `Ссылка${index ? ` ${index}` : ''}`,
  href: '#',
});

export const createContacts = (): ContactsBlock => ({
  id: crypto.randomUUID(),
  type: 'contacts',
  layout: 'cards',
  theme: 'dark',
  columns: 3,
  spacing: 'normal',
  contentWidth: 'normal',
  accentColor: '',
  content: {
    eyebrow: '<p>Контакты</p>',
    title: '<p>Свяжитесь с нами</p>',
    subtitle: '<p>Ответим на вопросы и поможем выбрать курс — пишите в удобный мессенджер</p>',
    brandName: '<p>Поток</p>',
    brandTagline: '<p>Международная школа программирования</p>',
  },
  items: createDefaultContactsItems(),
  navLinks: createDefaultContactsNavLinks(),
  offsets: {},
  sizes: {},
  hidden: false,
});
