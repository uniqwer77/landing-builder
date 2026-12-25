import type { LucideIcon } from 'lucide-react';
import { AlignJustify, AppWindow, ArrowLeftRight, Award, BarChart2, BarChart3, Briefcase, Building2, Calculator, Calendar, Check, Code2, Columns3, Download, Flag, Folder, Gift, Zap, GraduationCap, Grid2x2, FileText, HelpCircle, Link2, Mail, Map, MapPin, Menu, MousePointer2, Image, LayoutGrid, Monitor, Newspaper, Phone, Play, GalleryHorizontal, Quote, Send, SeparatorHorizontal, Shield, Star, Table, Timer, Type, Users } from 'lucide-react';

export type BlockType =
  | 'leadForm' | 'pricing' | 'freeCanvas' | 'fullImage' | 'cover'
  | 'cta' | 'carousel' | 'grid' | 'platform' | 'stats' | 'merits' | 'steps' | 'teachers' | 'heading' | 'features' | 'courses' | 'reviews' | 'locations' | 'contacts' | 'faq' | 'media' | 'image' | 'menu' | 'textCols' | 'textPhoto' | 'zigzag' | 'cardsGrid' | 'tabs' | 'checklist' | 'audience' | 'author' | 'schedule' | 'beforeAfter' | 'bonuses' | 'certificate' | 'subscribe' | 'marquee' | 'files' | 'table' | 'html' | 'quiz' | 'calculator' | 'groups' | 'videoReviews' | 'ratings' | 'guarantee' | 'promo' | 'salaries' | 'roadmap' | 'articles' | 'promoBar' | 'anchorMenu' | 'floatingButton' | 'footer' | 'gallery' | 'video' | 'timer' | 'pricingTable' | 'logos' | 'map' | 'divider' | 'popup';

export interface CatalogItem {
  type: BlockType;
  title: string;
  hint: string;
  icon: LucideIcon;
  category: string;
}

