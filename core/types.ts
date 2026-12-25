export type TextId = 'eyebrow' | 'title' | 'subtitle' | 'primaryButton' | 'secondaryButton' | 'badges';
export type ElementId = TextId | 'image';
export type DeviceMode = 'desktop' | 'tablet' | 'mobile';

export type LeadFormTextId =
  | 'eyebrow'
  | 'title'
  | 'subtitle'
  | 'formTitle'
  | 'formSubtitle'
  | 'submitButton'
  | 'privacyNote';

export type LeadFormElementId = 'eyebrow' | 'title' | 'subtitle' | 'perks' | 'formCard';

export type PricingTextId = 'eyebrow' | 'title' | 'subtitle' | 'buttonText' | 'buttonNote';

export type PricingElementId = 'eyebrow' | 'title' | 'subtitle' | 'stats' | 'packages' | 'cta';

export type CtaTextId = 'title' | 'subtitle' | 'buttonText';

export type CtaElementId = 'title' | 'subtitle' | 'button';

export type CarouselTextId = 'eyebrow' | 'title' | 'subtitle';

export type CarouselElementId = 'eyebrow' | 'title' | 'subtitle' | 'carousel';

export type CourseGridTextId = 'eyebrow' | 'title' | 'subtitle';

export type CourseGridElementId = 'eyebrow' | 'title' | 'subtitle' | 'grid';

export type PlatformTextId = 'eyebrow' | 'title' | 'description' | 'buttonText';

export type PlatformElementId =
  | 'eyebrow'
  | 'title'
  | 'description'
  | 'bullets'
  | 'button'
  | 'media';

export type StatsTextId = 'title' | 'subtitle';

export type StatsElementId = 'title' | 'subtitle' | 'grid';

export type MeritsTextId = 'title' | 'subtitle' | 'logosLabel';

export type MeritsElementId = 'title' | 'subtitle' | 'list' | 'logos';

export type StepsTextId = 'eyebrow' | 'title' | 'subtitle';

export type StepsElementId = 'eyebrow' | 'title' | 'subtitle' | 'steps';

export type TeachersTextId = 'eyebrow' | 'title' | 'subtitle';

export type TeachersElementId = 'eyebrow' | 'title' | 'subtitle' | 'grid';

export type HeadingTextId = 'eyebrow' | 'title' | 'subtitle';

export type HeadingElementId = 'eyebrow' | 'title' | 'subtitle';

export type FeaturesTextId = 'eyebrow' | 'title' | 'subtitle';

export type FeaturesElementId = 'eyebrow' | 'title' | 'subtitle' | 'grid';

export type CoursesTextId = 'eyebrow' | 'title' | 'subtitle';

export type CoursesElementId = 'eyebrow' | 'title' | 'subtitle' | 'list';

export type ReviewsTextId = 'eyebrow' | 'title' | 'subtitle';

export type ReviewsElementId = 'eyebrow' | 'title' | 'subtitle' | 'grid';

export type LocationsTextId = 'eyebrow' | 'title' | 'subtitle';

export type LocationsElementId = 'eyebrow' | 'title' | 'subtitle' | 'content';

export type ContactsTextId = 'eyebrow' | 'title' | 'subtitle' | 'brandName' | 'brandTagline';

export type ContactsElementId = 'eyebrow' | 'title' | 'subtitle' | 'content';

export type FaqTextId = 'eyebrow' | 'title' | 'subtitle';

export type FaqElementId = 'eyebrow' | 'title' | 'subtitle' | 'list';

export type MenuTextId = 'logoText' | 'phone' | 'buttonText';

export type MenuElementId = 'logo' | 'nav' | 'right';

export type TextColsTextId = 'title' | 'subtitle' | 'quote' | 'authorName' | 'authorRole';

export type TextColsElementId = 'title' | 'subtitle' | 'grid' | 'quoteCard';

export type GalleryTextId = 'title' | 'subtitle';

export type GalleryElementId = 'title' | 'subtitle' | 'gallery';

export type TimerTextId = 'title' | 'subtitle' | 'buttonText' | 'expiredText';

export type TimerElementId = 'title' | 'subtitle' | 'timer' | 'button';

export type PricingTableTextId = 'title' | 'subtitle';

export type PricingTableElementId = 'title' | 'subtitle' | 'table';

export type LogosTextId = 'label';

export type LogosElementId = 'label' | 'logos';

export type MapTextId = 'title' | 'subtitle' | 'address' | 'hint' | 'buttonText';

export type MapElementId = 'title' | 'subtitle' | 'map';

export type PopupTextId = 'title' | 'text' | 'buttonText' | 'note';

export type TextPhotoTextId = 'eyebrow' | 'title' | 'description' | 'buttonText';

export type TextPhotoElementId =
  | 'eyebrow'
  | 'title'
  | 'description'
  | 'facts'
  | 'button'
  | 'media';

export type ZigzagTextId = 'title' | 'subtitle';

export type ZigzagElementId = 'title' | 'subtitle' | 'list';

export type CardsGridTextId = 'title' | 'subtitle';

export type CardsGridElementId = 'title' | 'subtitle' | 'grid';

export type TabsTextId = 'title';

export type TabsElementId = 'title' | 'tabs';

export type ChecklistTextId = 'title' | 'subtitle';

export type ChecklistElementId = 'title' | 'subtitle' | 'list';

export type AudienceTextId = 'title' | 'subtitle';

export type AudienceElementId = 'title' | 'subtitle' | 'items';

export type AuthorTextId = 'eyebrow' | 'name' | 'role' | 'bio' | 'buttonText';

export type AuthorElementId =
  | 'media'
  | 'eyebrow'
  | 'name'
  | 'role'
  | 'bio'
  | 'achievements'
  | 'button';

export type ScheduleTextId = 'title' | 'subtitle';

export type ScheduleElementId = 'title' | 'subtitle' | 'items';

export type BeforeAfterTextId = 'title' | 'subtitle' | 'leftTitle' | 'rightTitle';

export type BeforeAfterElementId = 'title' | 'subtitle' | 'comparison';

export type BonusesTextId = 'title' | 'subtitle' | 'totalLabel' | 'totalSum';

export type BonusesElementId = 'title' | 'subtitle' | 'items' | 'summary';

export type CertificateTextId = 'eyebrow' | 'title' | 'description';

export type CertificateElementId = 'eyebrow' | 'title' | 'description' | 'points' | 'media';

export type SubscribeTextId = 'title' | 'description' | 'buttonText' | 'note';

export type SubscribeElementId = 'title' | 'description' | 'form' | 'note';

export type MarqueeElementId = 'track';

export type AnyTextId =
  | TextId
  | LeadFormTextId
  | PricingTextId
  | CtaTextId
  | CarouselTextId
  | CourseGridTextId
  | PlatformTextId
  | StatsTextId
  | MeritsTextId
  | StepsTextId
  | TeachersTextId
  | HeadingTextId
  | FeaturesTextId
  | CoursesTextId
  | ReviewsTextId
  | LocationsTextId
  | ContactsTextId
  | FaqTextId
  | MenuTextId
  | TextColsTextId
  | GalleryTextId
  | TimerTextId
  | PricingTableTextId
  | LogosTextId
  | MapTextId
  | PopupTextId
  | TextPhotoTextId
  | ZigzagTextId
  | CardsGridTextId
  | TabsTextId
  | ChecklistTextId
  | AudienceTextId
  | AuthorTextId
  | ScheduleTextId
  | BeforeAfterTextId
  | BonusesTextId
  | CertificateTextId
  | SubscribeTextId
  | TableTextId
  | CalculatorTextId
  | PromoBarTextId
  | FooterTextId
  | FullImageTextId
  | VideoTextId;
export type AnyElementId =
  | ElementId
  | LeadFormElementId
  | PricingElementId
  | CtaElementId
  | CarouselElementId
  | CourseGridElementId
  | PlatformElementId
  | StatsElementId
  | MeritsElementId
  | StepsElementId
  | TeachersElementId
  | HeadingElementId
  | FeaturesElementId
  | CoursesElementId
  | ReviewsElementId
  | LocationsElementId
  | ContactsElementId
  | FaqElementId
  | MenuElementId
  | TextColsElementId
  | GalleryElementId
  | TimerElementId
  | PricingTableElementId
  | LogosElementId
  | MapElementId
  | TextPhotoElementId
  | ZigzagElementId
  | CardsGridElementId
  | TabsElementId
  | ChecklistElementId
  | AudienceElementId
  | AuthorElementId
  | ScheduleElementId
  | BeforeAfterElementId
  | BonusesElementId
  | CertificateElementId
  | SubscribeElementId
  | MarqueeElementId
  | TableElementId
  | QuizElementId
  | CalculatorElementId
  | PromoBarElementId
  | AnchorMenuElementId
  | FooterElementId
  | FullImageElementId
  | MediaElementId
  | ImageElementId
  | VideoElementId;

