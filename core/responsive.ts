import type {
  AnyElementId,
  CarouselBlock,
  CarouselElementId,
  ContactsBlock,
  ContactsElementId,
  CourseGridBlock,
  CourseGridElementId,
  CoursesBlock,
  CoursesElementId,
  CoverBlock,
  CtaBlock,
  CtaElementId,
  DeviceBoxMap,
  DeviceMode,
  DividerBlock,
  PopupBlock,
  ElementBox,
  ElementId,
  FaqBlock,
  FaqElementId,
  FeaturesBlock,
  FeaturesElementId,
  GalleryBlock,
  GalleryElementId,
  HeadingBlock,
  HeadingElementId,
  HtmlBlock,
  LandingBlock,
  LeadFormBlock,
  LeadFormElementId,
  LocationsBlock,
  LocationsElementId,
  LogosBlock,
  LogosElementId,
  MapBlock,
  MapElementId,
  MenuBlock,
  MenuElementId,
  MeritsBlock,
  MeritsElementId,
  Offset,
  PlatformBlock,
  PlatformElementId,
  PricingBlock,
  PricingElementId,
  PricingTableBlock,
  PricingTableElementId,
  ResponsiveBoxes,
  ReviewsBlock,
  ReviewsElementId,
  Size,
  StatsBlock,
  StatsElementId,
  StepsBlock,
  StepsElementId,
  TeachersBlock,
  TeachersElementId,
  TextColsBlock,
  TextColsElementId,
  TextPhotoBlock,
  TextPhotoElementId,
  TimerBlock,
  TimerElementId,
  ZigzagBlock,
  ZigzagElementId,
  CardsGridBlock,
  CardsGridElementId,
  TabsBlock,
  TabsElementId,
  ChecklistBlock,
  ChecklistElementId,
  AudienceBlock,
  AudienceElementId,
  AuthorBlock,
  AuthorElementId,
  ScheduleBlock,
  ScheduleElementId,
  BeforeAfterBlock,
  BeforeAfterElementId,
  BonusesBlock,
  BonusesElementId,
  CertificateBlock,
  CertificateElementId,
  SubscribeBlock,
  SubscribeElementId,
  MarqueeBlock,
  MarqueeElementId,
  FilesBlock,
  FilesElementId,
  TableBlock,
  TableElementId,
  QuizBlock,
  QuizElementId,
  CalculatorBlock,
  CalculatorElementId,
  GroupsBlock,
  GroupsElementId,
  VideoReviewsBlock,
  VideoReviewsElementId,
  RatingsBlock,
  RatingsElementId,
  GuaranteeBlock,
  GuaranteeElementId,
  PromoBlock,
  PromoElementId,
  SalariesBlock,
  SalariesElementId,
  RoadmapBlock,
  RoadmapElementId,
  ArticlesBlock,
  ArticlesElementId,
  PromoBarBlock,
  PromoBarElementId,
  AnchorMenuBlock,
  AnchorMenuElementId,
  FloatingButtonBlock,
  FloatingButtonElementId,
  FooterBlock,
  FooterElementId,
  FullImageBlock,
  FullImageElementId,
  MediaBlock,
  MediaElementId,
  ImageBlock,
  ImageElementId,
  VideoBlock,
  VideoElementId,
} from './types';

export const DEVICE_MODES: readonly DeviceMode[] = ['desktop', 'tablet', 'mobile'] as const;

export const DEVICE_WIDTHS: Record<DeviceMode, number> = {
  desktop: 1180,
  tablet: 768,
  mobile: 414,
};

export const ELEMENT_IDS: readonly ElementId[] = [
  'eyebrow',
  'title',
  'subtitle',
  'primaryButton',
  'secondaryButton',
  'badges',
  'image',
] as const;

const ELEMENT_ID_SET = new Set<string>(ELEMENT_IDS);

export const LEAD_FORM_ELEMENT_IDS: readonly LeadFormElementId[] = [
  'eyebrow',
  'title',
  'subtitle',
  'perks',
  'formCard',
] as const;

const LEAD_FORM_ELEMENT_ID_SET = new Set<string>(LEAD_FORM_ELEMENT_IDS);

export const PRICING_ELEMENT_IDS: readonly PricingElementId[] = [
  'eyebrow',
  'title',
  'subtitle',
  'stats',
  'packages',
  'cta',
] as const;

const PRICING_ELEMENT_ID_SET = new Set<string>(PRICING_ELEMENT_IDS);

export const CTA_ELEMENT_IDS: readonly CtaElementId[] = [
  'title',
  'subtitle',
  'button',
] as const;

const CTA_ELEMENT_ID_SET = new Set<string>(CTA_ELEMENT_IDS);

export const CAROUSEL_ELEMENT_IDS: readonly CarouselElementId[] = [
  'eyebrow',
  'title',
  'subtitle',
  'carousel',
] as const;

const CAROUSEL_ELEMENT_ID_SET = new Set<string>(CAROUSEL_ELEMENT_IDS);

export const COURSE_GRID_ELEMENT_IDS: readonly CourseGridElementId[] = [
  'eyebrow',
  'title',
  'subtitle',
  'grid',
] as const;

const COURSE_GRID_ELEMENT_ID_SET = new Set<string>(COURSE_GRID_ELEMENT_IDS);

export const PLATFORM_ELEMENT_IDS: readonly PlatformElementId[] = [
  'eyebrow',
  'title',
  'description',
  'bullets',
  'button',
  'media',
] as const;

const PLATFORM_ELEMENT_ID_SET = new Set<string>(PLATFORM_ELEMENT_IDS);

export const STATS_ELEMENT_IDS: readonly StatsElementId[] = [
  'title',
  'subtitle',
  'grid',
] as const;

const STATS_ELEMENT_ID_SET = new Set<string>(STATS_ELEMENT_IDS);

export const MERITS_ELEMENT_IDS: readonly MeritsElementId[] = [
  'title',
  'subtitle',
  'list',
  'logos',
] as const;

const MERITS_ELEMENT_ID_SET = new Set<string>(MERITS_ELEMENT_IDS);

export const STEPS_ELEMENT_IDS: readonly StepsElementId[] = [
  'eyebrow',
  'title',
  'subtitle',
  'steps',
] as const;

const STEPS_ELEMENT_ID_SET = new Set<string>(STEPS_ELEMENT_IDS);

export const TEACHERS_ELEMENT_IDS: readonly TeachersElementId[] = [
  'eyebrow',
  'title',
  'subtitle',
  'grid',
] as const;

const TEACHERS_ELEMENT_ID_SET = new Set<string>(TEACHERS_ELEMENT_IDS);

export const HEADING_ELEMENT_IDS: readonly HeadingElementId[] = [
  'eyebrow',
  'title',
  'subtitle',
] as const;

const HEADING_ELEMENT_ID_SET = new Set<string>(HEADING_ELEMENT_IDS);

export const FEATURES_ELEMENT_IDS: readonly FeaturesElementId[] = [
  'eyebrow',
  'title',
  'subtitle',
  'grid',
] as const;

const FEATURES_ELEMENT_ID_SET = new Set<string>(FEATURES_ELEMENT_IDS);

export const COURSES_ELEMENT_IDS: readonly CoursesElementId[] = [
  'eyebrow',
  'title',
  'subtitle',
  'list',
] as const;

const COURSES_ELEMENT_ID_SET = new Set<string>(COURSES_ELEMENT_IDS);

export const REVIEWS_ELEMENT_IDS: readonly ReviewsElementId[] = [
  'eyebrow',
  'title',
  'subtitle',
  'grid',
] as const;

const REVIEWS_ELEMENT_ID_SET = new Set<string>(REVIEWS_ELEMENT_IDS);

export const LOCATIONS_ELEMENT_IDS: readonly LocationsElementId[] = [
  'eyebrow',
  'title',
  'subtitle',
  'content',
] as const;

const LOCATIONS_ELEMENT_ID_SET = new Set<string>(LOCATIONS_ELEMENT_IDS);

export const CONTACTS_ELEMENT_IDS: readonly ContactsElementId[] = [
  'eyebrow',
  'title',
  'subtitle',
  'content',
] as const;

const CONTACTS_ELEMENT_ID_SET = new Set<string>(CONTACTS_ELEMENT_IDS);

export const FAQ_ELEMENT_IDS: readonly FaqElementId[] = [
  'eyebrow',
  'title',
  'subtitle',
  'list',
] as const;

const FAQ_ELEMENT_ID_SET = new Set<string>(FAQ_ELEMENT_IDS);

export const MENU_ELEMENT_IDS: readonly MenuElementId[] = [
  'logo',
  'nav',
  'right',
] as const;

const MENU_ELEMENT_ID_SET = new Set<string>(MENU_ELEMENT_IDS);

export const TEXT_COLS_ELEMENT_IDS: readonly TextColsElementId[] = [
  'title',
  'subtitle',
  'grid',
  'quoteCard',
] as const;

const TEXT_COLS_ELEMENT_ID_SET = new Set<string>(TEXT_COLS_ELEMENT_IDS);

export const GALLERY_ELEMENT_IDS: readonly GalleryElementId[] = [
  'title',
  'subtitle',
  'gallery',
] as const;

const GALLERY_ELEMENT_ID_SET = new Set<string>(GALLERY_ELEMENT_IDS);

export const TIMER_ELEMENT_IDS: readonly TimerElementId[] = [
  'title',
  'subtitle',
  'timer',
  'button',
] as const;

const TIMER_ELEMENT_ID_SET = new Set<string>(TIMER_ELEMENT_IDS);

export const PRICING_TABLE_ELEMENT_IDS: readonly PricingTableElementId[] = [
  'title',
  'subtitle',
  'table',
] as const;

const PRICING_TABLE_ELEMENT_ID_SET = new Set<string>(PRICING_TABLE_ELEMENT_IDS);

export const LOGOS_ELEMENT_IDS: readonly LogosElementId[] = [
  'label',
  'logos',
] as const;

const LOGOS_ELEMENT_ID_SET = new Set<string>(LOGOS_ELEMENT_IDS);

export const MAP_ELEMENT_IDS: readonly MapElementId[] = [
  'title',
  'subtitle',
  'map',
] as const;

const MAP_ELEMENT_ID_SET = new Set<string>(MAP_ELEMENT_IDS);

export const TEXT_PHOTO_ELEMENT_IDS: readonly TextPhotoElementId[] = [
  'eyebrow',
  'title',
  'description',
  'facts',
  'button',
  'media',
] as const;

const TEXT_PHOTO_ELEMENT_ID_SET = new Set<string>(TEXT_PHOTO_ELEMENT_IDS);

export const ZIGZAG_ELEMENT_IDS: readonly ZigzagElementId[] = [
  'title',
  'subtitle',
  'list',
] as const;

const ZIGZAG_ELEMENT_ID_SET = new Set<string>(ZIGZAG_ELEMENT_IDS);

export const CARDS_GRID_ELEMENT_IDS: readonly CardsGridElementId[] = [
  'title',
  'subtitle',
  'grid',
] as const;

const CARDS_GRID_ELEMENT_ID_SET = new Set<string>(CARDS_GRID_ELEMENT_IDS);

export const TABS_ELEMENT_IDS: readonly TabsElementId[] = [
  'title',
  'tabs',
] as const;

const TABS_ELEMENT_ID_SET = new Set<string>(TABS_ELEMENT_IDS);

export const CHECKLIST_ELEMENT_IDS: readonly ChecklistElementId[] = [
  'title',
  'subtitle',
  'list',
] as const;

const CHECKLIST_ELEMENT_ID_SET = new Set<string>(CHECKLIST_ELEMENT_IDS);

export const AUDIENCE_ELEMENT_IDS: readonly AudienceElementId[] = [
  'title',
  'subtitle',
  'items',
] as const;

const AUDIENCE_ELEMENT_ID_SET = new Set<string>(AUDIENCE_ELEMENT_IDS);

export const AUTHOR_ELEMENT_IDS: readonly AuthorElementId[] = [
  'media',
  'eyebrow',
  'name',
  'role',
  'bio',
  'achievements',
  'button',
] as const;

const AUTHOR_ELEMENT_ID_SET = new Set<string>(AUTHOR_ELEMENT_IDS);

export const SCHEDULE_ELEMENT_IDS: readonly ScheduleElementId[] = [
  'title',
  'subtitle',
  'items',
] as const;

