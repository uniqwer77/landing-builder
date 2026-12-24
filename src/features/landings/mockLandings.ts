import { createCover } from '../../../core/coverDefaults';
import { DEFAULT_SITE_STYLE, normalizeHexColor } from '../../../core/siteStyle';
import type { CoverBlock, SiteStyle } from '../../../core/types';
import calendar12 from './assets/calendar-12.svg';
import calendar20 from './assets/calendar-20.svg';
import cap12 from './assets/cap-12.svg';
import cap16 from './assets/cap-16.svg';
import cap20 from './assets/cap-20.svg';
import grid12 from './assets/grid-12.svg';
import grid20 from './assets/grid-20.svg';
import shield12 from './assets/shield-12.svg';
import shield20 from './assets/shield-20.svg';
import type {
  LandingKind,
  LandingPreviewData,
  LandingRecord,
  LandingTypeOption,
} from './types';

export const LANDING_TYPE_OPTIONS: LandingTypeOption[] = [
  {
    kind: 'event',
    label: 'Мероприятие',
    description: 'Фестиваль, день открытых дверей, вебинар',
    defaultTitle: 'IT-фестиваль для детей',
    accentColor: '#ff6a3d',
    dialogIcon: calendar20,
    badgeIcon: calendar12,
    submitIcon: calendar12,
  },
  {
    kind: 'school',
    label: 'О школе',
    description: 'Презентация школы целиком',
    defaultTitle: 'Школа цифровых профессий',
    accentColor: '#2a6fdb',
    dialogIcon: shield20,
    badgeIcon: shield12,
    submitIcon: shield12,
  },
  {
    kind: 'catalog',
    label: 'Группа курсов',
    description: 'Каталог направлений и программ',
    defaultTitle: 'Каталог курсов',
    accentColor: '#1f8a5b',
    dialogIcon: grid20,
    badgeIcon: grid12,
    submitIcon: grid12,
  },
  {
    kind: 'course',
    label: 'Курс',
    description: 'Один курс: программа и тарифы',
    defaultTitle: 'Курс «Дизайн интерфейсов»',
    accentColor: '#7c3aed',
    dialogIcon: cap20,
    badgeIcon: cap12,
    submitIcon: cap16,
  },
];

export function getLandingTypeOption(kind: LandingKind): LandingTypeOption {
  return (
    LANDING_TYPE_OPTIONS.find((item) => item.kind === kind) ??
    LANDING_TYPE_OPTIONS[3]
  );
}

export function createDefaultSiteStyle(kind: LandingKind = 'course'): SiteStyle {
  return {
    ...DEFAULT_SITE_STYLE,
    accentColor: normalizeHexColor(
      getLandingTypeOption(kind).accentColor,
      DEFAULT_SITE_STYLE.accentColor,
    ),
  };
}

export function createStarterBlocks(
  kind: LandingKind,
  title: string,
): CoverBlock[] {
  const base = createCover();
  const cleanTitle = title.trim();

  switch (kind) {
    case 'event':
      return [
        {
          ...base,
          content: {
            eyebrow: '<p>Очно и онлайн · участие бесплатно</p>',
            title: `<p>${escapeHtml(cleanTitle || 'IT-фестиваль для детей и родителей')}</p>`,
            subtitle:
              '<p>Мастер-классы по программированию, дизайну и робототехнике. Попробуйте IT-направления за один день.</p>',
            primaryButton: '<p>Узнать подробнее</p>',
            secondaryButton: '<p>Программа дня</p>',
            badges: '<p>Вход свободный</p><p>Для детей 7–17 лет</p><p>Призы участникам</p>',
          },
        },
      ];
    case 'school':
      return [
        {
          ...base,
          content: {
            eyebrow: '<p>Очно и онлайн · первый урок бесплатно</p>',
            title: `<p>${escapeHtml(cleanTitle || 'Школа цифровых профессий для детей')}</p>`,
            subtitle:
              '<p>Практическое обучение современным технологиям: небольшие группы, опытные наставники и реальные проекты.</p>',
            primaryButton: '<p>Узнать подробнее</p>',
            secondaryButton: '<p>Записаться на пробный урок</p>',
            badges: '<p>Опытные педагоги</p><p>Группы до 10 человек</p><p>Сертификат</p>',
          },
        },
      ];
    case 'catalog':
      return [
        {
          ...base,
          content: {
            eyebrow: '<p>Очно и онлайн · первый урок бесплатно</p>',
            title: `<p>${escapeHtml(cleanTitle || 'Курсы для детей 6–17 лет')}</p>`,
            subtitle:
              '<p>Подберите подходящую программу по возрасту и интересам: программирование, геймдев, 3D и дизайн.</p>',
            primaryButton: '<p>Узнать подробнее</p>',
            secondaryButton: '<p>Подобрать направление</p>',
            badges: '<p>12 направлений</p><p>6–17 лет</p><p>Пробное занятие 0 ₽</p>',
          },
        },
      ];
    case 'course':
    default:
      return [
        {
          ...base,
          content: {
            ...base.content,
            eyebrow: '<p>Очно и онлайн · первый урок бесплатно</p>',
            title: `<p>${escapeHtml(cleanTitle || 'Дизайн интерфейсов с нуля до уровня middle')}</p>`,
            primaryButton: '<p>Узнать подробнее</p>',
          },
        },
      ];
  }
}

