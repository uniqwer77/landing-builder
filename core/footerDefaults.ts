import type { FooterBlock } from './types';

export const createFooter = (): FooterBlock => ({
  id: crypto.randomUUID(),
  type: 'footer',
  variant: 'standard',
  theme: 'dark',
  spacing: 'normal',
  contentWidth: 'normal',
  content: {
    brand: '<p>Поток</p>',
    tagline: '<p>Онлайн-школа цифровых профессий</p>',
    note: '<p>© 2026 Поток. Все права защищены. ИП Иванов И.И. · ОГРНИП 000000000000000</p>',
  },
  columns: [
    {
      id: 'col-courses',
      title: '<p>Курсы</p>',
      links: [
        { id: 'l-design', label: '<p>Дизайн интерфейсов</p>', href: '#design' },
        { id: 'l-web', label: '<p>Веб-разработка</p>', href: '#web' },
        { id: 'l-analytics', label: '<p>Аналитика данных</p>', href: '#analytics' },
        { id: 'l-marketing', label: '<p>Маркетинг</p>', href: '#marketing' },
      ],
    },
    {
      id: 'col-company',
      title: '<p>Компания</p>',
      links: [
        { id: 'l-about', label: '<p>О школе</p>', href: '#about' },
        { id: 'l-teachers', label: '<p>Преподаватели</p>', href: '#teachers' },
        { id: 'l-reviews', label: '<p>Отзывы</p>', href: '#reviews' },
        { id: 'l-blog', label: '<p>Блог</p>', href: '#blog' },
      ],
    },
    {
      id: 'col-contacts',
      title: '<p>Контакты</p>',
      links: [
        { id: 'l-email', label: '<p>hello@potok.school</p>', href: 'mailto:hello@potok.school' },
        { id: 'l-phone', label: '<p>+7 (495) 000-00-00</p>', href: 'tel:+74950000000' },
        { id: 'l-tg', label: '<p>Telegram</p>', href: 'https://t.me' },
        { id: 'l-vk', label: '<p>VK</p>', href: 'https://vk.com' },
      ],
    },
  ],
  offsets: {},
  sizes: {},
  hidden: false,
});