const SCHEDULE_ELEMENT_ID_SET = new Set<string>(SCHEDULE_ELEMENT_IDS);

export const BEFORE_AFTER_ELEMENT_IDS: readonly BeforeAfterElementId[] = [
  'title',
  'subtitle',
  'comparison',
] as const;

const BEFORE_AFTER_ELEMENT_ID_SET = new Set<string>(BEFORE_AFTER_ELEMENT_IDS);

export const BONUSES_ELEMENT_IDS: readonly BonusesElementId[] = [
  'title',
  'subtitle',
  'items',
  'summary',
] as const;

const BONUSES_ELEMENT_ID_SET = new Set<string>(BONUSES_ELEMENT_IDS);

export const CERTIFICATE_ELEMENT_IDS: readonly CertificateElementId[] = [
  'eyebrow',
  'title',
  'description',
  'points',
  'media',
] as const;

const CERTIFICATE_ELEMENT_ID_SET = new Set<string>(CERTIFICATE_ELEMENT_IDS);

export const SUBSCRIBE_ELEMENT_IDS: readonly SubscribeElementId[] = [
  'title',
  'description',
  'form',
  'note',
] as const;

const SUBSCRIBE_ELEMENT_ID_SET = new Set<string>(SUBSCRIBE_ELEMENT_IDS);

export const MARQUEE_ELEMENT_IDS: readonly MarqueeElementId[] = ['track'] as const;

const MARQUEE_ELEMENT_ID_SET = new Set<string>(MARQUEE_ELEMENT_IDS);

export const FILES_ELEMENT_IDS: readonly FilesElementId[] = ['title', 'subtitle', 'list'] as const;

const FILES_ELEMENT_ID_SET = new Set<string>(FILES_ELEMENT_IDS);

export const TABLE_ELEMENT_IDS: readonly TableElementId[] = ['title', 'subtitle', 'table'] as const;

const TABLE_ELEMENT_ID_SET = new Set<string>(TABLE_ELEMENT_IDS);

export const QUIZ_ELEMENT_IDS: readonly QuizElementId[] = [
  'eyebrow',
  'title',
  'subtitle',
  'bullets',
  'card',
] as const;

const QUIZ_ELEMENT_ID_SET = new Set<string>(QUIZ_ELEMENT_IDS);

export const CALCULATOR_ELEMENT_IDS: readonly CalculatorElementId[] = [
  'title',
  'subtitle',
  'card',
] as const;

const CALCULATOR_ELEMENT_ID_SET = new Set<string>(CALCULATOR_ELEMENT_IDS);

export const GROUPS_ELEMENT_IDS: readonly GroupsElementId[] = [
  'title',
  'subtitle',
  'list',
] as const;

const GROUPS_ELEMENT_ID_SET = new Set<string>(GROUPS_ELEMENT_IDS);

export const VIDEO_REVIEWS_ELEMENT_IDS: readonly VideoReviewsElementId[] = [
  'title',
  'subtitle',
  'list',
] as const;

const VIDEO_REVIEWS_ELEMENT_ID_SET = new Set<string>(VIDEO_REVIEWS_ELEMENT_IDS);

export const RATINGS_ELEMENT_IDS: readonly RatingsElementId[] = [
  'title',
  'subtitle',
  'list',
] as const;

const RATINGS_ELEMENT_ID_SET = new Set<string>(RATINGS_ELEMENT_IDS);

export const GUARANTEE_ELEMENT_IDS: readonly GuaranteeElementId[] = ['card'] as const;

const GUARANTEE_ELEMENT_ID_SET = new Set<string>(GUARANTEE_ELEMENT_IDS);

export const PROMO_ELEMENT_IDS: readonly PromoElementId[] = ['card'] as const;

const PROMO_ELEMENT_ID_SET = new Set<string>(PROMO_ELEMENT_IDS);

export const SALARIES_ELEMENT_IDS: readonly SalariesElementId[] = [
  'title',
  'subtitle',
  'list',
] as const;

const SALARIES_ELEMENT_ID_SET = new Set<string>(SALARIES_ELEMENT_IDS);

export const ROADMAP_ELEMENT_IDS: readonly RoadmapElementId[] = [
  'title',
  'subtitle',
  'list',
] as const;

const ROADMAP_ELEMENT_ID_SET = new Set<string>(ROADMAP_ELEMENT_IDS);

export const ARTICLES_ELEMENT_IDS: readonly ArticlesElementId[] = [
  'title',
  'subtitle',
  'list',
] as const;

const ARTICLES_ELEMENT_ID_SET = new Set<string>(ARTICLES_ELEMENT_IDS);

export const PROMO_BAR_ELEMENT_IDS: readonly PromoBarElementId[] = ['content'] as const;

const PROMO_BAR_ELEMENT_ID_SET = new Set<string>(PROMO_BAR_ELEMENT_IDS);

export const ANCHOR_MENU_ELEMENT_IDS: readonly AnchorMenuElementId[] = ['nav', 'cta'] as const;

const ANCHOR_MENU_ELEMENT_ID_SET = new Set<string>(ANCHOR_MENU_ELEMENT_IDS);

export const FLOATING_BUTTON_ELEMENT_IDS: readonly FloatingButtonElementId[] = ['button'] as const;

const FLOATING_BUTTON_ELEMENT_ID_SET = new Set<string>(FLOATING_BUTTON_ELEMENT_IDS);

export const FOOTER_ELEMENT_IDS: readonly FooterElementId[] = ['brand', 'tagline', 'note'] as const;

const FOOTER_ELEMENT_ID_SET = new Set<string>(FOOTER_ELEMENT_IDS);

export const FULL_IMAGE_ELEMENT_IDS: readonly FullImageElementId[] = [
  'eyebrow',
  'title',
  'subtitle',
  'button',
] as const;

const FULL_IMAGE_ELEMENT_ID_SET = new Set<string>(FULL_IMAGE_ELEMENT_IDS);

export const MEDIA_ELEMENT_IDS: readonly MediaElementId[] = [
  'eyebrow',
  'title',
  'subtitle',
  'media',
] as const;

const MEDIA_ELEMENT_ID_SET = new Set<string>(MEDIA_ELEMENT_IDS);

export const IMAGE_ELEMENT_IDS: readonly ImageElementId[] = ['media'] as const;

const IMAGE_ELEMENT_ID_SET = new Set<string>(IMAGE_ELEMENT_IDS);

export const VIDEO_ELEMENT_IDS: readonly VideoElementId[] = [
  'title',
  'subtitle',
  'player',
] as const;

const VIDEO_ELEMENT_ID_SET = new Set<string>(VIDEO_ELEMENT_IDS);

export function createEmptyDeviceBoxMap(): DeviceBoxMap {
  return { offsets: {}, sizes: {} };
}

export function createEmptyResponsiveBoxes(): Record<DeviceMode, DeviceBoxMap> {
  return {
    desktop: createEmptyDeviceBoxMap(),
    tablet: createEmptyDeviceBoxMap(),
    mobile: createEmptyDeviceBoxMap(),
  };
}

function sanitizeOffsetsBy(
  raw: unknown,
  accepts: (key: string) => boolean,
): Partial<Record<string, Offset>> {
  const result: Partial<Record<string, Offset>> = {};
  if (!raw || typeof raw !== 'object') return result;

  for (const [key, value] of Object.entries(raw as Record<string, unknown>)) {
    if (!accepts(key) || !value || typeof value !== 'object') continue;
    const obj = value as Record<string, unknown>;
    if (
      typeof obj.x === 'number' &&
      Number.isFinite(obj.x) &&
      typeof obj.y === 'number' &&
      Number.isFinite(obj.y)
    ) {
      result[key] = { x: Math.round(obj.x), y: Math.round(obj.y) };
    }
  }

  return result;
}

function sanitizeSizesBy(
  raw: unknown,
  accepts: (key: string) => boolean,
): Partial<Record<string, Size>> {
  const result: Partial<Record<string, Size>> = {};
  if (!raw || typeof raw !== 'object') return result;

  for (const [key, value] of Object.entries(raw as Record<string, unknown>)) {
    if (!accepts(key) || !value || typeof value !== 'object') continue;
    const obj = value as Record<string, unknown>;
    if (
      typeof obj.width === 'number' &&
      Number.isFinite(obj.width) &&
      obj.width > 0 &&
      typeof obj.height === 'number' &&
      Number.isFinite(obj.height) &&
      obj.height > 0
    ) {
      result[key] = {
        width: Math.max(1, Math.round(obj.width)),
        height: Math.max(1, Math.round(obj.height)),
      };
    }
  }

  return result;
}

export function sanitizeOffsetMap(raw: unknown): Partial<Record<ElementId, Offset>> {
  return sanitizeOffsetsBy(raw, (key) => ELEMENT_ID_SET.has(key)) as Partial<
    Record<ElementId, Offset>
  >;
}

export function sanitizeSizeMap(raw: unknown): Partial<Record<ElementId, Size>> {
  return sanitizeSizesBy(raw, (key) => ELEMENT_ID_SET.has(key)) as Partial<
    Record<ElementId, Size>
  >;
}

export function sanitizeLeadFormOffsetMap(
  raw: unknown,
): Partial<Record<LeadFormElementId, Offset>> {
  return sanitizeOffsetsBy(raw, (key) => LEAD_FORM_ELEMENT_ID_SET.has(key)) as Partial<
    Record<LeadFormElementId, Offset>
  >;
}

export function sanitizeLeadFormSizeMap(raw: unknown): Partial<Record<LeadFormElementId, Size>> {
  return sanitizeSizesBy(raw, (key) => LEAD_FORM_ELEMENT_ID_SET.has(key)) as Partial<
    Record<LeadFormElementId, Size>
  >;
}

export function sanitizePricingOffsetMap(
  raw: unknown,
): Partial<Record<PricingElementId, Offset>> {
  return sanitizeOffsetsBy(raw, (key) => PRICING_ELEMENT_ID_SET.has(key)) as Partial<
    Record<PricingElementId, Offset>
  >;
}

export function sanitizePricingSizeMap(raw: unknown): Partial<Record<PricingElementId, Size>> {
  return sanitizeSizesBy(raw, (key) => PRICING_ELEMENT_ID_SET.has(key)) as Partial<
    Record<PricingElementId, Size>
  >;
}

export function sanitizeCtaOffsetMap(raw: unknown): Partial<Record<CtaElementId, Offset>> {
  return sanitizeOffsetsBy(raw, (key) => CTA_ELEMENT_ID_SET.has(key)) as Partial<
    Record<CtaElementId, Offset>
  >;
}

export function sanitizeCtaSizeMap(raw: unknown): Partial<Record<CtaElementId, Size>> {
  return sanitizeSizesBy(raw, (key) => CTA_ELEMENT_ID_SET.has(key)) as Partial<
    Record<CtaElementId, Size>
  >;
}

export function sanitizeCarouselOffsetMap(
  raw: unknown,
): Partial<Record<CarouselElementId, Offset>> {
  return sanitizeOffsetsBy(raw, (key) => CAROUSEL_ELEMENT_ID_SET.has(key)) as Partial<
    Record<CarouselElementId, Offset>
  >;
}

export function sanitizeCarouselSizeMap(
  raw: unknown,
): Partial<Record<CarouselElementId, Size>> {
  return sanitizeSizesBy(raw, (key) => CAROUSEL_ELEMENT_ID_SET.has(key)) as Partial<
    Record<CarouselElementId, Size>
  >;
}

export function sanitizeCourseGridOffsetMap(
  raw: unknown,
): Partial<Record<CourseGridElementId, Offset>> {
  return sanitizeOffsetsBy(raw, (key) => COURSE_GRID_ELEMENT_ID_SET.has(key)) as Partial<
    Record<CourseGridElementId, Offset>
  >;
}

export function sanitizeCourseGridSizeMap(
  raw: unknown,
): Partial<Record<CourseGridElementId, Size>> {
  return sanitizeSizesBy(raw, (key) => COURSE_GRID_ELEMENT_ID_SET.has(key)) as Partial<
    Record<CourseGridElementId, Size>
  >;
}

export function sanitizePlatformOffsetMap(
  raw: unknown,
): Partial<Record<PlatformElementId, Offset>> {
  return sanitizeOffsetsBy(raw, (key) => PLATFORM_ELEMENT_ID_SET.has(key)) as Partial<
    Record<PlatformElementId, Offset>
  >;
}