export interface Offset { x: number; y: number }

export interface Size { width: number; height: number }
export interface ElementBox {
  offset?: Offset;
  size?: Size;
}

export interface DeviceBoxMap {
  offsets: Partial<Record<ElementId, Offset>>;
  sizes: Partial<Record<ElementId, Size>>;
}

export type ResponsiveBoxes = Partial<Record<DeviceMode, DeviceBoxMap>>;

export type Layout = 'split' | 'center';
export type Theme = 'auto' | 'dark' | 'light';
export type Spacing = 'compact' | 'normal' | 'spacious';

export type LeadFormLayout = 'split' | 'card';
export type LeadFormTheme = 'auto' | 'dark' | 'light' | 'accent';
export type LeadFormFieldType = 'name' | 'phone' | 'email' | 'text' | 'textarea';

export type PricingTheme = 'auto' | 'light' | 'dark';
export type PricingContentWidth = 'narrow' | 'normal' | 'wide' | 'full';

export type CtaLayout = 'band' | 'card' | 'row';
export type CtaTheme = 'auto' | 'accent' | 'dark' | 'light';
export type CtaContentWidth = 'narrow' | 'normal' | 'wide' | 'full';

export type CarouselTheme = 'auto' | 'light' | 'dark';

export type CourseGridTheme = 'auto' | 'light' | 'dark';
export type CourseGridColumns = 4 | 3 | 2;
export type CourseGridContentWidth = 'narrow' | 'normal' | 'wide' | 'full';

export type PlatformLayout = 'split' | 'big' | 'carousel' | 'gallery' | 'split-reverse';
export type PlatformTheme = 'auto' | 'light' | 'dark';
export type PlatformContentWidth = 'narrow' | 'normal' | 'wide' | 'full';

export type StatsTheme = 'auto' | 'accent' | 'dark' | 'light';
export type StatsContentWidth = 'narrow' | 'normal' | 'wide' | 'full';

export type MeritsCardStyle = 'cards' | 'list' | 'tiles';
export type MeritsIconStyle = 'tint' | 'solid' | 'plain';
export type MeritsTitlePosition = 'left' | 'top';
export type MeritsContentWidth = 'narrow' | 'normal' | 'wide' | 'full';
export type MeritsIconId =
  | 'award'
  | 'shield'
  | 'trophy'
  | 'star'
  | 'zap'
  | 'check'
  | 'rocket'
  | 'cap';

export interface MeritsItem {
  id: string;
  icon: MeritsIconId;
  heading: string;
  text: string;
}

export interface MeritsLogo {
  id: string;
  name: string;
  image: string;
}

export type StepsLayout = 'timeline' | 'cards' | 'carousel' | 'auto';
export type StepsColumns = 2 | 3 | 4;
export type StepsContentWidth = 'narrow' | 'normal' | 'wide' | 'full';

export interface StepsItem {
  id: string;
  image: string;
  title: string;
  description: string;
}

export type TeachersLayout = 'cards' | 'round' | 'list';
export type TeachersContentWidth = 'narrow' | 'normal' | 'wide' | 'full';

export type HeadingLayout = 'center' | 'left' | 'split' | 'big';
export type HeadingAlign = 'left' | 'center';
export type HeadingContentWidth = 'narrow' | 'normal' | 'wide' | 'full';

export type FeaturesLayout = 'cards4' | 'cards3' | 'plain' | 'numbered' | 'rows' | 'dark';
export type FeaturesTheme = 'auto' | 'light' | 'dark';
export type FeaturesContentWidth = 'narrow' | 'normal' | 'wide' | 'full';

export interface FeaturesItem {
  id: string;
  title: string;
  description: string;
}

export type CoursesLayout = 'list' | 'cards' | 'dark';
export type CoursesTheme = 'auto' | 'light' | 'dark';
export type CoursesContentWidth = 'narrow' | 'normal' | 'wide' | 'full';

export interface CoursesItem {
  id: string;
  tag: string;
  title: string;
  description: string;
  lessons: string;
  hours: string;
}

export type ReviewsLayout = 'grid3' | 'grid2' | 'plain' | 'dark';
export type ReviewsTheme = 'auto' | 'light' | 'dark';
export type ReviewsContentWidth = 'narrow' | 'normal' | 'wide' | 'full';

export interface ReviewsItem {
  id: string;
  name: string;
  role: string;
  text: string;
  sourceLabel: string;
  sourceUrl: string;
}

export type LocationsLayout = 'right' | 'left' | 'top' | 'cards' | 'overlay';
export type LocationsContentWidth = 'narrow' | 'normal' | 'wide' | 'full';

export interface LocationsItem {
  id: string;
  name: string;
  address: string;
  phone: string;
  hours: string;
}

export type ContactsLayout = 'cards' | 'bar' | 'inline' | 'buttons';
export type ContactsColumns = 2 | 3 | 4;
export type ContactsContentWidth = 'narrow' | 'normal' | 'wide' | 'full';
export type ContactChannelType =
  | 'phone'
  | 'telegram'
  | 'max'
  | 'whatsapp'
  | 'vk'
  | 'email'
  | 'website';

export interface ContactsItem {
  id: string;
  channel: ContactChannelType;
  label: string;
  value: string;
  href: string;
}

export interface ContactsNavLink {
  id: string;
  label: string;
  href: string;
}

export type FaqLayout = 'list' | 'cols' | 'split';
export type FaqContentWidth = 'narrow' | 'normal' | 'wide' | 'full';

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export type MenuTheme = 'auto' | 'light' | 'dark' | 'accent';
export type MenuAlign = 'left' | 'center';

export interface MenuNavItem {
  id: string;
  label: string;
  href: string;
}

export type TextColsMode = 'cols' | 'quote';
export type TextColsAlign = 'left' | 'center';
export type TextColsQuoteSize = 'md' | 'lg';
export type TextColsContentWidth = 'narrow' | 'normal' | 'wide' | 'full';

export interface TextColsItem {
  id: string;
  title: string;
  text: string;
}

export type GalleryLayout = 'grid' | 'slider' | 'masonry';
export type GalleryColumns = 2 | 3 | 4 | 5;
export type GalleryAspect = '1:1' | '4:3' | '3:2' | '16:9';
export type GalleryContentWidth = 'narrow' | 'normal' | 'wide' | 'full';

export interface GalleryItem {
  id: string;
  caption: string;
  image: string;
}

export interface TeachersItem {
  id: string;
  image: string;
  name: string;
  role: string;
  bio: string;
}

export interface StatsMetric {
  id: string;
  value: string;
  suffix: string;
  label: string;
}

export interface PlatformScreen {
  id: string;
  caption: string;
}

export interface PlatformBullet {
  id: string;
  text: string;
}

export interface CourseGridCard {
  id: string;
  image: string;
  /** Возрасты через запятую (например, «8–10 лет, 11–12 лет»). */
  ages: string;
  /** Заголовок на обложке карточки. */
  title: string;
  /** Цвет заголовка на обложке (HEX). */
  titleColor: string;
  /** Описание на обложке карточки. */
  description: string;
  /** Название курса под картинкой. */
  name: string;
  /** Цена курса. */
  price: string;
}

export interface PricingStat {
  id: string;
  label: string;
  value: string;
}

export interface PricingPackage {
  id: string;
  name: string;
  price: string;
  oldPrice: string;
  discount: string;
  note: string;
  featured: boolean;
}

export interface CarouselCourseStat {
  id: string;
  label: string;
  value: string;
}

export interface CarouselCourseTariff {
  id: string;
  name: string;
  price: string;
  oldPrice: string;
  discount: string;
}

export interface CarouselCourse {
  id: string;
  image: string;
  imagePlaceholder: string;
  category: string;
  ageBadge: string;
  title: string;
  age: string;
  description: string;
  price: string;
  lessons: string;
  duration: string;
  stats: CarouselCourseStat[];
  tariffs: CarouselCourseTariff[];
}