export function createSeedLandings(): LandingRecord[] {
  const todayNineOhFive = new Date();
  todayNineOhFive.setHours(9, 5, 0, 0);
  const seedTs = todayNineOhFive.getTime();

  const courseCover = createCover();
  courseCover.content = {
    ...courseCover.content,
    eyebrow: '<p>Очно и онлайн · первый урок бесплатно</p>',
    title: '<p>Дизайн интерфейсов<br>с нуля до уровня middle</p>',
    primaryButton: '<p>Узнать подробнее</p>',
  };

  const eventCover = createStarterBlocks('event', 'IT-фестиваль для детей')[0];
  eventCover.content.title = '<p>IT-фестиваль<br>для детей и родителей</p>';
  eventCover.content.eyebrow = '<p>Очно и онлайн · первый урок бесплатно</p>';

  const schoolCover = createStarterBlocks('school', 'Школа цифровых профессий')[0];
  schoolCover.content.title = '<p>Школа цифровых<br>профессий для детей</p>';

  const catalogCover = createStarterBlocks('catalog', 'Каталог курсов')[0];
  catalogCover.content.title = '<p>Курсы для детей<br>6–17 лет</p>';

  return [
    {
      id: 'course-ui-design',
      kind: 'course',
      title: 'Курс «Дизайн интерфейсов»',
      blocks: [courseCover],
      siteStyle: createDefaultSiteStyle('course'),
      updatedAt: seedTs,
    },
    {
      id: 'event-it-fest',
      kind: 'event',
      title: 'IT-фестиваль для детей',
      blocks: [eventCover],
      siteStyle: createDefaultSiteStyle('event'),
      updatedAt: seedTs,
    },
    {
      id: 'school-digital',
      kind: 'school',
      title: 'Школа цифровых профессий',
      blocks: [schoolCover],
      siteStyle: createDefaultSiteStyle('school'),
      updatedAt: seedTs,
    },
    {
      id: 'catalog-kids',
      kind: 'catalog',
      title: 'Каталог курсов',
      blocks: [catalogCover],
      siteStyle: createDefaultSiteStyle('catalog'),
      updatedAt: seedTs,
    },
  ];
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function htmlToLines(html: string): string[] {
  const withBreaks = html
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/<\/p>\s*<p[^>]*>/gi, '\n')
    .replace(/<[^>]+>/g, '')
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"');

  return withBreaks
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean);
}

function splitHeadlineIntoTwoLines(rawLines: string[], fallbackTitle: string): [string, string] {
  if (rawLines.length >= 2) {
    return [rawLines[0], rawLines.slice(1).join(' ')];
  }
  const single = rawLines[0] || fallbackTitle;
  const words = single.split(/\s+/).filter(Boolean);
  if (words.length <= 2) {
    return [single, ''];
  }
  const mid = Math.ceil(words.length / 2);
  return [words.slice(0, mid).join(' '), words.slice(mid).join(' ')];
}

