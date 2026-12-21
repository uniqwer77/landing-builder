import type { HeadingBlock } from './types';

export const createHeading = (): HeadingBlock => ({
  id: crypto.randomUUID(),
  type: 'heading',
  layout: 'center',
  align: 'center',
  theme: 'light',
  spacing: 'normal',
  contentWidth: 'normal',
  content: {
    eyebrow: '<p>О курсе</p>',
    title: '<p>Профессия, а не набор уроков</p>',
    subtitle:
      '<p>За 4 месяца вы пройдёте путь от первых макетов до защиты дипломного проекта перед командой действующих дизайнеров. Каждую неделю — живая обратная связь.</p>',
  },
  offsets: {},
  sizes: {},
  hidden: false,
});