export function sanitizePlatformSizeMap(
  raw: unknown,
): Partial<Record<PlatformElementId, Size>> {
  return sanitizeSizesBy(raw, (key) => PLATFORM_ELEMENT_ID_SET.has(key)) as Partial<
    Record<PlatformElementId, Size>
  >;
}

export function sanitizeStatsOffsetMap(
  raw: unknown,
): Partial<Record<StatsElementId, Offset>> {
  return sanitizeOffsetsBy(raw, (key) => STATS_ELEMENT_ID_SET.has(key)) as Partial<
    Record<StatsElementId, Offset>
  >;
}

export function sanitizeStatsSizeMap(
  raw: unknown,
): Partial<Record<StatsElementId, Size>> {
  return sanitizeSizesBy(raw, (key) => STATS_ELEMENT_ID_SET.has(key)) as Partial<
    Record<StatsElementId, Size>
  >;
}

export function sanitizeMeritsOffsetMap(
  raw: unknown,
): Partial<Record<MeritsElementId, Offset>> {
  return sanitizeOffsetsBy(raw, (key) => MERITS_ELEMENT_ID_SET.has(key)) as Partial<
    Record<MeritsElementId, Offset>
  >;
}

export function sanitizeMeritsSizeMap(
  raw: unknown,
): Partial<Record<MeritsElementId, Size>> {
  return sanitizeSizesBy(raw, (key) => MERITS_ELEMENT_ID_SET.has(key)) as Partial<
    Record<MeritsElementId, Size>
  >;
}

export function sanitizeStepsOffsetMap(
  raw: unknown,
): Partial<Record<StepsElementId, Offset>> {
  return sanitizeOffsetsBy(raw, (key) => STEPS_ELEMENT_ID_SET.has(key)) as Partial<
    Record<StepsElementId, Offset>
  >;
}

export function sanitizeStepsSizeMap(
  raw: unknown,
): Partial<Record<StepsElementId, Size>> {
  return sanitizeSizesBy(raw, (key) => STEPS_ELEMENT_ID_SET.has(key)) as Partial<
    Record<StepsElementId, Size>
  >;
}

export function sanitizeTeachersOffsetMap(
  raw: unknown,
): Partial<Record<TeachersElementId, Offset>> {
  return sanitizeOffsetsBy(raw, (key) => TEACHERS_ELEMENT_ID_SET.has(key)) as Partial<
    Record<TeachersElementId, Offset>
  >;
}

export function sanitizeTeachersSizeMap(
  raw: unknown,
): Partial<Record<TeachersElementId, Size>> {
  return sanitizeSizesBy(raw, (key) => TEACHERS_ELEMENT_ID_SET.has(key)) as Partial<
    Record<TeachersElementId, Size>
  >;
}

export function sanitizeHeadingOffsetMap(
  raw: unknown,
): Partial<Record<HeadingElementId, Offset>> {
  return sanitizeOffsetsBy(raw, (key) => HEADING_ELEMENT_ID_SET.has(key)) as Partial<
    Record<HeadingElementId, Offset>
  >;
}

export function sanitizeHeadingSizeMap(
  raw: unknown,
): Partial<Record<HeadingElementId, Size>> {
  return sanitizeSizesBy(raw, (key) => HEADING_ELEMENT_ID_SET.has(key)) as Partial<
    Record<HeadingElementId, Size>
  >;
}

export function sanitizeFeaturesOffsetMap(
  raw: unknown,
): Partial<Record<FeaturesElementId, Offset>> {
  return sanitizeOffsetsBy(raw, (key) => FEATURES_ELEMENT_ID_SET.has(key)) as Partial<
    Record<FeaturesElementId, Offset>
  >;
}

export function sanitizeFeaturesSizeMap(
  raw: unknown,
): Partial<Record<FeaturesElementId, Size>> {
  return sanitizeSizesBy(raw, (key) => FEATURES_ELEMENT_ID_SET.has(key)) as Partial<
    Record<FeaturesElementId, Size>
  >;
}

export function sanitizeCoursesOffsetMap(
  raw: unknown,
): Partial<Record<CoursesElementId, Offset>> {
  return sanitizeOffsetsBy(raw, (key) => COURSES_ELEMENT_ID_SET.has(key)) as Partial<
    Record<CoursesElementId, Offset>
  >;
}

export function sanitizeCoursesSizeMap(
  raw: unknown,
): Partial<Record<CoursesElementId, Size>> {
  return sanitizeSizesBy(raw, (key) => COURSES_ELEMENT_ID_SET.has(key)) as Partial<
    Record<CoursesElementId, Size>
  >;
}

export function sanitizeReviewsOffsetMap(
  raw: unknown,
): Partial<Record<ReviewsElementId, Offset>> {
  return sanitizeOffsetsBy(raw, (key) => REVIEWS_ELEMENT_ID_SET.has(key)) as Partial<
    Record<ReviewsElementId, Offset>
  >;
}

export function sanitizeReviewsSizeMap(
  raw: unknown,
): Partial<Record<ReviewsElementId, Size>> {
  return sanitizeSizesBy(raw, (key) => REVIEWS_ELEMENT_ID_SET.has(key)) as Partial<
    Record<ReviewsElementId, Size>
  >;
}

export function sanitizeLocationsOffsetMap(
  raw: unknown,
): Partial<Record<LocationsElementId, Offset>> {
  return sanitizeOffsetsBy(raw, (key) => LOCATIONS_ELEMENT_ID_SET.has(key)) as Partial<
    Record<LocationsElementId, Offset>
  >;
}

export function sanitizeLocationsSizeMap(
  raw: unknown,
): Partial<Record<LocationsElementId, Size>> {
  return sanitizeSizesBy(raw, (key) => LOCATIONS_ELEMENT_ID_SET.has(key)) as Partial<
    Record<LocationsElementId, Size>
  >;
}

export function sanitizeContactsOffsetMap(
  raw: unknown,
): Partial<Record<ContactsElementId, Offset>> {
  return sanitizeOffsetsBy(raw, (key) => CONTACTS_ELEMENT_ID_SET.has(key)) as Partial<
    Record<ContactsElementId, Offset>
  >;
}

export function sanitizeContactsSizeMap(
  raw: unknown,
): Partial<Record<ContactsElementId, Size>> {
  return sanitizeSizesBy(raw, (key) => CONTACTS_ELEMENT_ID_SET.has(key)) as Partial<
    Record<ContactsElementId, Size>
  >;
}

export function sanitizeFaqOffsetMap(
  raw: unknown,
): Partial<Record<FaqElementId, Offset>> {
  return sanitizeOffsetsBy(raw, (key) => FAQ_ELEMENT_ID_SET.has(key)) as Partial<
    Record<FaqElementId, Offset>
  >;
}

export function sanitizeFaqSizeMap(
  raw: unknown,
): Partial<Record<FaqElementId, Size>> {
  return sanitizeSizesBy(raw, (key) => FAQ_ELEMENT_ID_SET.has(key)) as Partial<
    Record<FaqElementId, Size>
  >;
}

export function sanitizeMenuOffsetMap(
  raw: unknown,
): Partial<Record<MenuElementId, Offset>> {
  return sanitizeOffsetsBy(raw, (key) => MENU_ELEMENT_ID_SET.has(key)) as Partial<
    Record<MenuElementId, Offset>
  >;
}

export function sanitizeMenuSizeMap(
  raw: unknown,
): Partial<Record<MenuElementId, Size>> {
  return sanitizeSizesBy(raw, (key) => MENU_ELEMENT_ID_SET.has(key)) as Partial<
    Record<MenuElementId, Size>
  >;
}

export function sanitizeTextColsOffsetMap(
  raw: unknown,
): Partial<Record<TextColsElementId, Offset>> {
  return sanitizeOffsetsBy(raw, (key) => TEXT_COLS_ELEMENT_ID_SET.has(key)) as Partial<
    Record<TextColsElementId, Offset>
  >;
}

export function sanitizeTextColsSizeMap(
  raw: unknown,
): Partial<Record<TextColsElementId, Size>> {
  return sanitizeSizesBy(raw, (key) => TEXT_COLS_ELEMENT_ID_SET.has(key)) as Partial<
    Record<TextColsElementId, Size>
  >;
}

export function sanitizeGalleryOffsetMap(
  raw: unknown,
): Partial<Record<GalleryElementId, Offset>> {
  return sanitizeOffsetsBy(raw, (key) => GALLERY_ELEMENT_ID_SET.has(key)) as Partial<
    Record<GalleryElementId, Offset>
  >;
}

export function sanitizeGallerySizeMap(
  raw: unknown,
): Partial<Record<GalleryElementId, Size>> {
  return sanitizeSizesBy(raw, (key) => GALLERY_ELEMENT_ID_SET.has(key)) as Partial<
    Record<GalleryElementId, Size>
  >;
}

export function sanitizeTimerOffsetMap(
  raw: unknown,
): Partial<Record<TimerElementId, Offset>> {
  return sanitizeOffsetsBy(raw, (key) => TIMER_ELEMENT_ID_SET.has(key)) as Partial<
    Record<TimerElementId, Offset>
  >;
}

export function sanitizeTimerSizeMap(
  raw: unknown,
): Partial<Record<TimerElementId, Size>> {
  return sanitizeSizesBy(raw, (key) => TIMER_ELEMENT_ID_SET.has(key)) as Partial<
    Record<TimerElementId, Size>
  >;
}

export function sanitizePricingTableOffsetMap(
  raw: unknown,
): Partial<Record<PricingTableElementId, Offset>> {
  return sanitizeOffsetsBy(raw, (key) => PRICING_TABLE_ELEMENT_ID_SET.has(key)) as Partial<
    Record<PricingTableElementId, Offset>
  >;
}

export function sanitizePricingTableSizeMap(
  raw: unknown,
): Partial<Record<PricingTableElementId, Size>> {
  return sanitizeSizesBy(raw, (key) => PRICING_TABLE_ELEMENT_ID_SET.has(key)) as Partial<
    Record<PricingTableElementId, Size>
  >;
}

export function sanitizeLogosOffsetMap(
  raw: unknown,
): Partial<Record<LogosElementId, Offset>> {
  return sanitizeOffsetsBy(raw, (key) => LOGOS_ELEMENT_ID_SET.has(key)) as Partial<
    Record<LogosElementId, Offset>
  >;
}

export function sanitizeLogosSizeMap(
  raw: unknown,
): Partial<Record<LogosElementId, Size>> {
  return sanitizeSizesBy(raw, (key) => LOGOS_ELEMENT_ID_SET.has(key)) as Partial<
    Record<LogosElementId, Size>
  >;
}

export function sanitizeMapOffsetMap(
  raw: unknown,
): Partial<Record<MapElementId, Offset>> {
  return sanitizeOffsetsBy(raw, (key) => MAP_ELEMENT_ID_SET.has(key)) as Partial<
    Record<MapElementId, Offset>
  >;
}

export function sanitizeMapSizeMap(
  raw: unknown,
): Partial<Record<MapElementId, Size>> {
  return sanitizeSizesBy(raw, (key) => MAP_ELEMENT_ID_SET.has(key)) as Partial<
    Record<MapElementId, Size>
  >;
}

export function sanitizeTextPhotoOffsetMap(
  raw: unknown,
): Partial<Record<TextPhotoElementId, Offset>> {
  return sanitizeOffsetsBy(raw, (key) => TEXT_PHOTO_ELEMENT_ID_SET.has(key)) as Partial<
    Record<TextPhotoElementId, Offset>
  >;
}

export function sanitizeTextPhotoSizeMap(
  raw: unknown,
): Partial<Record<TextPhotoElementId, Size>> {
  return sanitizeSizesBy(raw, (key) => TEXT_PHOTO_ELEMENT_ID_SET.has(key)) as Partial<
    Record<TextPhotoElementId, Size>
  >;
}

export function sanitizeZigzagOffsetMap(
  raw: unknown,
): Partial<Record<ZigzagElementId, Offset>> {
  return sanitizeOffsetsBy(raw, (key) => ZIGZAG_ELEMENT_ID_SET.has(key)) as Partial<
    Record<ZigzagElementId, Offset>
  >;
}

export function sanitizeZigzagSizeMap(
  raw: unknown,
): Partial<Record<ZigzagElementId, Size>> {
  return sanitizeSizesBy(raw, (key) => ZIGZAG_ELEMENT_ID_SET.has(key)) as Partial<
    Record<ZigzagElementId, Size>
  >;
}