export const CATALOG: CatalogItem[] = [
  { type: 'leadForm',   title: 'Лид-форма',        hint: 'Сбор заявок · ядро воронки',        icon: FileText,          category: 'Главное' },
  { type: 'pricing',    title: 'Пакеты цен',       hint: 'Тарифы со скидками',                icon: AppWindow,         category: 'Главное' },
  { type: 'freeCanvas', title: 'Свободный холст',  hint: 'Объекты · drag · размер · шрифт',   icon: MousePointer2,     category: 'Первый экран' },
  { type: 'fullImage',  title: 'Фото на всю ширину', hint: 'Полноэкранный баннер · загрузка фото', icon: Image,        category: 'Первый экран' },
  { type: 'cover',      title: 'Обложка',          hint: 'Заголовок, оффер, кнопки',          icon: GraduationCap,     category: 'Первый экран' },
  { type: 'cta',        title: 'Кнопка / CTA',     hint: 'Призыв к действию',                 icon: Zap,               category: 'Первый экран' },
  { type: 'carousel',   title: 'Карусель курсов',  hint: 'Карточки с тарифами · клик → детали', icon: GalleryHorizontal, category: 'Контент' },
  { type: 'grid',       title: 'Шахматка курсов',  hint: 'Сетка карточек · бейджи · цена',    icon: LayoutGrid,        category: 'Контент' },
  { type: 'platform',   title: 'О платформе',      hint: 'Экран платформы + выгоды',          icon: Monitor,           category: 'Контент' },
  { type: 'stats',      title: 'Числа / достижения', hint: 'Ключевые метрики и факты',        icon: BarChart2,         category: 'Контент' },
  { type: 'merits',     title: 'Заслуги · «Кстати»', hint: 'Регалии, лицензии и логотипы',    icon: Award,             category: 'Контент' },
  { type: 'steps',      title: 'Этапы обучения',   hint: 'Таймлайн · карточки · карусель',    icon: BarChart3,         category: 'Контент' },
  { type: 'teachers',   title: 'Преподаватели',    hint: 'Карточки · круглые фото · список',  icon: Users,             category: 'Контент' },
  { type: 'heading',    title: 'Заголовок + текст', hint: 'По центру · слева · сбоку · крупный', icon: Type,            category: 'Контент' },
  { type: 'features',   title: 'Преимущества',     hint: 'Карточки · без рамок · строки · тёмный', icon: Grid2x2,       category: 'Контент' },
  { type: 'courses',    title: 'Курсы / программа', hint: 'Список · карточки · тёмный',        icon: GraduationCap,     category: 'Контент' },
  { type: 'reviews',    title: 'Отзывы',           hint: 'Сетка · без рамок · тёмный',        icon: Quote,             category: 'Контент' },
  { type: 'locations',  title: 'Адреса и карта',   hint: 'Список центров · карта Яндекс / 2ГИС', icon: Map,            category: 'Контент' },
  { type: 'contacts',   title: 'Контакты и соцсети', hint: 'Карточки · полоска · строка · кнопки', icon: Phone,         category: 'Контент' },
  { type: 'faq',        title: 'Вопросы и ответы', hint: 'Список · 2 колонки · заголовок сбоку', icon: HelpCircle,      category: 'Контент' },
  { type: 'media',      title: 'Видео и фото',     hint: 'Ролик + галерея с занятий',         icon: Play,              category: 'Контент' },
  { type: 'image',      title: 'Изображение',      hint: 'В контейнере · на всю ширину · тень', icon: Image,           category: 'Контент' },
  { type: 'menu',       title: 'Меню / шапка',     hint: 'Логотип · навигация · телефон · кнопка', icon: Menu,         category: 'Ещё блоки' },
  { type: 'textCols',   title: 'Текст в колонках', hint: 'Колонки · нумерованные · цитата',   icon: Columns3,          category: 'Ещё блоки' },
  { type: 'gallery',    title: 'Галерея',          hint: 'Сетка · мозаика · слайдер',         icon: Image,             category: 'Ещё блоки' },
  { type: 'video',      title: 'Видео',            hint: 'YouTube · VK · Rutube · .mp4',      icon: Play,              category: 'Ещё блоки' },
  { type: 'timer',      title: 'Таймер',           hint: 'Обратный отсчёт до старта или акции', icon: Timer,           category: 'Ещё блоки' },
  { type: 'pricingTable', title: 'Таблица тарифов', hint: 'Сравнение планов и опций',          icon: Table,           category: 'Ещё блоки' },
  { type: 'logos',      title: 'Логотипы партнёров', hint: 'Сетка · бегущая строка',          icon: Building2,       category: 'Ещё блоки' },
  { type: 'map',        title: 'Карта',            hint: 'С текстом · на всю ширину',         icon: MapPin,          category: 'Ещё блоки' },
  { type: 'divider',    title: 'Разделитель',      hint: 'Линия · пунктир · точки · отступ',  icon: SeparatorHorizontal, category: 'Ещё блоки' },
  { type: 'popup',      title: 'Pop-up окно',      hint: 'Всплывающее окно с формой',         icon: AppWindow,           category: 'Ещё блоки' },
  { type: 'textPhoto',  title: 'Текст + фото',     hint: 'Фото справа · слева · сверху · факты', icon: Image,            category: 'Ещё блоки' },
  { type: 'zigzag',     title: 'Чередование',      hint: 'Чередование · фото слева · справа · компакт', icon: ArrowLeftRight, category: 'Ещё блоки' },
  { type: 'cardsGrid',  title: 'Сетка карточек',   hint: 'Иконки · картинки · цветные плитки', icon: LayoutGrid,       category: 'Ещё блоки' },
  { type: 'tabs',       title: 'Табы',             hint: 'Вкладки сверху · слева · пилюли',   icon: Folder,           category: 'Ещё блоки' },
  { type: 'checklist',  title: 'Чек-лист',         hint: '2/3 колонки · карточка · тёмный',   icon: Check,            category: 'Ещё блоки' },
  { type: 'audience',   title: 'Для кого',         hint: 'Карточки · с фото · список',        icon: Users,            category: 'Ещё блоки' },
  { type: 'author',     title: 'Автор / эксперт',  hint: 'Фото слева · справа · по центру · тёмный', icon: Award,     category: 'Ещё блоки' },
  { type: 'schedule',   title: 'Расписание',       hint: 'Таймлайн · таблица · карточки',     icon: Calendar,          category: 'Ещё блоки' },
  { type: 'beforeAfter', title: 'До / после',      hint: 'Две колонки · строки · тёмный',     icon: Columns3,          category: 'Ещё блоки' },
  { type: 'bonuses',    title: 'Бонусы',           hint: 'Карточки · чек-лист с итогом · тёмный', icon: Gift,          category: 'Ещё блоки' },
  { type: 'certificate', title: 'Сертификат',      hint: 'Фото справа · слева · по центру',   icon: Award,             category: 'Ещё блоки' },
  { type: 'subscribe',  title: 'Подписка',         hint: 'Полоса · карточка',                icon: Mail,              category: 'Ещё блоки' },
  { type: 'marquee',    title: 'Бегущая строка',   hint: 'Акцент · тёмный · контур',          icon: AlignJustify,      category: 'Ещё блоки' },
  { type: 'files',      title: 'Файлы',            hint: 'Список · карточки · скачивание',    icon: Download,          category: 'Ещё блоки' },
  { type: 'table',      title: 'Таблица',          hint: 'Полосатая · с линиями · карточка',  icon: Table,             category: 'Ещё блоки' },
  { type: 'html',       title: 'HTML-код',         hint: 'Свой код · виджет · iframe',        icon: Code2,             category: 'Ещё блоки' },
  { type: 'quiz',       title: 'Квиз',             hint: 'Карточка · сплит · подбор курса',   icon: HelpCircle,        category: 'Конверсия и доверие' },
  { type: 'calculator', title: 'Калькулятор',      hint: 'Расчёт стоимости · скидки за объём', icon: Calculator,       category: 'Конверсия и доверие' },
  { type: 'groups',     title: 'Набор в группы',   hint: 'Таблица · карточки · свободные места', icon: Calendar,       category: 'Конверсия и доверие' },
  { type: 'videoReviews', title: 'Видео-отзывы',   hint: 'Сетка 3/2 · карусель · YouTube',    icon: Play,              category: 'Конверсия и доверие' },
  { type: 'ratings',    title: 'Рейтинги',         hint: 'В ряд · карточки · полоса',         icon: Star,              category: 'Конверсия и доверие' },
  { type: 'guarantee',  title: 'Гарантия',         hint: 'Карточка · по центру · без рамки',  icon: Shield,            category: 'Конверсия и доверие' },
  { type: 'promo',      title: 'Промокод',         hint: 'Полоса · карточка · копирование',   icon: Gift,              category: 'Конверсия и доверие' },
  { type: 'salaries',   title: 'Зарплаты / карьера', hint: 'Полосы · карточки · уровни',      icon: Briefcase,         category: 'Конверсия и доверие' },
  { type: 'roadmap',    title: 'Карта обучения',     hint: 'Горизонтально · вертикально · карточки', icon: Flag,       category: 'Конверсия и доверие' },
  { type: 'articles',   title: 'Статьи / новости',   hint: 'Карточки · список · главная + 2',        icon: Newspaper,  category: 'Конверсия и доверие' },
  { type: 'promoBar',   title: 'Промо-полоса',       hint: 'Полоса над меню · акцент · закрытие',    icon: AlignJustify, category: 'Служебное' },
  { type: 'anchorMenu', title: 'Якорное меню',       hint: 'Липкая навигация · текст · пилюли',      icon: Link2,        category: 'Служебное' },
  { type: 'floatingButton', title: 'Плавающая кнопка', hint: 'Telegram · WhatsApp · MAX · звонок',   icon: Send,         category: 'Служебное' },
  { type: 'footer',     title: 'Подвал',             hint: 'Бренд · колонки ссылок · копирайт',      icon: AlignJustify, category: 'Служебное' },
];

export const CATALOG_BY_TYPE = Object.fromEntries(CATALOG.map((c) => [c.type, c])) as Record<BlockType, CatalogItem>;