export function deriveLandingPreview(landing: LandingRecord): LandingPreviewData {
  const firstVisible =
    landing.blocks.find(
      (b) =>
        !b.hidden &&
        b.type !== 'menu' &&
        b.type !== 'divider' &&
        b.type !== 'popup' &&
        b.type !== 'html',
    ) ??
    landing.blocks.find((b) => !b.hidden) ??
    landing.blocks[0];
  if (!firstVisible) {
    return {
      headlineLines: splitHeadlineIntoTwoLines([landing.title], landing.title),
      subtitle: 'Пустой лендинг · добавьте блоки в редакторе',
      ctaLabel: 'Открыть редактор',
    };
  }

  if (firstVisible.type === 'menu') {
    const logoLines = htmlToLines(firstVisible.content.logoText);
    const phoneText = htmlToLines(firstVisible.content.phone).join(' ');
    const btnText = htmlToLines(firstVisible.content.buttonText).join(' ');
    return {
      headlineLines: splitHeadlineIntoTwoLines(logoLines, landing.title),
      subtitle: phoneText || 'Меню и навигация сайта',
      ctaLabel: btnText || 'Узнать подробнее',
    };
  }

  if (firstVisible.type === 'textCols') {
    const titleLines = htmlToLines(
      firstVisible.mode === 'quote' ? firstVisible.content.quote : firstVisible.content.title,
    );
    const subtitleText = htmlToLines(
      firstVisible.mode === 'quote'
        ? firstVisible.content.authorName
        : firstVisible.content.subtitle,
    ).join(' ');
    return {
      headlineLines: splitHeadlineIntoTwoLines(titleLines, landing.title),
      subtitle: subtitleText || 'Как устроено обучение',
      ctaLabel: 'Узнать подробнее',
    };
  }

  if (firstVisible.type === 'logos') {
    const labelLines = htmlToLines(firstVisible.content.label);
    const names = firstVisible.items
      .map((it) => it.name.trim())
      .filter(Boolean)
      .slice(0, 4)
      .join(' · ');
    return {
      headlineLines: splitHeadlineIntoTwoLines(labelLines, landing.title),
      subtitle: names || 'Логотипы партнёров',
      ctaLabel: 'Оставить заявку',
    };
  }

  if (firstVisible.type === 'map') {
    const titleLines = htmlToLines(firstVisible.content.title);
    const addressText = htmlToLines(firstVisible.content.address).join(' ');
    const btnText = htmlToLines(firstVisible.content.buttonText).join(' ');
    return {
      headlineLines: splitHeadlineIntoTwoLines(titleLines, landing.title),
      subtitle: addressText || 'Как нас найти',
      ctaLabel: btnText || 'Построить маршрут',
    };
  }

  if (firstVisible.type === 'divider') {
    return {
      headlineLines: splitHeadlineIntoTwoLines([landing.title], landing.title),
      subtitle: 'Разделитель секций',
      ctaLabel: 'Открыть редактор',
    };
  }

  if (firstVisible.type === 'popup') {
    const titleLines = htmlToLines(firstVisible.content.title);
    const textPreview = htmlToLines(firstVisible.content.text).join(' ');
    const btnText = htmlToLines(firstVisible.content.buttonText).join(' ');
    return {
      headlineLines: splitHeadlineIntoTwoLines(titleLines, landing.title),
      subtitle: textPreview || 'Всплывающее окно с формой',
      ctaLabel: btnText || 'Записаться',
    };
  }

  if (firstVisible.type === 'author') {
    const nameLines = htmlToLines(firstVisible.content.name);
    const rolePreview = htmlToLines(firstVisible.content.role).join(' ');
    const bioPreview = htmlToLines(firstVisible.content.bio).join(' ');
    const btnText = htmlToLines(firstVisible.content.buttonText).join(' ');
    return {
      headlineLines: splitHeadlineIntoTwoLines(nameLines, landing.title),
      subtitle: rolePreview || bioPreview || 'Автор / эксперт',
      ctaLabel: btnText || 'Узнать подробнее',
    };
  }

  if (firstVisible.type === 'marquee') {
    const texts = firstVisible.items.map((item) => item.text.trim()).filter(Boolean);
    return {
      headlineLines: splitHeadlineIntoTwoLines(
        texts.length > 0 ? [texts[0]] : [],
        landing.title,
      ),
      subtitle: texts.slice(1).join(' · ') || 'Бегущая строка',
      ctaLabel: 'Узнать подробнее',
    };
  }

  if (firstVisible.type === 'files') {
    const titleLines = htmlToLines(firstVisible.content.title);
    const subtitle = htmlToLines(firstVisible.content.subtitle).join(' ');
    const firstFile = firstVisible.items[0] ? htmlToLines(firstVisible.items[0].title).join(' ') : '';
    return {
      headlineLines: splitHeadlineIntoTwoLines(titleLines, landing.title),
      subtitle: subtitle || firstFile || 'Файлы для скачивания',
      ctaLabel: 'Скачать',
    };
  }

  if (firstVisible.type === 'table') {
    const titleLines = htmlToLines(firstVisible.content.title);
    const subtitle = htmlToLines(firstVisible.content.subtitle).join(' ');
    const headerPreview = firstVisible.headerRow.trim();
    return {
      headlineLines: splitHeadlineIntoTwoLines(titleLines, landing.title),
      subtitle: subtitle || headerPreview || 'Сравнительная таблица',
      ctaLabel: 'Подробнее',
    };
  }

  if (firstVisible.type === 'html') {
    return {
      headlineLines: splitHeadlineIntoTwoLines([landing.title], landing.title),
      subtitle: 'Произвольный HTML-код · виджет · iframe',
      ctaLabel: 'Открыть редактор',
    };
  }

  if (firstVisible.type === 'quiz') {
    const titleLines = htmlToLines(firstVisible.content.title);
    const subtitle = htmlToLines(firstVisible.content.subtitle).join(' ');
    const btn = htmlToLines(firstVisible.content.finalButton).join(' ');
    return {
      headlineLines: splitHeadlineIntoTwoLines(titleLines, landing.title),
      subtitle: subtitle || 'Ответьте на вопросы и получите подборку',
      ctaLabel: btn || 'Получить подборку',
    };
  }

  if (firstVisible.type === 'calculator') {
    const titleLines = htmlToLines(firstVisible.content.title);
    const subtitle = htmlToLines(firstVisible.content.subtitle).join(' ');
    const btn = htmlToLines(firstVisible.content.buttonText).join(' ');
    return {
      headlineLines: splitHeadlineIntoTwoLines(titleLines, landing.title),
      subtitle: subtitle || 'Рассчитайте стоимость пакета занятий',
      ctaLabel: btn || 'Оставить заявку',
    };
  }

  if (firstVisible.type === 'groups') {
    const titleLines = htmlToLines(firstVisible.content.title);
    const subtitle = htmlToLines(firstVisible.content.subtitle).join(' ');
    const btn = htmlToLines(firstVisible.content.buttonText).join(' ');
    return {
      headlineLines: splitHeadlineIntoTwoLines(titleLines, landing.title),
      subtitle: subtitle || 'Запись открыта — осталось немного мест',
      ctaLabel: btn || 'Записаться',
    };
  }

  if (firstVisible.type === 'videoReviews') {
    const titleLines = htmlToLines(firstVisible.content.title);
    const subtitle = htmlToLines(firstVisible.content.subtitle).join(' ');
    return {
      headlineLines: splitHeadlineIntoTwoLines(titleLines, landing.title),
      subtitle: subtitle || 'Видео-отзывы родителей и учеников',
      ctaLabel: 'Смотреть видео',
    };
  }

  if (firstVisible.type === 'ratings') {
    const titleLines = htmlToLines(firstVisible.content.title);
    const subtitle = htmlToLines(firstVisible.content.subtitle).join(' ');
    return {
      headlineLines: splitHeadlineIntoTwoLines(titleLines, landing.title),
      subtitle: subtitle || 'Оценки и отзывы на независимых площадках',
      ctaLabel: 'Смотреть отзывы',
    };
  }

  if (firstVisible.type === 'guarantee') {
    const titleLines = htmlToLines(firstVisible.content.title);
    const description = htmlToLines(firstVisible.content.description).join(' ');
    return {
      headlineLines: splitHeadlineIntoTwoLines(titleLines, landing.title),
      subtitle: description || 'Вернём деньги, если не понравится',
      ctaLabel: 'Записаться без риска',
    };
  }

  if (firstVisible.type === 'promo') {
    const titleLines = htmlToLines(firstVisible.content.title);
    const description = htmlToLines(firstVisible.content.description).join(' ');
    return {
      headlineLines: splitHeadlineIntoTwoLines(titleLines, landing.title),
      subtitle: description || 'Скидка по промокоду на первый месяц',
      ctaLabel: firstVisible.code.trim() || 'Копировать код',
    };
  }

  if (firstVisible.type === 'salaries') {
    const titleLines = htmlToLines(firstVisible.content.title);
    const subtitle = htmlToLines(firstVisible.content.subtitle).join(' ');
    return {
      headlineLines: splitHeadlineIntoTwoLines(titleLines, landing.title),
      subtitle: subtitle || firstVisible.note || 'Уровни и зарплаты по опыту',
      ctaLabel: 'Узнать подробнее',
    };
  }

  if (firstVisible.type === 'roadmap') {
    const titleLines = htmlToLines(firstVisible.content.title);
    const subtitle = htmlToLines(firstVisible.content.subtitle).join(' ');
    return {
      headlineLines: splitHeadlineIntoTwoLines(titleLines, landing.title),
      subtitle: subtitle || 'Пошаговый маршрут обучения по этапам',
      ctaLabel: 'Узнать подробнее',
    };
  }

  if (firstVisible.type === 'articles') {
    const titleLines = htmlToLines(firstVisible.content.title);
    const subtitle = htmlToLines(firstVisible.content.subtitle).join(' ');
    return {
      headlineLines: splitHeadlineIntoTwoLines(titleLines, landing.title),
      subtitle: subtitle || 'Полезные статьи, истории и новости',
      ctaLabel: 'Читать статьи',
    };
  }

  if (firstVisible.type === 'promoBar') {
    const textLines = htmlToLines(firstVisible.content.text);
    return {
      headlineLines: splitHeadlineIntoTwoLines(textLines, landing.title),
      subtitle: firstVisible.badge || 'Промо-полоса над меню',
      ctaLabel: firstVisible.ctaLabel || 'Перейти',
    };
  }

  if (firstVisible.type === 'anchorMenu') {
    const labels = firstVisible.items.map((it) => it.label.trim()).filter(Boolean);
    return {
      headlineLines: splitHeadlineIntoTwoLines([landing.title], landing.title),
      subtitle: labels.slice(0, 4).join(' · ') || 'Якорная навигация по секциям',
      ctaLabel: firstVisible.ctaLabel || 'Записаться',
    };
  }

  if (firstVisible.type === 'floatingButton') {
    return {
      headlineLines: splitHeadlineIntoTwoLines([landing.title], landing.title),
      subtitle: 'Плавающая кнопка связи поверх контента',
      ctaLabel: firstVisible.label.trim() || 'Написать',
    };
  }

  if (firstVisible.type === 'footer') {
    const brandLines = htmlToLines(firstVisible.content.brand);
    const taglineText = htmlToLines(firstVisible.content.tagline).join(' ').trim();
    return {
      headlineLines: splitHeadlineIntoTwoLines(brandLines, landing.title),
      subtitle: taglineText || 'Подвал сайта',
      ctaLabel: 'Перейти',
    };
  }

  if (firstVisible.type === 'fullImage') {
    const titleLines = htmlToLines(firstVisible.content.title);
    const subtitleText = htmlToLines(firstVisible.content.subtitle).join(' ').trim();
    const btnText = htmlToLines(firstVisible.content.buttonText).join(' ').trim();
    return {
      headlineLines: splitHeadlineIntoTwoLines(titleLines, landing.title),
      subtitle: subtitleText || 'Фото на всю ширину',
      ctaLabel: btnText || 'Записаться',
    };
  }

  if (firstVisible.type === 'media') {
    const titleLines = htmlToLines(firstVisible.content.title);
    const subtitleText = htmlToLines(firstVisible.content.subtitle).join(' ').trim();
    return {
      headlineLines: splitHeadlineIntoTwoLines(titleLines, landing.title),
      subtitle: subtitleText || 'Ролик и галерея с занятий',
      ctaLabel: 'Смотреть видео',
    };
  }

  if (firstVisible.type === 'image') {
    const caption = firstVisible.placeholder.trim();
    return {
      headlineLines: splitHeadlineIntoTwoLines([landing.title], landing.title),
      subtitle: caption || 'Изображение на странице',
      ctaLabel: 'Подробнее',
    };
  }

  if (firstVisible.type === 'video') {
    const titleLines = htmlToLines(firstVisible.content.title);
    const subtitleText = htmlToLines(firstVisible.content.subtitle).join(' ').trim();
    return {
      headlineLines: splitHeadlineIntoTwoLines(titleLines, landing.title),
      subtitle: subtitleText || '3 минуты о формате занятий',
      ctaLabel: 'Смотреть видео',
    };
  }

  const titleLines = htmlToLines(firstVisible.content.title);
  const eyebrowText =
    firstVisible.type === 'cta' ||
    firstVisible.type === 'stats' ||
    firstVisible.type === 'merits' ||
    firstVisible.type === 'gallery' ||
    firstVisible.type === 'timer' ||
    firstVisible.type === 'pricingTable' ||
    firstVisible.type === 'zigzag' ||
    firstVisible.type === 'cardsGrid' ||
    firstVisible.type === 'tabs' ||
    firstVisible.type === 'checklist' ||
    firstVisible.type === 'audience' ||
    firstVisible.type === 'schedule' ||
    firstVisible.type === 'beforeAfter' ||
    firstVisible.type === 'bonuses' ||
    firstVisible.type === 'subscribe'
      ? ''
      : htmlToLines(firstVisible.content.eyebrow).join(' · ');
  const subtitleText = htmlToLines(
    firstVisible.type === 'platform' ||
      firstVisible.type === 'textPhoto' ||
      firstVisible.type === 'certificate' ||
      firstVisible.type === 'subscribe'
      ? firstVisible.content.description
      : firstVisible.type === 'tabs'
        ? (firstVisible.items[0]?.title ?? '')
        : firstVisible.content.subtitle,
  ).join(' ');
  const primaryBtnText = htmlToLines(
    firstVisible.type === 'leadForm'
      ? firstVisible.content.submitButton
      : firstVisible.type === 'pricing' ||
          firstVisible.type === 'cta' ||
          firstVisible.type === 'platform' ||
          firstVisible.type === 'timer' ||
          firstVisible.type === 'textPhoto' ||
          firstVisible.type === 'subscribe'
        ? firstVisible.content.buttonText
        : firstVisible.type === 'carousel' ||
            firstVisible.type === 'grid' ||
            firstVisible.type === 'stats' ||
            firstVisible.type === 'merits' ||
            firstVisible.type === 'steps' ||
            firstVisible.type === 'teachers' ||
            firstVisible.type === 'heading' ||
            firstVisible.type === 'features' ||
            firstVisible.type === 'courses' ||
            firstVisible.type === 'reviews' ||
            firstVisible.type === 'locations' ||
            firstVisible.type === 'contacts' ||
            firstVisible.type === 'faq' ||
            firstVisible.type === 'gallery' ||
            firstVisible.type === 'pricingTable' ||
            firstVisible.type === 'zigzag' ||
            firstVisible.type === 'cardsGrid' ||
            firstVisible.type === 'tabs' ||
            firstVisible.type === 'checklist' ||
            firstVisible.type === 'audience' ||
            firstVisible.type === 'schedule' ||
            firstVisible.type === 'beforeAfter' ||
            firstVisible.type === 'bonuses' ||
            firstVisible.type === 'certificate'
          ? 'Оставить заявку'
          : firstVisible.content.primaryButton,
  ).join(' ');

  return {
    headlineLines: splitHeadlineIntoTwoLines(titleLines, landing.title),
    subtitle: eyebrowText || subtitleText || 'Очно и онлайн · первый урок бесплатно',
    ctaLabel: primaryBtnText || 'Узнать подробнее',
  };
}