export function sanitizeCardsGridOffsetMap(
  raw: unknown,
): Partial<Record<CardsGridElementId, Offset>> {
  return sanitizeOffsetsBy(raw, (key) => CARDS_GRID_ELEMENT_ID_SET.has(key)) as Partial<
    Record<CardsGridElementId, Offset>
  >;
}

export function sanitizeCardsGridSizeMap(
  raw: unknown,
): Partial<Record<CardsGridElementId, Size>> {
  return sanitizeSizesBy(raw, (key) => CARDS_GRID_ELEMENT_ID_SET.has(key)) as Partial<
    Record<CardsGridElementId, Size>
  >;
}

export function sanitizeTabsOffsetMap(
  raw: unknown,
): Partial<Record<TabsElementId, Offset>> {
  return sanitizeOffsetsBy(raw, (key) => TABS_ELEMENT_ID_SET.has(key)) as Partial<
    Record<TabsElementId, Offset>
  >;
}

export function sanitizeTabsSizeMap(
  raw: unknown,
): Partial<Record<TabsElementId, Size>> {
  return sanitizeSizesBy(raw, (key) => TABS_ELEMENT_ID_SET.has(key)) as Partial<
    Record<TabsElementId, Size>
  >;
}

export function sanitizeChecklistOffsetMap(
  raw: unknown,
): Partial<Record<ChecklistElementId, Offset>> {
  return sanitizeOffsetsBy(raw, (key) => CHECKLIST_ELEMENT_ID_SET.has(key)) as Partial<
    Record<ChecklistElementId, Offset>
  >;
}

export function sanitizeChecklistSizeMap(
  raw: unknown,
): Partial<Record<ChecklistElementId, Size>> {
  return sanitizeSizesBy(raw, (key) => CHECKLIST_ELEMENT_ID_SET.has(key)) as Partial<
    Record<ChecklistElementId, Size>
  >;
}

export function sanitizeAudienceOffsetMap(
  raw: unknown,
): Partial<Record<AudienceElementId, Offset>> {
  return sanitizeOffsetsBy(raw, (key) => AUDIENCE_ELEMENT_ID_SET.has(key)) as Partial<
    Record<AudienceElementId, Offset>
  >;
}

export function sanitizeAudienceSizeMap(
  raw: unknown,
): Partial<Record<AudienceElementId, Size>> {
  return sanitizeSizesBy(raw, (key) => AUDIENCE_ELEMENT_ID_SET.has(key)) as Partial<
    Record<AudienceElementId, Size>
  >;
}

export function sanitizeAuthorOffsetMap(
  raw: unknown,
): Partial<Record<AuthorElementId, Offset>> {
  return sanitizeOffsetsBy(raw, (key) => AUTHOR_ELEMENT_ID_SET.has(key)) as Partial<
    Record<AuthorElementId, Offset>
  >;
}

export function sanitizeAuthorSizeMap(
  raw: unknown,
): Partial<Record<AuthorElementId, Size>> {
  return sanitizeSizesBy(raw, (key) => AUTHOR_ELEMENT_ID_SET.has(key)) as Partial<
    Record<AuthorElementId, Size>
  >;
}

export function sanitizeScheduleOffsetMap(
  raw: unknown,
): Partial<Record<ScheduleElementId, Offset>> {
  return sanitizeOffsetsBy(raw, (key) => SCHEDULE_ELEMENT_ID_SET.has(key)) as Partial<
    Record<ScheduleElementId, Offset>
  >;
}

export function sanitizeScheduleSizeMap(
  raw: unknown,
): Partial<Record<ScheduleElementId, Size>> {
  return sanitizeSizesBy(raw, (key) => SCHEDULE_ELEMENT_ID_SET.has(key)) as Partial<
    Record<ScheduleElementId, Size>
  >;
}

export function sanitizeBeforeAfterOffsetMap(
  raw: unknown,
): Partial<Record<BeforeAfterElementId, Offset>> {
  return sanitizeOffsetsBy(raw, (key) => BEFORE_AFTER_ELEMENT_ID_SET.has(key)) as Partial<
    Record<BeforeAfterElementId, Offset>
  >;
}

export function sanitizeBeforeAfterSizeMap(
  raw: unknown,
): Partial<Record<BeforeAfterElementId, Size>> {
  return sanitizeSizesBy(raw, (key) => BEFORE_AFTER_ELEMENT_ID_SET.has(key)) as Partial<
    Record<BeforeAfterElementId, Size>
  >;
}

export function sanitizeBonusesOffsetMap(
  raw: unknown,
): Partial<Record<BonusesElementId, Offset>> {
  return sanitizeOffsetsBy(raw, (key) => BONUSES_ELEMENT_ID_SET.has(key)) as Partial<
    Record<BonusesElementId, Offset>
  >;
}

export function sanitizeBonusesSizeMap(
  raw: unknown,
): Partial<Record<BonusesElementId, Size>> {
  return sanitizeSizesBy(raw, (key) => BONUSES_ELEMENT_ID_SET.has(key)) as Partial<
    Record<BonusesElementId, Size>
  >;
}

export function sanitizeCertificateOffsetMap(
  raw: unknown,
): Partial<Record<CertificateElementId, Offset>> {
  return sanitizeOffsetsBy(raw, (key) => CERTIFICATE_ELEMENT_ID_SET.has(key)) as Partial<
    Record<CertificateElementId, Offset>
  >;
}

export function sanitizeCertificateSizeMap(
  raw: unknown,
): Partial<Record<CertificateElementId, Size>> {
  return sanitizeSizesBy(raw, (key) => CERTIFICATE_ELEMENT_ID_SET.has(key)) as Partial<
    Record<CertificateElementId, Size>
  >;
}

export function sanitizeSubscribeOffsetMap(
  raw: unknown,
): Partial<Record<SubscribeElementId, Offset>> {
  return sanitizeOffsetsBy(raw, (key) => SUBSCRIBE_ELEMENT_ID_SET.has(key)) as Partial<
    Record<SubscribeElementId, Offset>
  >;
}

export function sanitizeSubscribeSizeMap(
  raw: unknown,
): Partial<Record<SubscribeElementId, Size>> {
  return sanitizeSizesBy(raw, (key) => SUBSCRIBE_ELEMENT_ID_SET.has(key)) as Partial<
    Record<SubscribeElementId, Size>
  >;
}

export function sanitizeMarqueeOffsetMap(
  raw: unknown,
): Partial<Record<MarqueeElementId, Offset>> {
  return sanitizeOffsetsBy(raw, (key) => MARQUEE_ELEMENT_ID_SET.has(key)) as Partial<
    Record<MarqueeElementId, Offset>
  >;
}

export function sanitizeMarqueeSizeMap(
  raw: unknown,
): Partial<Record<MarqueeElementId, Size>> {
  return sanitizeSizesBy(raw, (key) => MARQUEE_ELEMENT_ID_SET.has(key)) as Partial<
    Record<MarqueeElementId, Size>
  >;
}

export function sanitizeFilesOffsetMap(
  raw: unknown,
): Partial<Record<FilesElementId, Offset>> {
  return sanitizeOffsetsBy(raw, (key) => FILES_ELEMENT_ID_SET.has(key)) as Partial<
    Record<FilesElementId, Offset>
  >;
}

export function sanitizeFilesSizeMap(
  raw: unknown,
): Partial<Record<FilesElementId, Size>> {
  return sanitizeSizesBy(raw, (key) => FILES_ELEMENT_ID_SET.has(key)) as Partial<
    Record<FilesElementId, Size>
  >;
}

export function sanitizeTableOffsetMap(
  raw: unknown,
): Partial<Record<TableElementId, Offset>> {
  return sanitizeOffsetsBy(raw, (key) => TABLE_ELEMENT_ID_SET.has(key)) as Partial<
    Record<TableElementId, Offset>
  >;
}

export function sanitizeTableSizeMap(
  raw: unknown,
): Partial<Record<TableElementId, Size>> {
  return sanitizeSizesBy(raw, (key) => TABLE_ELEMENT_ID_SET.has(key)) as Partial<
    Record<TableElementId, Size>
  >;
}

export function sanitizeQuizOffsetMap(
  raw: unknown,
): Partial<Record<QuizElementId, Offset>> {
  return sanitizeOffsetsBy(raw, (key) => QUIZ_ELEMENT_ID_SET.has(key)) as Partial<
    Record<QuizElementId, Offset>
  >;
}

export function sanitizeQuizSizeMap(
  raw: unknown,
): Partial<Record<QuizElementId, Size>> {
  return sanitizeSizesBy(raw, (key) => QUIZ_ELEMENT_ID_SET.has(key)) as Partial<
    Record<QuizElementId, Size>
  >;
}

export function sanitizeCalculatorOffsetMap(
  raw: unknown,
): Partial<Record<CalculatorElementId, Offset>> {
  return sanitizeOffsetsBy(raw, (key) => CALCULATOR_ELEMENT_ID_SET.has(key)) as Partial<
    Record<CalculatorElementId, Offset>
  >;
}

export function sanitizeCalculatorSizeMap(
  raw: unknown,
): Partial<Record<CalculatorElementId, Size>> {
  return sanitizeSizesBy(raw, (key) => CALCULATOR_ELEMENT_ID_SET.has(key)) as Partial<
    Record<CalculatorElementId, Size>
  >;
}

export function sanitizeGroupsOffsetMap(
  raw: unknown,
): Partial<Record<GroupsElementId, Offset>> {
  return sanitizeOffsetsBy(raw, (key) => GROUPS_ELEMENT_ID_SET.has(key)) as Partial<
    Record<GroupsElementId, Offset>
  >;
}

export function sanitizeGroupsSizeMap(
  raw: unknown,
): Partial<Record<GroupsElementId, Size>> {
  return sanitizeSizesBy(raw, (key) => GROUPS_ELEMENT_ID_SET.has(key)) as Partial<
    Record<GroupsElementId, Size>
  >;
}

export function sanitizeVideoReviewsOffsetMap(
  raw: unknown,
): Partial<Record<VideoReviewsElementId, Offset>> {
  return sanitizeOffsetsBy(raw, (key) => VIDEO_REVIEWS_ELEMENT_ID_SET.has(key)) as Partial<
    Record<VideoReviewsElementId, Offset>
  >;
}

export function sanitizeVideoReviewsSizeMap(
  raw: unknown,
): Partial<Record<VideoReviewsElementId, Size>> {
  return sanitizeSizesBy(raw, (key) => VIDEO_REVIEWS_ELEMENT_ID_SET.has(key)) as Partial<
    Record<VideoReviewsElementId, Size>
  >;
}

export function sanitizeRatingsOffsetMap(
  raw: unknown,
): Partial<Record<RatingsElementId, Offset>> {
  return sanitizeOffsetsBy(raw, (key) => RATINGS_ELEMENT_ID_SET.has(key)) as Partial<
    Record<RatingsElementId, Offset>
  >;
}

export function sanitizeRatingsSizeMap(
  raw: unknown,
): Partial<Record<RatingsElementId, Size>> {
  return sanitizeSizesBy(raw, (key) => RATINGS_ELEMENT_ID_SET.has(key)) as Partial<
    Record<RatingsElementId, Size>
  >;
}

export function sanitizeGuaranteeOffsetMap(
  raw: unknown,
): Partial<Record<GuaranteeElementId, Offset>> {
  return sanitizeOffsetsBy(raw, (key) => GUARANTEE_ELEMENT_ID_SET.has(key)) as Partial<
    Record<GuaranteeElementId, Offset>
  >;
}

export function sanitizeGuaranteeSizeMap(
  raw: unknown,
): Partial<Record<GuaranteeElementId, Size>> {
  return sanitizeSizesBy(raw, (key) => GUARANTEE_ELEMENT_ID_SET.has(key)) as Partial<
    Record<GuaranteeElementId, Size>
  >;
}

export function sanitizePromoOffsetMap(
  raw: unknown,
): Partial<Record<PromoElementId, Offset>> {
  return sanitizeOffsetsBy(raw, (key) => PROMO_ELEMENT_ID_SET.has(key)) as Partial<
    Record<PromoElementId, Offset>
  >;
}

export function sanitizePromoSizeMap(
  raw: unknown,
): Partial<Record<PromoElementId, Size>> {
  return sanitizeSizesBy(raw, (key) => PROMO_ELEMENT_ID_SET.has(key)) as Partial<
    Record<PromoElementId, Size>
  >;
}