export interface LeadFormField {
  id: string;
  type: LeadFormFieldType;
  label: string;
  placeholder: string;
  required: boolean;
  enabled: boolean;
}

export interface LeadFormConsent {
  id: string;
  text: string;
  linkText: string;
  linkHref: string;
  required: boolean;
  enabled: boolean;
  defaultChecked: boolean;
}

export interface ImageData {
  src?: string;
  width?: number | string;
  height?: number | string;
}

export interface SiteStyle {
  theme: Theme;
  accentColor: string;
  textColor: string;
  backgroundColor: string;
  headingFont: string;
  bodyFont: string;
  borderRadius: number;
}

export interface CoverBlock {
  id: string;
  type: 'cover';
  layout: Layout;
  theme: Theme;
  spacing: Spacing;
  showImage: boolean;
  content: Record<TextId, string>;
  responsive: ResponsiveBoxes;
  image: ImageData;
  hidden: boolean;
}

export interface LeadFormBlock {
  id: string;
  type: 'leadForm';
  layout: LeadFormLayout;
  theme: LeadFormTheme;
  spacing: Spacing;
  showEyebrow: boolean;
  showPerks: boolean;
  showPrivacyNote: boolean;
  content: Record<LeadFormTextId, string>;
  perks: string[];
  fields: LeadFormField[];
  consents: LeadFormConsent[];
  successTitle: string;
  successMessage: string;
  redirectUrl: string;
  offsets: Partial<Record<LeadFormElementId, Offset>>;
  sizes: Partial<Record<LeadFormElementId, Size>>;
  hidden: boolean;
}

export interface PricingBlock {
  id: string;
  type: 'pricing';
  theme: PricingTheme;
  spacing: Spacing;
  contentWidth: PricingContentWidth;
  /** Собственный акцентный цвет блока (HEX). Пустая строка — берёт акцент сайта. */
  accentColor: string;
  showStats: boolean;
  content: Record<PricingTextId, string>;
  stats: PricingStat[];
  packages: PricingPackage[];
  offsets: Partial<Record<PricingElementId, Offset>>;
  sizes: Partial<Record<PricingElementId, Size>>;
  hidden: boolean;
}

export interface CtaBlock {
  id: string;
  type: 'cta';
  layout: CtaLayout;
  theme: CtaTheme;
  spacing: Spacing;
  contentWidth: CtaContentWidth;
  /** Собственный цвет кнопки (HEX). Пустая строка — цвет по умолчанию для темы блока. */
  buttonColor: string;
  content: Record<CtaTextId, string>;
  offsets: Partial<Record<CtaElementId, Offset>>;
  sizes: Partial<Record<CtaElementId, Size>>;
  hidden: boolean;
}

export interface CarouselBlock {
  id: string;
  type: 'carousel';
  theme: CarouselTheme;
  spacing: Spacing;
  /** Собственный акцентный цвет блока (HEX). Пустая строка — берёт акцент сайта. */
  accentColor: string;
  autoplay: boolean;
  /** Интервал автопрокрутки в секундах (2–10). */
  autoplaySpeed: number;
  content: Record<CarouselTextId, string>;
  courses: CarouselCourse[];
  offsets: Partial<Record<CarouselElementId, Offset>>;
  sizes: Partial<Record<CarouselElementId, Size>>;
  hidden: boolean;
}

export interface CourseGridBlock {
  id: string;
  type: 'grid';
  theme: CourseGridTheme;
  columns: CourseGridColumns;
  spacing: Spacing;
  contentWidth: CourseGridContentWidth;
  /** Собственный акцентный цвет блока (HEX). Пустая строка — берёт акцент сайта. */
  accentColor: string;
  /** Текст бейджа бренда на каждой карточке. */
  brand: string;
  content: Record<CourseGridTextId, string>;
  cards: CourseGridCard[];
  offsets: Partial<Record<CourseGridElementId, Offset>>;
  sizes: Partial<Record<CourseGridElementId, Size>>;
  hidden: boolean;
}

export interface PlatformBlock {
  id: string;
  type: 'platform';
  layout: PlatformLayout;
  theme: PlatformTheme;
  spacing: Spacing;
  contentWidth: PlatformContentWidth;
  /** Собственный акцентный цвет блока (HEX). Пустая строка — берёт акцент сайта. */
  accentColor: string;
  content: Record<PlatformTextId, string>;
  screens: PlatformScreen[];
  bullets: PlatformBullet[];
  offsets: Partial<Record<PlatformElementId, Offset>>;
  sizes: Partial<Record<PlatformElementId, Size>>;
  hidden: boolean;
}

export interface StatsBlock {
  id: string;
  type: 'stats';
  theme: StatsTheme;
  spacing: Spacing;
  contentWidth: StatsContentWidth;
  /** Собственный акцентный цвет блока (HEX). Пустая строка — берёт акцент сайта. */
  accentColor: string;
  content: Record<StatsTextId, string>;
  metrics: StatsMetric[];
  offsets: Partial<Record<StatsElementId, Offset>>;
  sizes: Partial<Record<StatsElementId, Size>>;
  hidden: boolean;
}

export interface MeritsBlock {
  id: string;
  type: 'merits';
  theme: Theme;
  cardStyle: MeritsCardStyle;
  iconStyle: MeritsIconStyle;
  titlePosition: MeritsTitlePosition;
  spacing: Spacing;
  contentWidth: MeritsContentWidth;
  /** Собственный акцентный цвет блока (HEX). Пустая строка — берёт акцент сайта. */
  accentColor: string;
  showLogos: boolean;
  content: Record<MeritsTextId, string>;
  items: MeritsItem[];
  logos: MeritsLogo[];
  offsets: Partial<Record<MeritsElementId, Offset>>;
  sizes: Partial<Record<MeritsElementId, Size>>;
  hidden: boolean;
}

export interface StepsBlock {
  id: string;
  type: 'steps';
  theme: Theme;
  layout: StepsLayout;
  columns: StepsColumns;
  spacing: Spacing;
  contentWidth: StepsContentWidth;
  /** Собственный акцентный цвет блока (HEX). Пустая строка — берёт акцент сайта. */
  accentColor: string;
  content: Record<StepsTextId, string>;
  items: StepsItem[];
  offsets: Partial<Record<StepsElementId, Offset>>;
  sizes: Partial<Record<StepsElementId, Size>>;
  hidden: boolean;
}

export interface TeachersBlock {
  id: string;
  type: 'teachers';
  theme: Theme;
  layout: TeachersLayout;
  spacing: Spacing;
  contentWidth: TeachersContentWidth;
  content: Record<TeachersTextId, string>;
  items: TeachersItem[];
  offsets: Partial<Record<TeachersElementId, Offset>>;
  sizes: Partial<Record<TeachersElementId, Size>>;
  hidden: boolean;
}

export interface HeadingBlock {
  id: string;
  type: 'heading';
  layout: HeadingLayout;
  align: HeadingAlign;
  theme: Theme;
  spacing: Spacing;
  contentWidth: HeadingContentWidth;
  content: Record<HeadingTextId, string>;
  offsets: Partial<Record<HeadingElementId, Offset>>;
  sizes: Partial<Record<HeadingElementId, Size>>;
  hidden: boolean;
}

export interface FeaturesBlock {
  id: string;
  type: 'features';
  layout: FeaturesLayout;
  theme: FeaturesTheme;
  spacing: Spacing;
  contentWidth: FeaturesContentWidth;
  content: Record<FeaturesTextId, string>;
  items: FeaturesItem[];
  offsets: Partial<Record<FeaturesElementId, Offset>>;
  sizes: Partial<Record<FeaturesElementId, Size>>;
  hidden: boolean;
}

export interface CoursesBlock {
  id: string;
  type: 'courses';
  layout: CoursesLayout;
  theme: CoursesTheme;
  spacing: Spacing;
  contentWidth: CoursesContentWidth;
  content: Record<CoursesTextId, string>;
  items: CoursesItem[];
  offsets: Partial<Record<CoursesElementId, Offset>>;
  sizes: Partial<Record<CoursesElementId, Size>>;
  hidden: boolean;
}