export function formatLandingsCount(count: number): string {
  const mod100 = count % 100;
  const mod10 = count % 10;
  if (mod100 >= 11 && mod100 <= 14) return `${count} лендингов`;
  if (mod10 === 1) return `${count} лендинг`;
  if (mod10 >= 2 && mod10 <= 4) return `${count} лендинга`;
  return `${count} лендингов`;
}

export function formatBlocksCount(count: number): string {
  const mod100 = count % 100;
  const mod10 = count % 10;
  if (mod100 >= 11 && mod100 <= 14) return `${count} блоков`;
  if (mod10 === 1) return `${count} блок`;
  if (mod10 >= 2 && mod10 <= 4) return `${count} блока`;
  return `${count} блоков`;
}

export function formatUpdatedAt(timestamp: number): string {
  const date = new Date(timestamp);
  const now = new Date();
  const hh = String(date.getHours()).padStart(2, '0');
  const mm = String(date.getMinutes()).padStart(2, '0');

  const isSameDay =
    date.getFullYear() === now.getFullYear() &&
    date.getMonth() === now.getMonth() &&
    date.getDate() === now.getDate();

  if (isSameDay) {
    return `сегодня ${hh}:${mm}`;
  }

  const yesterday = new Date(now);
  yesterday.setDate(now.getDate() - 1);
  const isYesterday =
    date.getFullYear() === yesterday.getFullYear() &&
    date.getMonth() === yesterday.getMonth() &&
    date.getDate() === yesterday.getDate();

  if (isYesterday) {
    return `вчера ${hh}:${mm}`;
  }

  const formattedDate = date.toLocaleDateString('ru-RU', {
    day: 'numeric',
    month: 'short',
  });
  return `${formattedDate} ${hh}:${mm}`;
}