export function sanitizeSalariesOffsetMap(
  raw: unknown,
): Partial<Record<SalariesElementId, Offset>> {
  return sanitizeOffsetsBy(raw, (key) => SALARIES_ELEMENT_ID_SET.has(key)) as Partial<
    Record<SalariesElementId, Offset>
  >;
}

export function sanitizeSalariesSizeMap(
  raw: unknown,
): Partial<Record<SalariesElementId, Size>> {
  return sanitizeSizesBy(raw, (key) => SALARIES_ELEMENT_ID_SET.has(key)) as Partial<
    Record<SalariesElementId, Size>
  >;
}

export function sanitizeRoadmapOffsetMap(
  raw: unknown,
): Partial<Record<RoadmapElementId, Offset>> {
  return sanitizeOffsetsBy(raw, (key) => ROADMAP_ELEMENT_ID_SET.has(key)) as Partial<
    Record<RoadmapElementId, Offset>
  >;
}

export function sanitizeRoadmapSizeMap(
  raw: unknown,
): Partial<Record<RoadmapElementId, Size>> {
  return sanitizeSizesBy(raw, (key) => ROADMAP_ELEMENT_ID_SET.has(key)) as Partial<
    Record<RoadmapElementId, Size>
  >;
}

export function sanitizeArticlesOffsetMap(
  raw: unknown,
): Partial<Record<ArticlesElementId, Offset>> {
  return sanitizeOffsetsBy(raw, (key) => ARTICLES_ELEMENT_ID_SET.has(key)) as Partial<
    Record<ArticlesElementId, Offset>
  >;
}

export function sanitizeArticlesSizeMap(
  raw: unknown,
): Partial<Record<ArticlesElementId, Size>> {
  return sanitizeSizesBy(raw, (key) => ARTICLES_ELEMENT_ID_SET.has(key)) as Partial<
    Record<ArticlesElementId, Size>
  >;
}

export function sanitizePromoBarOffsetMap(
  raw: unknown,
): Partial<Record<PromoBarElementId, Offset>> {
  return sanitizeOffsetsBy(raw, (key) => PROMO_BAR_ELEMENT_ID_SET.has(key)) as Partial<
    Record<PromoBarElementId, Offset>
  >;
}

export function sanitizePromoBarSizeMap(
  raw: unknown,
): Partial<Record<PromoBarElementId, Size>> {
  return sanitizeSizesBy(raw, (key) => PROMO_BAR_ELEMENT_ID_SET.has(key)) as Partial<
    Record<PromoBarElementId, Size>
  >;
}

export function sanitizeAnchorMenuOffsetMap(
  raw: unknown,
): Partial<Record<AnchorMenuElementId, Offset>> {
  return sanitizeOffsetsBy(raw, (key) => ANCHOR_MENU_ELEMENT_ID_SET.has(key)) as Partial<
    Record<AnchorMenuElementId, Offset>
  >;
}

export function sanitizeAnchorMenuSizeMap(
  raw: unknown,
): Partial<Record<AnchorMenuElementId, Size>> {
  return sanitizeSizesBy(raw, (key) => ANCHOR_MENU_ELEMENT_ID_SET.has(key)) as Partial<
    Record<AnchorMenuElementId, Size>
  >;
}

export function sanitizeFloatingButtonOffsetMap(
  raw: unknown,
): Partial<Record<FloatingButtonElementId, Offset>> {
  return sanitizeOffsetsBy(raw, (key) => FLOATING_BUTTON_ELEMENT_ID_SET.has(key)) as Partial<
    Record<FloatingButtonElementId, Offset>
  >;
}

export function sanitizeFloatingButtonSizeMap(
  raw: unknown,
): Partial<Record<FloatingButtonElementId, Size>> {
  return sanitizeSizesBy(raw, (key) => FLOATING_BUTTON_ELEMENT_ID_SET.has(key)) as Partial<
    Record<FloatingButtonElementId, Size>
  >;
}

export function sanitizeFooterOffsetMap(
  raw: unknown,
): Partial<Record<FooterElementId, Offset>> {
  return sanitizeOffsetsBy(raw, (key) => FOOTER_ELEMENT_ID_SET.has(key)) as Partial<
    Record<FooterElementId, Offset>
  >;
}

export function sanitizeFooterSizeMap(
  raw: unknown,
): Partial<Record<FooterElementId, Size>> {
  return sanitizeSizesBy(raw, (key) => FOOTER_ELEMENT_ID_SET.has(key)) as Partial<
    Record<FooterElementId, Size>
  >;
}

export function sanitizeFullImageOffsetMap(
  raw: unknown,
): Partial<Record<FullImageElementId, Offset>> {
  return sanitizeOffsetsBy(raw, (key) => FULL_IMAGE_ELEMENT_ID_SET.has(key)) as Partial<
    Record<FullImageElementId, Offset>
  >;
}

export function sanitizeFullImageSizeMap(
  raw: unknown,
): Partial<Record<FullImageElementId, Size>> {
  return sanitizeSizesBy(raw, (key) => FULL_IMAGE_ELEMENT_ID_SET.has(key)) as Partial<
    Record<FullImageElementId, Size>
  >;
}

export function sanitizeMediaOffsetMap(
  raw: unknown,
): Partial<Record<MediaElementId, Offset>> {
  return sanitizeOffsetsBy(raw, (key) => MEDIA_ELEMENT_ID_SET.has(key)) as Partial<
    Record<MediaElementId, Offset>
  >;
}

export function sanitizeMediaSizeMap(
  raw: unknown,
): Partial<Record<MediaElementId, Size>> {
  return sanitizeSizesBy(raw, (key) => MEDIA_ELEMENT_ID_SET.has(key)) as Partial<
    Record<MediaElementId, Size>
  >;
}

export function sanitizeImageOffsetMap(
  raw: unknown,
): Partial<Record<ImageElementId, Offset>> {
  return sanitizeOffsetsBy(raw, (key) => IMAGE_ELEMENT_ID_SET.has(key)) as Partial<
    Record<ImageElementId, Offset>
  >;
}

export function sanitizeImageSizeMap(
  raw: unknown,
): Partial<Record<ImageElementId, Size>> {
  return sanitizeSizesBy(raw, (key) => IMAGE_ELEMENT_ID_SET.has(key)) as Partial<
    Record<ImageElementId, Size>
  >;
}

export function sanitizeVideoOffsetMap(
  raw: unknown,
): Partial<Record<VideoElementId, Offset>> {
  return sanitizeOffsetsBy(raw, (key) => VIDEO_ELEMENT_ID_SET.has(key)) as Partial<
    Record<VideoElementId, Offset>
  >;
}

export function sanitizeVideoSizeMap(
  raw: unknown,
): Partial<Record<VideoElementId, Size>> {
  return sanitizeSizesBy(raw, (key) => VIDEO_ELEMENT_ID_SET.has(key)) as Partial<
    Record<VideoElementId, Size>
  >;
}

/**
 * Нормализует карту позиций и размеров для всех 3 устройств.
 */
export function sanitizeResponsiveBoxes(
  rawResponsive: unknown,
): Record<DeviceMode, DeviceBoxMap> {
  const resObj =
    rawResponsive && typeof rawResponsive === 'object'
      ? (rawResponsive as Record<string, unknown>)
      : {};

  const rawDesktop =
    resObj.desktop && typeof resObj.desktop === 'object'
      ? (resObj.desktop as Record<string, unknown>)
      : null;

  const readSecondary = (mode: 'tablet' | 'mobile'): DeviceBoxMap => {
    const rawMode =
      resObj[mode] && typeof resObj[mode] === 'object'
        ? (resObj[mode] as Record<string, unknown>)
        : null;
    return {
      offsets: sanitizeOffsetMap(rawMode?.offsets),
      sizes: sanitizeSizeMap(rawMode?.sizes),
    };
  };

  return {
    desktop: {
      offsets: sanitizeOffsetMap(rawDesktop?.offsets),
      sizes: sanitizeSizeMap(rawDesktop?.sizes),
    },
    tablet: readSecondary('tablet'),
    mobile: readSecondary('mobile'),
  };
}

interface AnyBoxMap {
  offsets: Partial<Record<AnyElementId, Offset>>;
  sizes: Partial<Record<AnyElementId, Size>>;
}

/**
 * Универсальный доступ к позициям и размерам элементов блока:
 * у обложки они хранятся по устройствам в `responsive`, у лид-формы и пакетов цен — плоско в `offsets`/`sizes`.
 */
function getAnyBoxes(block: LandingBlock, device: DeviceMode): AnyBoxMap {
  if (block.type === 'divider' || block.type === 'popup' || block.type === 'html') {
    return { offsets: {}, sizes: {} };
  }
  if (
    block.type === 'leadForm' ||
    block.type === 'pricing' ||
    block.type === 'cta' ||
    block.type === 'carousel' ||
    block.type === 'grid' ||
    block.type === 'platform' ||
    block.type === 'stats' ||
    block.type === 'merits' ||
    block.type === 'steps' ||
    block.type === 'teachers' ||
    block.type === 'heading' ||
    block.type === 'features' ||
    block.type === 'courses' ||
    block.type === 'reviews' ||
    block.type === 'locations' ||
    block.type === 'contacts' ||
    block.type === 'faq' ||
    block.type === 'menu' ||
    block.type === 'textCols' ||
    block.type === 'gallery' ||
    block.type === 'timer' ||
    block.type === 'pricingTable' ||
    block.type === 'logos' ||
    block.type === 'map' ||
    block.type === 'textPhoto' ||
    block.type === 'zigzag' ||
    block.type === 'cardsGrid' ||
    block.type === 'tabs' ||
    block.type === 'checklist' ||
    block.type === 'audience' ||
    block.type === 'author' ||
    block.type === 'schedule' ||
    block.type === 'beforeAfter' ||
    block.type === 'bonuses' ||
    block.type === 'certificate' ||
    block.type === 'subscribe' ||
    block.type === 'marquee' ||
    block.type === 'files' ||
    block.type === 'table' ||
    block.type === 'quiz' ||
    block.type === 'calculator' ||
    block.type === 'groups' ||
    block.type === 'videoReviews' ||
    block.type === 'ratings' ||
    block.type === 'guarantee' ||
    block.type === 'promo' ||
    block.type === 'salaries' ||
    block.type === 'roadmap' ||
    block.type === 'articles' ||
    block.type === 'promoBar' ||
    block.type === 'anchorMenu' ||
    block.type === 'floatingButton' ||
    block.type === 'footer' ||
    block.type === 'fullImage' ||
    block.type === 'media' ||
    block.type === 'image' ||
    block.type === 'video'
  ) {
    return { offsets: block.offsets, sizes: block.sizes };
  }
  const branch = block.responsive?.[device];
  return {
    offsets: branch?.offsets ?? {},
    sizes: branch?.sizes ?? {},
  };
}

/**
 * Приводит карту позиций и размеров блока к валидному виду для всех 3 устройств.
 */