export interface ReviewsBlock {
  id: string;
  type: 'reviews';
  layout: ReviewsLayout;
  theme: ReviewsTheme;
  spacing: Spacing;
  contentWidth: ReviewsContentWidth;
  content: Record<ReviewsTextId, string>;
  items: ReviewsItem[];
  offsets: Partial<Record<ReviewsElementId, Offset>>;
  sizes: Partial<Record<ReviewsElementId, Size>>;
  hidden: boolean;
}

export interface LocationsBlock {
  id: string;
  type: 'locations';
  layout: LocationsLayout;
  theme: Theme;
  spacing: Spacing;
  contentWidth: LocationsContentWidth;
  /** Собственный акцентный цвет блока (HEX). Пустая строка — берёт акцент сайта. */
  accentColor: string;
  /** Ссылка-iframe на Яндекс.Карты / 2ГИС (или вставленный HTML-код iframe). */
  mapUrl: string;
  /** Скриншот карты (Data URL или URL изображения). */
  mapImage: string;
  content: Record<LocationsTextId, string>;
  items: LocationsItem[];
  offsets: Partial<Record<LocationsElementId, Offset>>;
  sizes: Partial<Record<LocationsElementId, Size>>;
  hidden: boolean;
}

export interface ContactsBlock {
  id: string;
  type: 'contacts';
  layout: ContactsLayout;
  theme: Theme;
  columns: ContactsColumns;
  spacing: Spacing;
  contentWidth: ContactsContentWidth;
  /** Собственный акцентный цвет блока (HEX). Пустая строка — берёт акцент сайта. */
  accentColor: string;
  content: Record<ContactsTextId, string>;
  items: ContactsItem[];
  navLinks: ContactsNavLink[];
  offsets: Partial<Record<ContactsElementId, Offset>>;
  sizes: Partial<Record<ContactsElementId, Size>>;
  hidden: boolean;
}

export interface FaqBlock {
  id: string;
  type: 'faq';
  layout: FaqLayout;
  theme: Theme;
  spacing: Spacing;
  contentWidth: FaqContentWidth;
  content: Record<FaqTextId, string>;
  items: FaqItem[];
  offsets: Partial<Record<FaqElementId, Offset>>;
  sizes: Partial<Record<FaqElementId, Size>>;
  hidden: boolean;
}

export interface MenuBlock {
  id: string;
  type: 'menu';
  theme: MenuTheme;
  align: MenuAlign;
  bordered: boolean;
  spacing: Spacing;
  /** Логотип картинкой (Data URL или URL). Если пусто — показывается квадратный знак + название. */
  logoImage: string;
  content: Record<MenuTextId, string>;
  items: MenuNavItem[];
  offsets: Partial<Record<MenuElementId, Offset>>;
  sizes: Partial<Record<MenuElementId, Size>>;
  hidden: boolean;
}

export interface TextColsBlock {
  id: string;
  type: 'textCols';
  mode: TextColsMode;
  numbered: boolean;
  headAlign: TextColsAlign;
  quoteAlign: TextColsAlign;
  quoteSize: TextColsQuoteSize;
  theme: Theme;
  spacing: Spacing;
  contentWidth: TextColsContentWidth;
  content: Record<TextColsTextId, string>;
  items: TextColsItem[];
  offsets: Partial<Record<TextColsElementId, Offset>>;
  sizes: Partial<Record<TextColsElementId, Size>>;
  hidden: boolean;
}

export interface GalleryBlock {
  id: string;
  type: 'gallery';
  layout: GalleryLayout;
  columns: GalleryColumns;
  aspect: GalleryAspect;
  gap: number;
  theme: Theme;
  spacing: Spacing;
  contentWidth: GalleryContentWidth;
  content: Record<GalleryTextId, string>;
  items: GalleryItem[];
  offsets: Partial<Record<GalleryElementId, Offset>>;
  sizes: Partial<Record<GalleryElementId, Size>>;
  hidden: boolean;
}

export type TimerTheme = Theme | 'accent';

export interface TimerBlock {
  id: string;
  type: 'timer';
  theme: TimerTheme;
  spacing: Spacing;
  targetDate: string;
  showDays: boolean;
  content: Record<TimerTextId, string>;
  offsets: Partial<Record<TimerElementId, Offset>>;
  sizes: Partial<Record<TimerElementId, Size>>;
  hidden: boolean;
}

export type PricingTableVariant = 'classic' | 'striped' | 'cards';
export type PricingTableContentWidth = 'narrow' | 'normal' | 'wide' | 'full';

export interface PricingTablePlan {
  id: string;
  name: string;
  price: string;
  period: string;
  buttonText: string;
  featured: boolean;
}

export interface PricingTableRow {
  id: string;
  label: string;
  values: string[];
}

export interface PricingTableBlock {
  id: string;
  type: 'pricingTable';
  variant: PricingTableVariant;
  theme: Theme;
  spacing: Spacing;
  contentWidth: PricingTableContentWidth;
  /** Собственный акцентный цвет таблицы (HEX). Пустая строка — берёт акцент сайта. */
  accentColor: string;
  content: Record<PricingTableTextId, string>;
  plans: PricingTablePlan[];
  rows: PricingTableRow[];
  offsets: Partial<Record<PricingTableElementId, Offset>>;
  sizes: Partial<Record<PricingTableElementId, Size>>;
  hidden: boolean;
}

export type LogosLayout = 'grid' | 'marquee';

export interface LogosItem {
  id: string;
  name: string;
  image: string;
}

export interface LogosBlock {
  id: string;
  type: 'logos';
  layout: LogosLayout;
  theme: Theme;
  grayscale: boolean;
  spacing: Spacing;
  content: Record<LogosTextId, string>;
  items: LogosItem[];
  offsets: Partial<Record<LogosElementId, Offset>>;
  sizes: Partial<Record<LogosElementId, Size>>;
  hidden: boolean;
}

export type MapView = 'card' | 'full' | 'only';
export type MapHeight = 'sm' | 'md' | 'lg';

export interface MapBlock {
  id: string;
  type: 'map';
  view: MapView;
  height: MapHeight;
  theme: Theme;
  spacing: Spacing;
  embedCode: string;
  content: Record<MapTextId, string>;
  offsets: Partial<Record<MapElementId, Offset>>;
  sizes: Partial<Record<MapElementId, Size>>;
  hidden: boolean;
}

export type DividerLineStyle = 'solid' | 'dashed' | 'dots' | 'accent';
export type DividerWidth = 'narrow' | 'normal' | 'wide' | 'full';

export interface DividerBlock {
  id: string;
  type: 'divider';
  theme: Theme;
  height: number;
  showLine: boolean;
  lineStyle: DividerLineStyle;
  color: string;
  width: DividerWidth;
  hidden: boolean;
}

export type PopupVariant = 'light' | 'dark';
export type PopupTrigger = 'timer' | 'exit' | 'immediate';

export interface PopupBlock {
  id: string;
  type: 'popup';
  variant: PopupVariant;
  theme: Theme;
  trigger: PopupTrigger;
  delaySec: number;
  placeholder: string;
  image: string;
  content: Record<PopupTextId, string>;
  hidden: boolean;
}

export type TextPhotoLayout = 'right' | 'left' | 'top';
export type TextPhotoContentWidth = 'narrow' | 'normal' | 'wide' | 'full';

export interface TextPhotoFact {
  id: string;
  value: string;
  label: string;
}

export interface TextPhotoBlock {
  id: string;
  type: 'textPhoto';
  layout: TextPhotoLayout;
  theme: Theme;
  spacing: Spacing;
  contentWidth: TextPhotoContentWidth;
  /** Собственный акцентный цвет блока (HEX). Пустая строка — берёт акцент сайта. */
  accentColor: string;
  /** Загруженное фото (Data URL или URL). */
  image: string;
  /** Подпись плейсхолдера, когда фото не загружено. */
  imagePlaceholder: string;
  content: Record<TextPhotoTextId, string>;
  facts: TextPhotoFact[];
  offsets: Partial<Record<TextPhotoElementId, Offset>>;
  sizes: Partial<Record<TextPhotoElementId, Size>>;
  hidden: boolean;
}

export type ZigzagLayout = 'zigzag' | 'left' | 'right' | 'compact';
export type ZigzagContentWidth = 'narrow' | 'normal' | 'wide' | 'full';

export interface ZigzagItem {
  id: string;
  title: string;
  text: string;
  /** Загруженное фото (Data URL или URL). */
  image: string;
  /** Подпись плейсхолдера, когда фото не загружено. */
  imagePlaceholder: string;
}