export function normalizeBlockResponsive(block: CoverBlock): CoverBlock;
export function normalizeBlockResponsive(block: LeadFormBlock): LeadFormBlock;
export function normalizeBlockResponsive(block: PricingBlock): PricingBlock;
export function normalizeBlockResponsive(block: CtaBlock): CtaBlock;
export function normalizeBlockResponsive(block: CarouselBlock): CarouselBlock;
export function normalizeBlockResponsive(block: CourseGridBlock): CourseGridBlock;
export function normalizeBlockResponsive(block: PlatformBlock): PlatformBlock;
export function normalizeBlockResponsive(block: StatsBlock): StatsBlock;
export function normalizeBlockResponsive(block: MeritsBlock): MeritsBlock;
export function normalizeBlockResponsive(block: StepsBlock): StepsBlock;
export function normalizeBlockResponsive(block: TeachersBlock): TeachersBlock;
export function normalizeBlockResponsive(block: HeadingBlock): HeadingBlock;
export function normalizeBlockResponsive(block: FeaturesBlock): FeaturesBlock;
export function normalizeBlockResponsive(block: CoursesBlock): CoursesBlock;
export function normalizeBlockResponsive(block: ReviewsBlock): ReviewsBlock;
export function normalizeBlockResponsive(block: LocationsBlock): LocationsBlock;
export function normalizeBlockResponsive(block: ContactsBlock): ContactsBlock;
export function normalizeBlockResponsive(block: FaqBlock): FaqBlock;
export function normalizeBlockResponsive(block: MenuBlock): MenuBlock;
export function normalizeBlockResponsive(block: TextColsBlock): TextColsBlock;
export function normalizeBlockResponsive(block: GalleryBlock): GalleryBlock;
export function normalizeBlockResponsive(block: TimerBlock): TimerBlock;
export function normalizeBlockResponsive(block: PricingTableBlock): PricingTableBlock;
export function normalizeBlockResponsive(block: LogosBlock): LogosBlock;
export function normalizeBlockResponsive(block: MapBlock): MapBlock;
export function normalizeBlockResponsive(block: DividerBlock): DividerBlock;
export function normalizeBlockResponsive(block: PopupBlock): PopupBlock;
export function normalizeBlockResponsive(block: TextPhotoBlock): TextPhotoBlock;
export function normalizeBlockResponsive(block: ZigzagBlock): ZigzagBlock;
export function normalizeBlockResponsive(block: CardsGridBlock): CardsGridBlock;
export function normalizeBlockResponsive(block: TabsBlock): TabsBlock;
export function normalizeBlockResponsive(block: ChecklistBlock): ChecklistBlock;
export function normalizeBlockResponsive(block: AudienceBlock): AudienceBlock;
export function normalizeBlockResponsive(block: AuthorBlock): AuthorBlock;
export function normalizeBlockResponsive(block: ScheduleBlock): ScheduleBlock;
export function normalizeBlockResponsive(block: BeforeAfterBlock): BeforeAfterBlock;
export function normalizeBlockResponsive(block: BonusesBlock): BonusesBlock;
export function normalizeBlockResponsive(block: CertificateBlock): CertificateBlock;
export function normalizeBlockResponsive(block: SubscribeBlock): SubscribeBlock;
export function normalizeBlockResponsive(block: MarqueeBlock): MarqueeBlock;
export function normalizeBlockResponsive(block: FilesBlock): FilesBlock;
export function normalizeBlockResponsive(block: TableBlock): TableBlock;
export function normalizeBlockResponsive(block: HtmlBlock): HtmlBlock;
export function normalizeBlockResponsive(block: QuizBlock): QuizBlock;
export function normalizeBlockResponsive(block: CalculatorBlock): CalculatorBlock;
export function normalizeBlockResponsive(block: GroupsBlock): GroupsBlock;
export function normalizeBlockResponsive(block: VideoReviewsBlock): VideoReviewsBlock;
export function normalizeBlockResponsive(block: RatingsBlock): RatingsBlock;
export function normalizeBlockResponsive(block: GuaranteeBlock): GuaranteeBlock;
export function normalizeBlockResponsive(block: PromoBlock): PromoBlock;
export function normalizeBlockResponsive(block: SalariesBlock): SalariesBlock;
export function normalizeBlockResponsive(block: RoadmapBlock): RoadmapBlock;
export function normalizeBlockResponsive(block: ArticlesBlock): ArticlesBlock;
export function normalizeBlockResponsive(block: PromoBarBlock): PromoBarBlock;
export function normalizeBlockResponsive(block: AnchorMenuBlock): AnchorMenuBlock;
export function normalizeBlockResponsive(block: FloatingButtonBlock): FloatingButtonBlock;
export function normalizeBlockResponsive(block: FooterBlock): FooterBlock;
export function normalizeBlockResponsive(block: FullImageBlock): FullImageBlock;
export function normalizeBlockResponsive(block: MediaBlock): MediaBlock;
export function normalizeBlockResponsive(block: ImageBlock): ImageBlock;
export function normalizeBlockResponsive(block: VideoBlock): VideoBlock;
export function normalizeBlockResponsive(block: LandingBlock): LandingBlock;
export function normalizeBlockResponsive(block: LandingBlock): LandingBlock {
  if (block.type === 'leadForm') {
    return {
      ...block,
      offsets: sanitizeLeadFormOffsetMap(block.offsets),
      sizes: sanitizeLeadFormSizeMap(block.sizes),
    };
  }
  if (block.type === 'pricing') {
    return {
      ...block,
      offsets: sanitizePricingOffsetMap(block.offsets),
      sizes: sanitizePricingSizeMap(block.sizes),
    };
  }
  if (block.type === 'cta') {
    return {
      ...block,
      offsets: sanitizeCtaOffsetMap(block.offsets),
      sizes: sanitizeCtaSizeMap(block.sizes),
    };
  }
  if (block.type === 'carousel') {
    return {
      ...block,
      offsets: sanitizeCarouselOffsetMap(block.offsets),
      sizes: sanitizeCarouselSizeMap(block.sizes),
    };
  }
  if (block.type === 'grid') {
    return {
      ...block,
      offsets: sanitizeCourseGridOffsetMap(block.offsets),
      sizes: sanitizeCourseGridSizeMap(block.sizes),
    };
  }
  if (block.type === 'platform') {
    return {
      ...block,
      offsets: sanitizePlatformOffsetMap(block.offsets),
      sizes: sanitizePlatformSizeMap(block.sizes),
    };
  }
  if (block.type === 'stats') {
    return {
      ...block,
      offsets: sanitizeStatsOffsetMap(block.offsets),
      sizes: sanitizeStatsSizeMap(block.sizes),
    };
  }
  if (block.type === 'merits') {
    return {
      ...block,
      offsets: sanitizeMeritsOffsetMap(block.offsets),
      sizes: sanitizeMeritsSizeMap(block.sizes),
    };
  }
  if (block.type === 'steps') {
    return {
      ...block,
      offsets: sanitizeStepsOffsetMap(block.offsets),
      sizes: sanitizeStepsSizeMap(block.sizes),
    };
  }
  if (block.type === 'teachers') {
    return {
      ...block,
      offsets: sanitizeTeachersOffsetMap(block.offsets),
      sizes: sanitizeTeachersSizeMap(block.sizes),
    };
  }
  if (block.type === 'heading') {
    return {
      ...block,
      offsets: sanitizeHeadingOffsetMap(block.offsets),
      sizes: sanitizeHeadingSizeMap(block.sizes),
    };
  }
  if (block.type === 'features') {
    return {
      ...block,
      offsets: sanitizeFeaturesOffsetMap(block.offsets),
      sizes: sanitizeFeaturesSizeMap(block.sizes),
    };
  }
  if (block.type === 'courses') {
    return {
      ...block,
      offsets: sanitizeCoursesOffsetMap(block.offsets),
      sizes: sanitizeCoursesSizeMap(block.sizes),
    };
  }
  if (block.type === 'reviews') {
    return {
      ...block,
      offsets: sanitizeReviewsOffsetMap(block.offsets),
      sizes: sanitizeReviewsSizeMap(block.sizes),
    };
  }
  if (block.type === 'locations') {
    return {
      ...block,
      offsets: sanitizeLocationsOffsetMap(block.offsets),
      sizes: sanitizeLocationsSizeMap(block.sizes),
    };
  }
  if (block.type === 'contacts') {
    return {
      ...block,
      offsets: sanitizeContactsOffsetMap(block.offsets),
      sizes: sanitizeContactsSizeMap(block.sizes),
    };
  }
  if (block.type === 'faq') {
    return {
      ...block,
      offsets: sanitizeFaqOffsetMap(block.offsets),
      sizes: sanitizeFaqSizeMap(block.sizes),
    };
  }
  if (block.type === 'menu') {
    return {
      ...block,
      offsets: sanitizeMenuOffsetMap(block.offsets),
      sizes: sanitizeMenuSizeMap(block.sizes),
    };
  }
  if (block.type === 'textCols') {
    return {
      ...block,
      offsets: sanitizeTextColsOffsetMap(block.offsets),
      sizes: sanitizeTextColsSizeMap(block.sizes),
    };
  }
  if (block.type === 'gallery') {
    return {
      ...block,
      offsets: sanitizeGalleryOffsetMap(block.offsets),
      sizes: sanitizeGallerySizeMap(block.sizes),
    };
  }
  if (block.type === 'timer') {
    return {
      ...block,
      offsets: sanitizeTimerOffsetMap(block.offsets),
      sizes: sanitizeTimerSizeMap(block.sizes),
    };
  }
  if (block.type === 'pricingTable') {
    return {
      ...block,
      offsets: sanitizePricingTableOffsetMap(block.offsets),
      sizes: sanitizePricingTableSizeMap(block.sizes),
    };
  }
  if (block.type === 'logos') {
    return {
      ...block,
      offsets: sanitizeLogosOffsetMap(block.offsets),
      sizes: sanitizeLogosSizeMap(block.sizes),
    };
  }
  if (block.type === 'map') {
    return {
      ...block,
      offsets: sanitizeMapOffsetMap(block.offsets),
      sizes: sanitizeMapSizeMap(block.sizes),
    };
  }
  if (block.type === 'textPhoto') {
    return {
      ...block,
      offsets: sanitizeTextPhotoOffsetMap(block.offsets),
      sizes: sanitizeTextPhotoSizeMap(block.sizes),
    };
  }
  if (block.type === 'zigzag') {
    return {
      ...block,
      offsets: sanitizeZigzagOffsetMap(block.offsets),
      sizes: sanitizeZigzagSizeMap(block.sizes),
    };
  }
  if (block.type === 'cardsGrid') {
    return {
      ...block,
      offsets: sanitizeCardsGridOffsetMap(block.offsets),
      sizes: sanitizeCardsGridSizeMap(block.sizes),
    };
  }
  if (block.type === 'tabs') {
    return {
      ...block,
      offsets: sanitizeTabsOffsetMap(block.offsets),
      sizes: sanitizeTabsSizeMap(block.sizes),
    };
  }
  if (block.type === 'checklist') {
    return {
      ...block,
      offsets: sanitizeChecklistOffsetMap(block.offsets),
      sizes: sanitizeChecklistSizeMap(block.sizes),
    };
  }
  if (block.type === 'audience') {
    return {
      ...block,
      offsets: sanitizeAudienceOffsetMap(block.offsets),
      sizes: sanitizeAudienceSizeMap(block.sizes),
    };
  }
  if (block.type === 'author') {
    return {
      ...block,
      offsets: sanitizeAuthorOffsetMap(block.offsets),
      sizes: sanitizeAuthorSizeMap(block.sizes),
    };
  }
  if (block.type === 'schedule') {
    return {
      ...block,
      offsets: sanitizeScheduleOffsetMap(block.offsets),
      sizes: sanitizeScheduleSizeMap(block.sizes),
    };
  }
  if (block.type === 'beforeAfter') {
    return {
      ...block,
      offsets: sanitizeBeforeAfterOffsetMap(block.offsets),
      sizes: sanitizeBeforeAfterSizeMap(block.sizes),
    };
  }
  if (block.type === 'bonuses') {
    return {
      ...block,
      offsets: sanitizeBonusesOffsetMap(block.offsets),
      sizes: sanitizeBonusesSizeMap(block.sizes),
    };
  }
  if (block.type === 'certificate') {
    return {
      ...block,
      offsets: sanitizeCertificateOffsetMap(block.offsets),
      sizes: sanitizeCertificateSizeMap(block.sizes),
    };
  }
  if (block.type === 'subscribe') {
    return {
      ...block,
      offsets: sanitizeSubscribeOffsetMap(block.offsets),
      sizes: sanitizeSubscribeSizeMap(block.sizes),
    };
  }
  if (block.type === 'marquee') {
    return {
      ...block,
      offsets: sanitizeMarqueeOffsetMap(block.offsets),
      sizes: sanitizeMarqueeSizeMap(block.sizes),
    };
  }
  if (block.type === 'files') {
    return {
      ...block,
      offsets: sanitizeFilesOffsetMap(block.offsets),
      sizes: sanitizeFilesSizeMap(block.sizes),
    };
  }
  if (block.type === 'table') {
    return {
      ...block,
      offsets: sanitizeTableOffsetMap(block.offsets),
      sizes: sanitizeTableSizeMap(block.sizes),
    };
  }
  if (block.type === 'quiz') {
    return {
      ...block,
      offsets: sanitizeQuizOffsetMap(block.offsets),
      sizes: sanitizeQuizSizeMap(block.sizes),
    };
  }
  if (block.type === 'calculator') {
    return {
      ...block,
      offsets: sanitizeCalculatorOffsetMap(block.offsets),
      sizes: sanitizeCalculatorSizeMap(block.sizes),
    };
  }
  if (block.type === 'groups') {
    return {
      ...block,
      offsets: sanitizeGroupsOffsetMap(block.offsets),
      sizes: sanitizeGroupsSizeMap(block.sizes),
    };
  }
  if (block.type === 'videoReviews') {
    return {
      ...block,
      offsets: sanitizeVideoReviewsOffsetMap(block.offsets),
      sizes: sanitizeVideoReviewsSizeMap(block.sizes),
    };
  }
  if (block.type === 'ratings') {
    return {
      ...block,
      offsets: sanitizeRatingsOffsetMap(block.offsets),
      sizes: sanitizeRatingsSizeMap(block.sizes),
    };
  }
  if (block.type === 'guarantee') {
    return {
      ...block,
      offsets: sanitizeGuaranteeOffsetMap(block.offsets),
      sizes: sanitizeGuaranteeSizeMap(block.sizes),
    };
  }
  if (block.type === 'promo') {
    return {
      ...block,
      offsets: sanitizePromoOffsetMap(block.offsets),
      sizes: sanitizePromoSizeMap(block.sizes),
    };
  }
  if (block.type === 'salaries') {
    return {
      ...block,
      offsets: sanitizeSalariesOffsetMap(block.offsets),
      sizes: sanitizeSalariesSizeMap(block.sizes),
    };
  }
  if (block.type === 'roadmap') {
    return {
      ...block,
      offsets: sanitizeRoadmapOffsetMap(block.offsets),
      sizes: sanitizeRoadmapSizeMap(block.sizes),
    };
  }
  if (block.type === 'articles') {
    return {
      ...block,
      offsets: sanitizeArticlesOffsetMap(block.offsets),
      sizes: sanitizeArticlesSizeMap(block.sizes),
    };
  }
  if (block.type === 'promoBar') {
    return {
      ...block,
      offsets: sanitizePromoBarOffsetMap(block.offsets),
      sizes: sanitizePromoBarSizeMap(block.sizes),
    };
  }
  if (block.type === 'anchorMenu') {
    return {
      ...block,
      offsets: sanitizeAnchorMenuOffsetMap(block.offsets),
      sizes: sanitizeAnchorMenuSizeMap(block.sizes),
    };
  }
  if (block.type === 'floatingButton') {
    return {
      ...block,
      offsets: sanitizeFloatingButtonOffsetMap(block.offsets),
      sizes: sanitizeFloatingButtonSizeMap(block.sizes),
    };
  }
  if (block.type === 'footer') {
    return {
      ...block,
      offsets: sanitizeFooterOffsetMap(block.offsets),
      sizes: sanitizeFooterSizeMap(block.sizes),
    };
  }
  if (block.type === 'fullImage') {
    return {
      ...block,
      offsets: sanitizeFullImageOffsetMap(block.offsets),
      sizes: sanitizeFullImageSizeMap(block.sizes),
    };
  }
  if (block.type === 'media') {
    return {
      ...block,
      offsets: sanitizeMediaOffsetMap(block.offsets),
      sizes: sanitizeMediaSizeMap(block.sizes),
    };
  }
  if (block.type === 'image') {
    return {
      ...block,
      offsets: sanitizeImageOffsetMap(block.offsets),
      sizes: sanitizeImageSizeMap(block.sizes),
    };
  }
  if (block.type === 'video') {
    return {
      ...block,
      offsets: sanitizeVideoOffsetMap(block.offsets),
      sizes: sanitizeVideoSizeMap(block.sizes),
    };
  }
  if (block.type === 'divider' || block.type === 'popup' || block.type === 'html') {
    return block;
  }
  return {
    ...block,
    responsive: sanitizeResponsiveBoxes(block.responsive),
  };
}

export function getDeviceBoxes(block: LandingBlock, device: DeviceMode): DeviceBoxMap {
  const boxes = getAnyBoxes(block, device);
  return {
    offsets: boxes.offsets as DeviceBoxMap['offsets'],
    sizes: boxes.sizes as DeviceBoxMap['sizes'],
  };
}

export function getElementBoxForDevice(
  block: LandingBlock,
  device: DeviceMode,
  el: AnyElementId,
): ElementBox {
  const boxes = getAnyBoxes(block, device);
  return {
    offset: boxes.offsets[el],
    size: boxes.sizes[el],
  };
}

export function hasDeviceBoxOverrides(block: LandingBlock, device: DeviceMode): boolean {
  const boxes = getAnyBoxes(block, device);
  return Object.keys(boxes.offsets).length > 0 || Object.keys(boxes.sizes).length > 0;
}

export function setElementBoxForDevice(
  block: LandingBlock,
  device: DeviceMode,
  el: AnyElementId,
  box: ElementBox,
): LandingBlock {
  if (block.type === 'leadForm') {
    const key = el as LeadFormElementId;
    return {
      ...block,
      offsets: box.offset ? { ...block.offsets, [key]: box.offset } : block.offsets,
      sizes: box.size ? { ...block.sizes, [key]: box.size } : block.sizes,
    };
  }

  if (block.type === 'pricing') {
    const key = el as PricingElementId;
    return {
      ...block,
      offsets: box.offset ? { ...block.offsets, [key]: box.offset } : block.offsets,
      sizes: box.size ? { ...block.sizes, [key]: box.size } : block.sizes,
    };
  }

  if (block.type === 'cta') {
    const key = el as CtaElementId;
    return {
      ...block,
      offsets: box.offset ? { ...block.offsets, [key]: box.offset } : block.offsets,
      sizes: box.size ? { ...block.sizes, [key]: box.size } : block.sizes,
    };
  }

  if (block.type === 'carousel') {
    const key = el as CarouselElementId;
    return {
      ...block,
      offsets: box.offset ? { ...block.offsets, [key]: box.offset } : block.offsets,
      sizes: box.size ? { ...block.sizes, [key]: box.size } : block.sizes,
    };
  }

  if (block.type === 'grid') {
    const key = el as CourseGridElementId;
    return {
      ...block,
      offsets: box.offset ? { ...block.offsets, [key]: box.offset } : block.offsets,
      sizes: box.size ? { ...block.sizes, [key]: box.size } : block.sizes,
    };
  }

  if (block.type === 'platform') {
    const key = el as PlatformElementId;
    return {
      ...block,
      offsets: box.offset ? { ...block.offsets, [key]: box.offset } : block.offsets,
      sizes: box.size ? { ...block.sizes, [key]: box.size } : block.sizes,
    };
  }

  if (block.type === 'stats') {
    const key = el as StatsElementId;
    return {
      ...block,
      offsets: box.offset ? { ...block.offsets, [key]: box.offset } : block.offsets,
      sizes: box.size ? { ...block.sizes, [key]: box.size } : block.sizes,
    };
  }

  if (block.type === 'merits') {
    const key = el as MeritsElementId;
    return {
      ...block,
      offsets: box.offset ? { ...block.offsets, [key]: box.offset } : block.offsets,
      sizes: box.size ? { ...block.sizes, [key]: box.size } : block.sizes,
    };
  }

  if (block.type === 'steps') {
    const key = el as StepsElementId;
    return {
      ...block,
      offsets: box.offset ? { ...block.offsets, [key]: box.offset } : block.offsets,
      sizes: box.size ? { ...block.sizes, [key]: box.size } : block.sizes,
    };
  }

  if (block.type === 'teachers') {
    const key = el as TeachersElementId;
    return {
      ...block,
      offsets: box.offset ? { ...block.offsets, [key]: box.offset } : block.offsets,
      sizes: box.size ? { ...block.sizes, [key]: box.size } : block.sizes,
    };
  }

  if (block.type === 'heading') {
    const key = el as HeadingElementId;
    return {
      ...block,
      offsets: box.offset ? { ...block.offsets, [key]: box.offset } : block.offsets,
      sizes: box.size ? { ...block.sizes, [key]: box.size } : block.sizes,
    };
  }

  if (block.type === 'features') {
    const key = el as FeaturesElementId;
    return {
      ...block,
      offsets: box.offset ? { ...block.offsets, [key]: box.offset } : block.offsets,
      sizes: box.size ? { ...block.sizes, [key]: box.size } : block.sizes,
    };
  }

  if (block.type === 'courses') {
    const key = el as CoursesElementId;
    return {
      ...block,
      offsets: box.offset ? { ...block.offsets, [key]: box.offset } : block.offsets,
      sizes: box.size ? { ...block.sizes, [key]: box.size } : block.sizes,
    };
  }

  if (block.type === 'reviews') {
    const key = el as ReviewsElementId;
    return {
      ...block,
      offsets: box.offset ? { ...block.offsets, [key]: box.offset } : block.offsets,
      sizes: box.size ? { ...block.sizes, [key]: box.size } : block.sizes,
    };
  }

  if (block.type === 'locations') {
    const key = el as LocationsElementId;
    return {
      ...block,
      offsets: box.offset ? { ...block.offsets, [key]: box.offset } : block.offsets,
      sizes: box.size ? { ...block.sizes, [key]: box.size } : block.sizes,
    };
  }

  if (block.type === 'contacts') {
    const key = el as ContactsElementId;
    return {
      ...block,
      offsets: box.offset ? { ...block.offsets, [key]: box.offset } : block.offsets,
      sizes: box.size ? { ...block.sizes, [key]: box.size } : block.sizes,
    };
  }

  if (block.type === 'faq') {
    const key = el as FaqElementId;
    return {
      ...block,
      offsets: box.offset ? { ...block.offsets, [key]: box.offset } : block.offsets,
      sizes: box.size ? { ...block.sizes, [key]: box.size } : block.sizes,
    };
  }

  if (block.type === 'menu') {
    const key = el as MenuElementId;
    return {
      ...block,
      offsets: box.offset ? { ...block.offsets, [key]: box.offset } : block.offsets,
      sizes: box.size ? { ...block.sizes, [key]: box.size } : block.sizes,
    };
  }

  if (block.type === 'textCols') {
    const key = el as TextColsElementId;
    return {
      ...block,
      offsets: box.offset ? { ...block.offsets, [key]: box.offset } : block.offsets,
      sizes: box.size ? { ...block.sizes, [key]: box.size } : block.sizes,
    };
  }

  if (block.type === 'gallery') {
    const key = el as GalleryElementId;
    return {
      ...block,
      offsets: box.offset ? { ...block.offsets, [key]: box.offset } : block.offsets,
      sizes: box.size ? { ...block.sizes, [key]: box.size } : block.sizes,
    };
  }

  if (block.type === 'timer') {
    const key = el as TimerElementId;
    return {
      ...block,
      offsets: box.offset ? { ...block.offsets, [key]: box.offset } : block.offsets,
      sizes: box.size ? { ...block.sizes, [key]: box.size } : block.sizes,
    };
  }

  if (block.type === 'pricingTable') {
    const key = el as PricingTableElementId;
    return {
      ...block,
      offsets: box.offset ? { ...block.offsets, [key]: box.offset } : block.offsets,
      sizes: box.size ? { ...block.sizes, [key]: box.size } : block.sizes,
    };
  }

  if (block.type === 'logos') {
    const key = el as LogosElementId;
    return {
      ...block,
      offsets: box.offset ? { ...block.offsets, [key]: box.offset } : block.offsets,
      sizes: box.size ? { ...block.sizes, [key]: box.size } : block.sizes,
    };
  }

  if (block.type === 'map') {
    const key = el as MapElementId;
    return {
      ...block,
      offsets: box.offset ? { ...block.offsets, [key]: box.offset } : block.offsets,
      sizes: box.size ? { ...block.sizes, [key]: box.size } : block.sizes,
    };
  }

  if (block.type === 'textPhoto') {
    const key = el as TextPhotoElementId;
    return {
      ...block,
      offsets: box.offset ? { ...block.offsets, [key]: box.offset } : block.offsets,
      sizes: box.size ? { ...block.sizes, [key]: box.size } : block.sizes,
    };
  }

  if (block.type === 'zigzag') {
    const key = el as ZigzagElementId;
    return {
      ...block,
      offsets: box.offset ? { ...block.offsets, [key]: box.offset } : block.offsets,
      sizes: box.size ? { ...block.sizes, [key]: box.size } : block.sizes,
    };
  }

  if (block.type === 'cardsGrid') {
    const key = el as CardsGridElementId;
    return {
      ...block,
      offsets: box.offset ? { ...block.offsets, [key]: box.offset } : block.offsets,
      sizes: box.size ? { ...block.sizes, [key]: box.size } : block.sizes,
    };
  }

  if (block.type === 'tabs') {
    const key = el as TabsElementId;
    return {
      ...block,
      offsets: box.offset ? { ...block.offsets, [key]: box.offset } : block.offsets,
      sizes: box.size ? { ...block.sizes, [key]: box.size } : block.sizes,
    };
  }

  if (block.type === 'checklist') {
    const key = el as ChecklistElementId;
    return {
      ...block,
      offsets: box.offset ? { ...block.offsets, [key]: box.offset } : block.offsets,
      sizes: box.size ? { ...block.sizes, [key]: box.size } : block.sizes,
    };
  }

  if (block.type === 'audience') {
    const key = el as AudienceElementId;
    return {
      ...block,
      offsets: box.offset ? { ...block.offsets, [key]: box.offset } : block.offsets,
      sizes: box.size ? { ...block.sizes, [key]: box.size } : block.sizes,
    };
  }

  if (block.type === 'author') {
    const key = el as AuthorElementId;
    return {
      ...block,
      offsets: box.offset ? { ...block.offsets, [key]: box.offset } : block.offsets,
      sizes: box.size ? { ...block.sizes, [key]: box.size } : block.sizes,
    };
  }

  if (block.type === 'schedule') {
    const key = el as ScheduleElementId;
    return {
      ...block,
      offsets: box.offset ? { ...block.offsets, [key]: box.offset } : block.offsets,
      sizes: box.size ? { ...block.sizes, [key]: box.size } : block.sizes,
    };
  }

  if (block.type === 'beforeAfter') {
    const key = el as BeforeAfterElementId;
    return {
      ...block,
      offsets: box.offset ? { ...block.offsets, [key]: box.offset } : block.offsets,
      sizes: box.size ? { ...block.sizes, [key]: box.size } : block.sizes,
    };
  }

  if (block.type === 'bonuses') {
    const key = el as BonusesElementId;
    return {
      ...block,
      offsets: box.offset ? { ...block.offsets, [key]: box.offset } : block.offsets,
      sizes: box.size ? { ...block.sizes, [key]: box.size } : block.sizes,
    };
  }

  if (block.type === 'certificate') {
    const key = el as CertificateElementId;
    return {
      ...block,
      offsets: box.offset ? { ...block.offsets, [key]: box.offset } : block.offsets,
      sizes: box.size ? { ...block.sizes, [key]: box.size } : block.sizes,
    };
  }

  if (block.type === 'subscribe') {
    const key = el as SubscribeElementId;
    return {
      ...block,
      offsets: box.offset ? { ...block.offsets, [key]: box.offset } : block.offsets,
      sizes: box.size ? { ...block.sizes, [key]: box.size } : block.sizes,
    };
  }

  if (block.type === 'marquee') {
    const key = el as MarqueeElementId;
    return {
      ...block,
      offsets: box.offset ? { ...block.offsets, [key]: box.offset } : block.offsets,
      sizes: box.size ? { ...block.sizes, [key]: box.size } : block.sizes,
    };
  }

  if (block.type === 'files') {
    const key = el as FilesElementId;
    return {
      ...block,
      offsets: box.offset ? { ...block.offsets, [key]: box.offset } : block.offsets,
      sizes: box.size ? { ...block.sizes, [key]: box.size } : block.sizes,
    };
  }

  if (block.type === 'table') {
    const key = el as TableElementId;
    return {
      ...block,
      offsets: box.offset ? { ...block.offsets, [key]: box.offset } : block.offsets,
      sizes: box.size ? { ...block.sizes, [key]: box.size } : block.sizes,
    };
  }

  if (block.type === 'quiz') {
    const key = el as QuizElementId;
    return {
      ...block,
      offsets: box.offset ? { ...block.offsets, [key]: box.offset } : block.offsets,
      sizes: box.size ? { ...block.sizes, [key]: box.size } : block.sizes,
    };
  }

  if (block.type === 'calculator') {
    const key = el as CalculatorElementId;
    return {
      ...block,
      offsets: box.offset ? { ...block.offsets, [key]: box.offset } : block.offsets,
      sizes: box.size ? { ...block.sizes, [key]: box.size } : block.sizes,
    };
  }

  if (block.type === 'groups') {
    const key = el as GroupsElementId;
    return {
      ...block,
      offsets: box.offset ? { ...block.offsets, [key]: box.offset } : block.offsets,
      sizes: box.size ? { ...block.sizes, [key]: box.size } : block.sizes,
    };
  }

  if (block.type === 'videoReviews') {
    const key = el as VideoReviewsElementId;
    return {
      ...block,
      offsets: box.offset ? { ...block.offsets, [key]: box.offset } : block.offsets,
      sizes: box.size ? { ...block.sizes, [key]: box.size } : block.sizes,
    };
  }

  if (block.type === 'ratings') {
    const key = el as RatingsElementId;
    return {
      ...block,
      offsets: box.offset ? { ...block.offsets, [key]: box.offset } : block.offsets,
      sizes: box.size ? { ...block.sizes, [key]: box.size } : block.sizes,
    };
  }

  if (block.type === 'guarantee') {
    const key = el as GuaranteeElementId;
    return {
      ...block,
      offsets: box.offset ? { ...block.offsets, [key]: box.offset } : block.offsets,
      sizes: box.size ? { ...block.sizes, [key]: box.size } : block.sizes,
    };
  }

  if (block.type === 'promo') {
    const key = el as PromoElementId;
    return {
      ...block,
      offsets: box.offset ? { ...block.offsets, [key]: box.offset } : block.offsets,
      sizes: box.size ? { ...block.sizes, [key]: box.size } : block.sizes,
    };
  }

  if (block.type === 'salaries') {
    const key = el as SalariesElementId;
    return {
      ...block,
      offsets: box.offset ? { ...block.offsets, [key]: box.offset } : block.offsets,
      sizes: box.size ? { ...block.sizes, [key]: box.size } : block.sizes,
    };
  }

  if (block.type === 'roadmap') {
    const key = el as RoadmapElementId;
    return {
      ...block,
      offsets: box.offset ? { ...block.offsets, [key]: box.offset } : block.offsets,
      sizes: box.size ? { ...block.sizes, [key]: box.size } : block.sizes,
    };
  }

  if (block.type === 'articles') {
    const key = el as ArticlesElementId;
    return {
      ...block,
      offsets: box.offset ? { ...block.offsets, [key]: box.offset } : block.offsets,
      sizes: box.size ? { ...block.sizes, [key]: box.size } : block.sizes,
    };
  }

  if (block.type === 'promoBar') {
    const key = el as PromoBarElementId;
    return {
      ...block,
      offsets: box.offset ? { ...block.offsets, [key]: box.offset } : block.offsets,
      sizes: box.size ? { ...block.sizes, [key]: box.size } : block.sizes,
    };
  }

  if (block.type === 'anchorMenu') {
    const key = el as AnchorMenuElementId;
    return {
      ...block,
      offsets: box.offset ? { ...block.offsets, [key]: box.offset } : block.offsets,
      sizes: box.size ? { ...block.sizes, [key]: box.size } : block.sizes,
    };
  }

  if (block.type === 'floatingButton') {
    const key = el as FloatingButtonElementId;
    return {
      ...block,
      offsets: box.offset ? { ...block.offsets, [key]: box.offset } : block.offsets,
      sizes: box.size ? { ...block.sizes, [key]: box.size } : block.sizes,
    };
  }

  if (block.type === 'footer') {
    const key = el as FooterElementId;
    return {
      ...block,
      offsets: box.offset ? { ...block.offsets, [key]: box.offset } : block.offsets,
      sizes: box.size ? { ...block.sizes, [key]: box.size } : block.sizes,
    };
  }

  if (block.type === 'fullImage') {
    const key = el as FullImageElementId;
    return {
      ...block,
      offsets: box.offset ? { ...block.offsets, [key]: box.offset } : block.offsets,
      sizes: box.size ? { ...block.sizes, [key]: box.size } : block.sizes,
    };
  }

  if (block.type === 'media') {
    const key = el as MediaElementId;
    return {
      ...block,
      offsets: box.offset ? { ...block.offsets, [key]: box.offset } : block.offsets,
      sizes: box.size ? { ...block.sizes, [key]: box.size } : block.sizes,
    };
  }

  if (block.type === 'image') {
    const key = el as ImageElementId;
    return {
      ...block,
      offsets: box.offset ? { ...block.offsets, [key]: box.offset } : block.offsets,
      sizes: box.size ? { ...block.sizes, [key]: box.size } : block.sizes,
    };
  }

  if (block.type === 'video') {
    const key = el as VideoElementId;
    return {
      ...block,
      offsets: box.offset ? { ...block.offsets, [key]: box.offset } : block.offsets,
      sizes: box.size ? { ...block.sizes, [key]: box.size } : block.sizes,
    };
  }

  if (block.type === 'divider' || block.type === 'popup' || block.type === 'html') {
    return block;
  }

  const element = el as ElementId;
  const current = getDeviceBoxes(block, device);
  const nextOffsets = box.offset ? { ...current.offsets, [element]: box.offset } : current.offsets;
  const nextSizes = box.size ? { ...current.sizes, [element]: box.size } : current.sizes;
  const nextDeviceMap: DeviceBoxMap = {
    offsets: nextOffsets,
    sizes: nextSizes,
  };

  const baseResponsive: ResponsiveBoxes = {
    desktop: getDeviceBoxes(block, 'desktop'),
    tablet: getDeviceBoxes(block, 'tablet'),
    mobile: getDeviceBoxes(block, 'mobile'),
    [device]: nextDeviceMap,
  };

  return {
    ...block,
    responsive: baseResponsive,
  };
}