export interface ZigzagBlock {
  id: string;
  type: 'zigzag';
  layout: ZigzagLayout;
  theme: Theme;
  spacing: Spacing;
  contentWidth: ZigzagContentWidth;
  /** Собственный акцентный цвет блока (HEX). Пустая строка — берёт акцент сайта. */
  accentColor: string;
  content: Record<ZigzagTextId, string>;
  items: ZigzagItem[];
  offsets: Partial<Record<ZigzagElementId, Offset>>;
  sizes: Partial<Record<ZigzagElementId, Size>>;
  hidden: boolean;
}

export type CardsGridLayout = 'icon' | 'image' | 'tint';
export type CardsGridColumns = 2 | 3 | 4;
export type CardsGridContentWidth = 'narrow' | 'normal' | 'wide' | 'full';

export interface CardsGridItem {
  id: string;
  title: string;
  text: string;
  /** Имя иконки (bolt, shield, briefcase, star, users, cap...). */
  icon: string;
  /** Загруженное фото (Data URL или URL) для вида «Картинки». */
  image: string;
}

export interface CardsGridBlock {
  id: string;
  type: 'cardsGrid';
  layout: CardsGridLayout;
  columns: CardsGridColumns;
  theme: Theme;
  spacing: Spacing;
  contentWidth: CardsGridContentWidth;
  /** Собственный акцентный цвет блока (HEX). Пустая строка — берёт акцент сайта. */
  accentColor: string;
  content: Record<CardsGridTextId, string>;
  items: CardsGridItem[];
  offsets: Partial<Record<CardsGridElementId, Offset>>;
  sizes: Partial<Record<CardsGridElementId, Size>>;
  hidden: boolean;
}

export type TabsLayout = 'top' | 'side' | 'pills';
export type TabsContentWidth = 'narrow' | 'normal' | 'wide' | 'full';

export interface TabsItem {
  id: string;
  /** Название вкладки на кнопке переключения. */
  label: string;
  title: string;
  text: string;
  /** Загруженное фото (Data URL или URL). */
  image: string;
  /** Подпись плейсхолдера, когда фото не загружено. */
  imagePlaceholder: string;
}

export interface TabsBlock {
  id: string;
  type: 'tabs';
  layout: TabsLayout;
  theme: Theme;
  spacing: Spacing;
  contentWidth: TabsContentWidth;
  /** Показывать ли картинку внутри активного таба. */
  showImage: boolean;
  /** Собственный акцентный цвет блока (HEX). Пустая строка — берёт акцент сайта. */
  accentColor: string;
  content: Record<TabsTextId, string>;
  items: TabsItem[];
  offsets: Partial<Record<TabsElementId, Offset>>;
  sizes: Partial<Record<TabsElementId, Size>>;
  hidden: boolean;
}

export type ChecklistLayout = 'plain' | 'card';
export type ChecklistColumns = 1 | 2 | 3;
export type ChecklistContentWidth = 'narrow' | 'normal' | 'wide' | 'full';

export interface ChecklistItem {
  id: string;
  text: string;
}

export interface ChecklistBlock {
  id: string;
  type: 'checklist';
  layout: ChecklistLayout;
  columns: ChecklistColumns;
  theme: Theme;
  spacing: Spacing;
  contentWidth: ChecklistContentWidth;
  /** Собственный акцентный цвет блока (HEX). Пустая строка — берёт акцент сайта. */
  accentColor: string;
  content: Record<ChecklistTextId, string>;
  items: ChecklistItem[];
  offsets: Partial<Record<ChecklistElementId, Offset>>;
  sizes: Partial<Record<ChecklistElementId, Size>>;
  hidden: boolean;
}

export type AudienceLayout = 'cards' | 'photo' | 'list';
export type AudienceContentWidth = 'narrow' | 'normal' | 'wide' | 'full';

export interface AudienceItem {
  id: string;
  /** Возраст или сегмент аудитории (метка-бейдж). */
  tag: string;
  title: string;
  text: string;
  /** Загруженное фото (Data URL или URL) для вида «С фото». */
  image: string;
}

export interface AudienceBlock {
  id: string;
  type: 'audience';
  layout: AudienceLayout;
  theme: Theme;
  spacing: Spacing;
  contentWidth: AudienceContentWidth;
  /** Собственный акцентный цвет блока (HEX). Пустая строка — берёт акцент сайта. */
  accentColor: string;
  content: Record<AudienceTextId, string>;
  items: AudienceItem[];
  offsets: Partial<Record<AudienceElementId, Offset>>;
  sizes: Partial<Record<AudienceElementId, Size>>;
  hidden: boolean;
}

export type AuthorLayout = 'left' | 'right' | 'center';
export type AuthorContentWidth = 'narrow' | 'normal' | 'wide' | 'full';

export interface AuthorAchievement {
  id: string;
  /** Число или короткое значение (например, «12 лет», «3 000+»). */
  value: string;
  /** Подпись под значением. */
  label: string;
}

export interface AuthorBlock {
  id: string;
  type: 'author';
  layout: AuthorLayout;
  theme: Theme;
  spacing: Spacing;
  contentWidth: AuthorContentWidth;
  /** Собственный акцентный цвет блока (HEX). Пустая строка — берёт акцент сайта. */
  accentColor: string;
  /** Загруженное фото автора (Data URL или URL). */
  image: string;
  content: Record<AuthorTextId, string>;
  achievements: AuthorAchievement[];
  offsets: Partial<Record<AuthorElementId, Offset>>;
  sizes: Partial<Record<AuthorElementId, Size>>;
  hidden: boolean;
}

export type ScheduleLayout = 'timeline' | 'table' | 'cards';
export type ScheduleContentWidth = 'narrow' | 'normal' | 'wide' | 'full';

export interface ScheduleItem {
  id: string;
  /** Время или дата (например, «11:00»). */
  time: string;
  /** Название пункта расписания. */
  title: string;
  /** Описание пункта (опционально). */
  description: string;
  /** Метка / бейдж рядом с названием (опционально). */
  tag: string;
}

export interface ScheduleBlock {
  id: string;
  type: 'schedule';
  layout: ScheduleLayout;
  theme: Theme;
  spacing: Spacing;
  contentWidth: ScheduleContentWidth;
  /** Собственный акцентный цвет блока (HEX). Пустая строка — берёт акцент сайта. */
  accentColor: string;
  content: Record<ScheduleTextId, string>;
  items: ScheduleItem[];
  offsets: Partial<Record<ScheduleElementId, Offset>>;
  sizes: Partial<Record<ScheduleElementId, Size>>;
  hidden: boolean;
}

export type BeforeAfterLayout = 'columns' | 'rows';
export type BeforeAfterContentWidth = 'narrow' | 'normal' | 'wide' | 'full';

export interface BeforeAfterItem {
  id: string;
  /** Текст пункта сравнения. */
  text: string;
}

export interface BeforeAfterBlock {
  id: string;
  type: 'beforeAfter';
  layout: BeforeAfterLayout;
  theme: Theme;
  spacing: Spacing;
  contentWidth: BeforeAfterContentWidth;
  /** Собственный акцентный цвет блока (HEX). Пустая строка — берёт акцент сайта. */
  accentColor: string;
  content: Record<BeforeAfterTextId, string>;
  leftItems: BeforeAfterItem[];
  rightItems: BeforeAfterItem[];
  offsets: Partial<Record<BeforeAfterElementId, Offset>>;
  sizes: Partial<Record<BeforeAfterElementId, Size>>;
  hidden: boolean;
}

export type BonusesLayout = 'cards' | 'total';
export type BonusesContentWidth = 'narrow' | 'normal' | 'wide' | 'full';

export interface BonusItem {
  id: string;
  /** Название бонуса. */
  title: string;
  /** Описание бонуса. */
  description: string;
  /** Зачёркнутая ценность (например, «9 900 ₽»). */
  value: string;
}

export interface BonusesBlock {
  id: string;
  type: 'bonuses';
  layout: BonusesLayout;
  theme: Theme;
  spacing: Spacing;
  contentWidth: BonusesContentWidth;
  /** Собственный акцентный цвет блока (HEX). Пустая строка — берёт акцент сайта. */
  accentColor: string;
  content: Record<BonusesTextId, string>;
  items: BonusItem[];
  offsets: Partial<Record<BonusesElementId, Offset>>;
  sizes: Partial<Record<BonusesElementId, Size>>;
  hidden: boolean;
}

export type CertificateLayout = 'right' | 'left' | 'center';
export type CertificateContentWidth = 'narrow' | 'normal' | 'wide' | 'full';

export interface CertificatePoint {
  id: string;
  /** Текст пункта списка. */
  text: string;
}

export interface CertificateBlock {
  id: string;
  type: 'certificate';
  layout: CertificateLayout;
  theme: Theme;
  spacing: Spacing;
  contentWidth: CertificateContentWidth;
  /** Собственный акцентный цвет блока (HEX). Пустая строка — берёт акцент сайта. */
  accentColor: string;
  /** Загруженное изображение сертификата (Data URL или URL). Пустая строка — плейсхолдер. */
  image: string;
  /** Подпись внутри плейсхолдера, когда изображение не загружено. */
  imagePlaceholder: string;
  content: Record<CertificateTextId, string>;
  points: CertificatePoint[];
  offsets: Partial<Record<CertificateElementId, Offset>>;
  sizes: Partial<Record<CertificateElementId, Size>>;
  hidden: boolean;
}

export type SubscribeLayout = 'band' | 'card';
export type SubscribeContentWidth = 'narrow' | 'normal' | 'wide' | 'full';

export interface SubscribeBlock {
  id: string;
  type: 'subscribe';
  layout: SubscribeLayout;
  theme: Theme;
  spacing: Spacing;
  contentWidth: SubscribeContentWidth;
  /** Собственный акцентный цвет блока (HEX). Пустая строка — берёт акцент сайта. */
  accentColor: string;
  /** Плейсхолдер поля ввода email. */
  placeholder: string;
  content: Record<SubscribeTextId, string>;
  offsets: Partial<Record<SubscribeElementId, Offset>>;
  sizes: Partial<Record<SubscribeElementId, Size>>;
  hidden: boolean;
}

export type MarqueeVariant = 'accent' | 'dark' | 'outline';
export type MarqueeContentWidth = 'narrow' | 'normal' | 'wide' | 'full';

export interface MarqueeItem {
  id: string;
  /** Текст тезиса в бегущей строке. */
  text: string;
}

export interface MarqueeBlock {
  id: string;
  type: 'marquee';
  variant: MarqueeVariant;
  theme: Theme;
  /** Скорость прокрутки (1..10). */
  speed: number;
  spacing: Spacing;
  contentWidth: MarqueeContentWidth;
  /** Собственный акцентный цвет блока (HEX). Пустая строка — берёт акцент сайта. */
  accentColor: string;
  items: MarqueeItem[];
  offsets: Partial<Record<MarqueeElementId, Offset>>;
  sizes: Partial<Record<MarqueeElementId, Size>>;
  hidden: boolean;
}

export type FilesLayout = 'list' | 'cards';

export type FilesContentWidth = 'narrow' | 'normal' | 'wide' | 'full';

export type FilesTextId = 'title' | 'subtitle';

export type FilesElementId = 'title' | 'subtitle' | 'list';

export interface FilesItem {
  id: string;
  title: string;
  meta: string;
  href: string;
}

export interface FilesBlock {
  id: string;
  type: 'files';
  layout: FilesLayout;
  theme: Theme;
  spacing: Spacing;
  contentWidth: FilesContentWidth;
  /** Собственный акцентный цвет блока (HEX). Пустая строка — берёт акцент сайта. */
  accentColor: string;
  content: Record<FilesTextId, string>;
  items: FilesItem[];
  offsets: Partial<Record<FilesElementId, Offset>>;
  sizes: Partial<Record<FilesElementId, Size>>;
  hidden: boolean;
}

export type TableLayout = 'striped' | 'lines' | 'card';

export type TableContentWidth = 'narrow' | 'normal' | 'wide' | 'full';

export type TableTextId = 'title' | 'subtitle';

export type TableElementId = 'title' | 'subtitle' | 'table';

export interface TableRow {
  id: string;
  /** Ячейки строки, разделённые символом «|». */
  cells: string;
}

export interface TableBlock {
  id: string;
  type: 'table';
  layout: TableLayout;
  theme: Theme;
  spacing: Spacing;
  contentWidth: TableContentWidth;
  content: Record<TableTextId, string>;
  /** Шапка таблицы: ячейки через «|». */
  headerRow: string;
  rows: TableRow[];
  offsets: Partial<Record<TableElementId, Offset>>;
  sizes: Partial<Record<TableElementId, Size>>;
  hidden: boolean;
}

export type HtmlContentWidth = 'narrow' | 'normal' | 'wide' | 'full';

export interface HtmlBlock {
  id: string;
  type: 'html';
  theme: Theme;
  /** Рендерить блок на всю ширину без контейнера и вертикальных отступов. */
  fullWidth: boolean;
  spacing: Spacing;
  contentWidth: HtmlContentWidth;
  /** Произвольная HTML-разметка, виджет, iframe или скрипты. */
  code: string;
  hidden: boolean;
}

export type QuizLayout = 'card' | 'split';

export type QuizContentWidth = 'narrow' | 'normal' | 'wide' | 'full';

export type QuizTextId =
  | 'eyebrow'
  | 'title'
  | 'subtitle'
  | 'finalTitle'
  | 'finalText'
  | 'finalButton'
  | 'doneTitle'
  | 'doneText';

export type QuizElementId = 'eyebrow' | 'title' | 'subtitle' | 'bullets' | 'card';

export interface QuizQuestion {
  id: string;
  question: string;
  /** Варианты ответа, разделённые символом «|». */
  options: string;
}

export interface QuizBullet {
  id: string;
  text: string;
}

export interface QuizBlock {
  id: string;
  type: 'quiz';
  layout: QuizLayout;
  theme: Theme;
  spacing: Spacing;
  contentWidth: QuizContentWidth;
  /** Собственный акцентный цвет блока (HEX). Пустая строка — берёт акцент сайта. */
  accentColor: string;
  content: Record<QuizTextId, string>;
  questions: QuizQuestion[];
  bullets: QuizBullet[];
  offsets: Partial<Record<QuizElementId, Offset>>;
  sizes: Partial<Record<QuizElementId, Size>>;
  hidden: boolean;
}

export type CalculatorLayout = 'card' | 'band';

export type CalculatorContentWidth = 'narrow' | 'normal' | 'wide' | 'full';

export type CalculatorTextId =
  | 'title'
  | 'subtitle'
  | 'sliderLabel'
  | 'resultLabel'
  | 'buttonText';

export type CalculatorElementId = 'title' | 'subtitle' | 'card';

export interface CalculatorDiscount {
  id: string;
  /** Порог количества (от скольки единиц применяется скидка). */
  from: number;
  /** Размер скидки в процентах (0–99). */
  percent: number;
}

export interface CalculatorBlock {
  id: string;
  type: 'calculator';
  layout: CalculatorLayout;
  theme: Theme;
  spacing: Spacing;
  contentWidth: CalculatorContentWidth;
  /** Собственный акцентный цвет блока (HEX). Пустая строка — берёт акцент сайта. */
  accentColor: string;
  /** Единица измерения (например, «занятий», «часов»). */
  unit: string;
  min: number;
  max: number;
  step: number;
  defaultValue: number;
  pricePerUnit: number;
  discounts: CalculatorDiscount[];
  content: Record<CalculatorTextId, string>;
  offsets: Partial<Record<CalculatorElementId, Offset>>;
  sizes: Partial<Record<CalculatorElementId, Size>>;
  hidden: boolean;
}

export type GroupsLayout = 'table' | 'cards';

export type GroupsContentWidth = 'narrow' | 'normal' | 'wide' | 'full';

export type GroupsTextId = 'title' | 'subtitle' | 'buttonText';

export type GroupsElementId = 'title' | 'subtitle' | 'list';

export interface GroupItem {
  id: string;
  name: string;
  age: string;
  start: string;
  days: string;
  time: string;
  seats: number;
  price: string;
}

export interface GroupsBlock {
  id: string;
  type: 'groups';
  layout: GroupsLayout;
  theme: Theme;
  spacing: Spacing;
  contentWidth: GroupsContentWidth;
  /** Собственный акцентный цвет блока (HEX). Пустая строка — берёт акцент сайта. */
  accentColor: string;
  groups: GroupItem[];
  content: Record<GroupsTextId, string>;
  offsets: Partial<Record<GroupsElementId, Offset>>;
  sizes: Partial<Record<GroupsElementId, Size>>;
  hidden: boolean;
}