export function resetDeviceBoxes(block: LandingBlock, device: DeviceMode): LandingBlock {
  if (block.type === 'divider' || block.type === 'popup' || block.type === 'html') {
    return block;
  }
  if (
    block.type === 'leadForm' ||
    block.type === 'pricing' ||
    block.type === 'cta' ||
    block.type === 'carousel' ||
    block.type === 'grid' ||
    block.type === 'platform' ||
    block.type === 'stats' ||
    block.type === 'merits' ||
    block.type === 'steps' ||
    block.type === 'teachers' ||
    block.type === 'heading' ||
    block.type === 'features' ||
    block.type === 'courses' ||
    block.type === 'reviews' ||
    block.type === 'locations' ||
    block.type === 'contacts' ||
    block.type === 'faq' ||
    block.type === 'menu' ||
    block.type === 'textCols' ||
    block.type === 'gallery' ||
    block.type === 'timer' ||
    block.type === 'pricingTable' ||
    block.type === 'logos' ||
    block.type === 'map' ||
    block.type === 'textPhoto' ||
    block.type === 'zigzag' ||
    block.type === 'cardsGrid' ||
    block.type === 'tabs' ||
    block.type === 'checklist' ||
    block.type === 'audience' ||
    block.type === 'author' ||
    block.type === 'schedule' ||
    block.type === 'beforeAfter' ||
    block.type === 'bonuses' ||
    block.type === 'certificate' ||
    block.type === 'subscribe' ||
    block.type === 'marquee' ||
    block.type === 'files' ||
    block.type === 'table' ||
    block.type === 'quiz' ||
    block.type === 'calculator' ||
    block.type === 'groups' ||
    block.type === 'videoReviews' ||
    block.type === 'ratings' ||
    block.type === 'guarantee' ||
    block.type === 'promo' ||
    block.type === 'salaries' ||
    block.type === 'roadmap' ||
    block.type === 'articles' ||
    block.type === 'promoBar' ||
    block.type === 'anchorMenu' ||
    block.type === 'floatingButton' ||
    block.type === 'footer' ||
    block.type === 'fullImage' ||
    block.type === 'media' ||
    block.type === 'image' ||
    block.type === 'video'
  ) {
    return { ...block, offsets: {}, sizes: {} };
  }

  const empty = createEmptyDeviceBoxMap();
  const baseResponsive: ResponsiveBoxes = {
    desktop: getDeviceBoxes(block, 'desktop'),
    tablet: getDeviceBoxes(block, 'tablet'),
    mobile: getDeviceBoxes(block, 'mobile'),
    [device]: empty,
  };

  return {
    ...block,
    responsive: baseResponsive,
  };
}