export type VideoReviewsLayout = 'grid3' | 'grid2' | 'carousel';

export type VideoReviewsContentWidth = 'narrow' | 'normal' | 'wide' | 'full';

export type VideoReviewsTextId = 'title' | 'subtitle';

export type VideoReviewsElementId = 'title' | 'subtitle' | 'list';

export interface VideoReviewItem {
  id: string;
  name: string;
  role: string;
  videoUrl: string;
  cover: string;
}

export interface VideoReviewsBlock {
  id: string;
  type: 'videoReviews';
  layout: VideoReviewsLayout;
  theme: Theme;
  spacing: Spacing;
  contentWidth: VideoReviewsContentWidth;
  /** Собственный акцентный цвет блока (HEX). Пустая строка — берёт акцент сайта. */
  accentColor: string;
  items: VideoReviewItem[];
  content: Record<VideoReviewsTextId, string>;
  offsets: Partial<Record<VideoReviewsElementId, Offset>>;
  sizes: Partial<Record<VideoReviewsElementId, Size>>;
  hidden: boolean;
}

export type RatingsTextId = 'title' | 'subtitle';
export type RatingsElementId = 'title' | 'subtitle' | 'list';
export type RatingsLayout = 'row' | 'cards' | 'strip';
export type RatingsContentWidth = 'narrow' | 'normal' | 'wide' | 'full';

export interface RatingItem {
  id: string;
  platform: string;
  rating: string;
  reviewsCount: string;
  url: string;
}

export interface RatingsBlock {
  id: string;
  type: 'ratings';
  layout: RatingsLayout;
  theme: Theme;
  spacing: Spacing;
  contentWidth: RatingsContentWidth;
  /** Собственный акцентный цвет блока (HEX). Пустая строка — берёт акцент сайта. */
  accentColor: string;
  items: RatingItem[];
  content: Record<RatingsTextId, string>;
  offsets: Partial<Record<RatingsElementId, Offset>>;
  sizes: Partial<Record<RatingsElementId, Size>>;
  hidden: boolean;
}

export type GuaranteeLayout = 'card' | 'center' | 'band';

export type GuaranteeContentWidth = 'narrow' | 'normal' | 'wide' | 'full';

export type GuaranteeTextId = 'title' | 'description';

export type GuaranteeElementId = 'card';

export interface GuaranteeItem {
  id: string;
  text: string;
}

export interface GuaranteeBlock {
  id: string;
  type: 'guarantee';
  layout: GuaranteeLayout;
  theme: Theme;
  spacing: Spacing;
  contentWidth: GuaranteeContentWidth;
  /** Собственный акцентный цвет блока (HEX). Пустая строка — берёт акцент сайта. */
  accentColor: string;
  badgeValue: string;
  badgeLabel: string;
  items: GuaranteeItem[];
  content: Record<GuaranteeTextId, string>;
  offsets: Partial<Record<GuaranteeElementId, Offset>>;
  sizes: Partial<Record<GuaranteeElementId, Size>>;
  hidden: boolean;
}

export type PromoLayout = 'strip' | 'card';

export type PromoTheme = 'auto' | 'accent' | 'light' | 'dark';

export type PromoContentWidth = 'narrow' | 'normal' | 'wide' | 'full';

export type PromoTextId = 'eyebrow' | 'title' | 'description';

export type PromoElementId = 'card';

export interface PromoBlock {
  id: string;
  type: 'promo';
  layout: PromoLayout;
  theme: PromoTheme;
  spacing: Spacing;
  contentWidth: PromoContentWidth;
  /** Собственный акцентный цвет блока (HEX). Пустая строка — берёт акцент сайта. */
  accentColor: string;
  code: string;
  note: string;
  /** Текст кнопки копирования (пусто — скрыть). */
  copyLabel: string;
  content: Record<PromoTextId, string>;
  offsets: Partial<Record<PromoElementId, Offset>>;
  sizes: Partial<Record<PromoElementId, Size>>;
  hidden: boolean;
}

export interface SalariesItem {
  id: string;
  level: string;
  experience: string;
  salary: string;
  percent: number;
}

export type SalariesLayout = 'bars' | 'cards';

export type SalariesContentWidth = 'narrow' | 'normal' | 'wide' | 'full';

export type SalariesTextId = 'title' | 'subtitle';

export type SalariesElementId = 'title' | 'subtitle' | 'list';

export interface SalariesBlock {
  id: string;
  type: 'salaries';
  layout: SalariesLayout;
  theme: Theme;
  spacing: Spacing;
  contentWidth: SalariesContentWidth;
  /** Собственный акцентный цвет блока (HEX). Пустая строка — берёт акцент сайта. */
  accentColor: string;
  note: string;
  items: SalariesItem[];
  content: Record<SalariesTextId, string>;
  offsets: Partial<Record<SalariesElementId, Offset>>;
  sizes: Partial<Record<SalariesElementId, Size>>;
  hidden: boolean;
}

export interface RoadmapItem {
  id: string;
  period: string;
  title: string;
  description: string;
}

export type RoadmapLayout = 'horizontal' | 'vertical' | 'cards';

export type RoadmapContentWidth = 'narrow' | 'normal' | 'wide' | 'full';

export type RoadmapTextId = 'title' | 'subtitle';

export type RoadmapElementId = 'title' | 'subtitle' | 'list';

export interface RoadmapBlock {
  id: string;
  type: 'roadmap';
  layout: RoadmapLayout;
  theme: Theme;
  spacing: Spacing;
  contentWidth: RoadmapContentWidth;
  /** Собственный акцентный цвет блока (HEX). Пустая строка — берёт акцент сайта. */
  accentColor: string;
  items: RoadmapItem[];
  content: Record<RoadmapTextId, string>;
  offsets: Partial<Record<RoadmapElementId, Offset>>;
  sizes: Partial<Record<RoadmapElementId, Size>>;
  hidden: boolean;
}

export interface ArticlesItem {
  id: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  image: string;
  href: string;
}

export type ArticlesLayout = 'cards' | 'list' | 'featured';

export type ArticlesContentWidth = 'narrow' | 'normal' | 'wide' | 'full';

export type ArticlesTextId = 'title' | 'subtitle';

export type ArticlesElementId = 'title' | 'subtitle' | 'list';

export interface ArticlesBlock {
  id: string;
  type: 'articles';
  layout: ArticlesLayout;
  theme: Theme;
  spacing: Spacing;
  contentWidth: ArticlesContentWidth;
  /** Собственный акцентный цвет блока (HEX). Пустая строка — берёт акцент сайта. */
  accentColor: string;
  items: ArticlesItem[];
  content: Record<ArticlesTextId, string>;
  offsets: Partial<Record<ArticlesElementId, Offset>>;
  sizes: Partial<Record<ArticlesElementId, Size>>;
  hidden: boolean;
}

export type PromoBarVariant = 'accent' | 'dark' | 'light';

export type PromoBarContentWidth = 'narrow' | 'normal' | 'wide' | 'full';

export type PromoBarTextId = 'text';

export type PromoBarElementId = 'content';

export interface PromoBarBlock {
  id: string;
  type: 'promoBar';
  variant: PromoBarVariant;
  theme: Theme;
  spacing: Spacing;
  contentWidth: PromoBarContentWidth;
  /** Собственный акцентный цвет блока (HEX). Пустая строка — берёт акцент сайта. */
  accentColor: string;
  badge: string;
  ctaLabel: string;
  ctaUrl: string;
  dismissible: boolean;
  content: Record<PromoBarTextId, string>;
  offsets: Partial<Record<PromoBarElementId, Offset>>;
  sizes: Partial<Record<PromoBarElementId, Size>>;
  hidden: boolean;
}

export type AnchorMenuVariant = 'text' | 'pills';

export type AnchorMenuContentWidth = 'narrow' | 'normal' | 'wide' | 'full';

export type AnchorMenuElementId = 'nav' | 'cta';

export interface AnchorMenuItem {
  id: string;
  label: string;
  href: string;
}

export interface AnchorMenuBlock {
  id: string;
  type: 'anchorMenu';
  variant: AnchorMenuVariant;
  theme: Theme;
  spacing: Spacing;
  contentWidth: AnchorMenuContentWidth;
  /** Собственный акцентный цвет блока (HEX). Пустая строка — берёт акцент сайта. */
  accentColor: string;
  items: AnchorMenuItem[];
  ctaLabel: string;
  ctaHref: string;
  sticky: boolean;
  offsets: Partial<Record<AnchorMenuElementId, Offset>>;
  sizes: Partial<Record<AnchorMenuElementId, Size>>;
  hidden: boolean;
}

export type FloatingButtonChannel = 'telegram' | 'whatsapp' | 'max' | 'phone';

export type FloatingButtonPosition = 'right' | 'left';

export type FloatingButtonContentWidth = 'narrow' | 'normal' | 'wide' | 'full';

export type FloatingButtonElementId = 'button';

export interface FloatingButtonBlock {
  id: string;
  type: 'floatingButton';
  channel: FloatingButtonChannel;
  theme: Theme;
  spacing: Spacing;
  contentWidth: FloatingButtonContentWidth;
  /** Собственный акцентный цвет блока (HEX). Пустая строка — берёт акцент сайта. */
  accentColor: string;
  label: string;
  url: string;
  position: FloatingButtonPosition;
  iconOnly: boolean;
  offsets: Partial<Record<FloatingButtonElementId, Offset>>;
  sizes: Partial<Record<FloatingButtonElementId, Size>>;
  hidden: boolean;
}

export type FooterVariant = 'standard' | 'compact';

export type FooterTheme = 'auto' | 'accent' | 'light' | 'dark';

export type FooterContentWidth = 'narrow' | 'normal' | 'wide' | 'full';

export type FooterTextId = 'brand' | 'tagline' | 'note';

export type FooterElementId = FooterTextId;

export interface FooterLink {
  id: string;
  label: string;
  href: string;
}

export interface FooterColumn {
  id: string;
  title: string;
  links: FooterLink[];
}

export interface FooterBlock {
  id: string;
  type: 'footer';
  variant: FooterVariant;
  theme: FooterTheme;
  spacing: Spacing;
  contentWidth: FooterContentWidth;
  /** Текстовые поля подвала (HTML из RichText / RichField). */
  content: Record<FooterTextId, string>;
  /** Колонки ссылок. */
  columns: FooterColumn[];
  offsets: Partial<Record<FooterElementId, Offset>>;
  sizes: Partial<Record<FooterElementId, Size>>;
  hidden: boolean;
}

export type FullImageHeight = 'short' | 'medium' | 'tall';

export type FullImageAlign = 'left' | 'center';

export type FullImageTextId = 'eyebrow' | 'title' | 'subtitle' | 'buttonText';

export type FullImageElementId = 'eyebrow' | 'title' | 'subtitle' | 'button';

export interface FullImageBlock {
  id: string;
  type: 'fullImage';
  theme: Theme;
  height: FullImageHeight;
  align: FullImageAlign;
  scrim: boolean;
  spacing: Spacing;
  /** Изображение баннера (Data URL или внешний URL). */
  image: string;
  /** Текст плейсхолдера, когда фото не загружено. */
  imagePlaceholder: string;
  /** Текстовые поля поверх фото (HTML из RichText / RichField). */
  content: Record<FullImageTextId, string>;
  offsets: Partial<Record<FullImageElementId, Offset>>;
  sizes: Partial<Record<FullImageElementId, Size>>;
  hidden: boolean;
}

export type MediaLayout = 'videoGrid' | 'split' | 'gallery' | 'carousel' | 'auto';

export type MediaContentWidth = 'narrow' | 'normal' | 'wide' | 'full';

export interface MediaPhotoItem {
  id: string;
  /** Загруженное изображение (Data URL или URL). Пустая строка — плейсхолдер. */
  image: string;
  /** Подпись плейсхолдера / alt-текст. */
  caption: string;
}

export type MediaTextId = 'eyebrow' | 'title' | 'subtitle';

export type MediaElementId = 'eyebrow' | 'title' | 'subtitle' | 'media';

export interface MediaBlock {
  id: string;
  type: 'media';
  layout: MediaLayout;
  theme: Theme;
  spacing: Spacing;
  contentWidth: MediaContentWidth;
  /** Ссылка на видео (YouTube / VK / Rutube). */
  videoUrl: string;
  /** Превью видео (Data URL или URL), если фото загружено вручную. */
  videoPreview: string;
  /** Фотографии галереи. */
  photos: MediaPhotoItem[];
  /** Текстовые поля шапки (HTML из RichText / RichField). */
  content: Record<MediaTextId, string>;
  offsets: Partial<Record<MediaElementId, Offset>>;
  sizes: Partial<Record<MediaElementId, Size>>;
  hidden: boolean;
}

export type ImageAspectRatio = '16:9' | '4:3' | '1:1';

export type ImageContentWidth = 'narrow' | 'normal' | 'wide' | 'full';

export type ImageElementId = 'media';

export interface ImageBlock {
  id: string;
  type: 'image';
  theme: Theme;
  /** Убрать поля по краям (растянуть на всю ширину). */
  fullWidth: boolean;
  /** Оформление с рамкой-тенью. */
  shadow: boolean;
  /** Пропорции изображения. */
  aspectRatio: ImageAspectRatio;
  /** Ширина контента в контейнерном режиме. */
  contentWidth: ImageContentWidth;
  /** Вертикальные отступы секции. */
  spacing: Spacing;
  /** Загруженное изображение (Data URL или внешний URL). */
  image: string;
  /** Подпись плейсхолдера и alt-текст. */
  placeholder: string;
  offsets: Partial<Record<ImageElementId, Offset>>;
  sizes: Partial<Record<ImageElementId, Size>>;
  hidden: boolean;
}

export type VideoAspectRatio = '16:9' | '4:3' | '1:1' | '9:16';

export type VideoPlayerWidth = 'narrow' | 'normal' | 'wide';

export type VideoContentWidth = 'narrow' | 'normal' | 'wide' | 'full';

export type VideoTextId = 'title' | 'subtitle';

export type VideoElementId = 'title' | 'subtitle' | 'player';

export interface VideoBlock {
  id: string;
  type: 'video';
  theme: Theme;
  /** Пропорции плеера. */
  aspectRatio: VideoAspectRatio;
  /** Ширина плеера. */
  playerWidth: VideoPlayerWidth;
  /** Ширина контента секции. */
  contentWidth: VideoContentWidth;
  /** Вертикальные отступы секции. */
  spacing: Spacing;
  /** Ссылка на видео (YouTube / VK Видео / Rutube / прямая ссылка на .mp4). */
  videoUrl: string;
  /** Обложка (постер) видео (Data URL или URL). */
  poster: string;
  /** Текстовые поля заголовка секции (HTML из RichText / RichField). */
  content: Record<VideoTextId, string>;
  offsets: Partial<Record<VideoElementId, Offset>>;
  sizes: Partial<Record<VideoElementId, Size>>;
  hidden: boolean;
}

export type LandingBlock =
  | CoverBlock
  | FullImageBlock
  | MediaBlock
  | ImageBlock
  | VideoBlock
  | LeadFormBlock
  | PricingBlock
  | CtaBlock
  | CarouselBlock
  | CourseGridBlock
  | PlatformBlock
  | StatsBlock
  | MeritsBlock
  | StepsBlock
  | TeachersBlock
  | HeadingBlock
  | FeaturesBlock
  | CoursesBlock
  | ReviewsBlock
  | LocationsBlock
  | ContactsBlock
  | FaqBlock
  | MenuBlock
  | TextColsBlock
  | GalleryBlock
  | TimerBlock
  | PricingTableBlock
  | LogosBlock
  | MapBlock
  | DividerBlock
  | PopupBlock
  | TextPhotoBlock
  | ZigzagBlock
  | CardsGridBlock
  | TabsBlock
  | ChecklistBlock
  | AudienceBlock
  | AuthorBlock
  | ScheduleBlock
  | BeforeAfterBlock
  | BonusesBlock
  | CertificateBlock
  | SubscribeBlock
  | MarqueeBlock
  | FilesBlock
  | TableBlock
  | HtmlBlock
  | QuizBlock
  | CalculatorBlock
  | GroupsBlock
  | VideoReviewsBlock
  | RatingsBlock
  | GuaranteeBlock
  | PromoBlock
  | SalariesBlock
  | RoadmapBlock
  | ArticlesBlock
  | PromoBarBlock
  | AnchorMenuBlock
  | FloatingButtonBlock
  | FooterBlock;
