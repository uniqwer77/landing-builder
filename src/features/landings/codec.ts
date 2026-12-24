import { clampCarouselSpeed, createCarousel, createDefaultCourseStats, createDefaultCourseTariffs } from '../../../core/carouselDefaults';
import { createContacts } from '../../../core/contactsDefaults';
import { createCourseGrid } from '../../../core/courseGridDefaults';
import { createCourses } from '../../../core/coursesDefaults';
import { createCover } from '../../../core/coverDefaults';
import { createCta } from '../../../core/ctaDefaults';
import { clampDividerHeight, createDivider } from '../../../core/dividerDefaults';
import { clampPopupDelay, createPopup } from '../../../core/popupDefaults';
import { createFaq } from '../../../core/faqDefaults';
import { createFeatures } from '../../../core/featuresDefaults';
import { createGallery, GALLERY_MAX_GAP, GALLERY_MIN_GAP } from '../../../core/galleryDefaults';
import { createHeading } from '../../../core/headingDefaults';
import {
  sanitizeCarouselOffsetMap,
  sanitizeCarouselSizeMap,
  sanitizeContactsOffsetMap,
  sanitizeContactsSizeMap,
  sanitizeCourseGridOffsetMap,
  sanitizeCourseGridSizeMap,
  sanitizeCoursesOffsetMap,
  sanitizeCoursesSizeMap,
  sanitizeCtaOffsetMap,
  sanitizeCtaSizeMap,
  sanitizeFaqOffsetMap,
  sanitizeFaqSizeMap,
  sanitizeFeaturesOffsetMap,
  sanitizeFeaturesSizeMap,
  sanitizeGalleryOffsetMap,
  sanitizeGallerySizeMap,
  sanitizeHeadingOffsetMap,
  sanitizeHeadingSizeMap,
  sanitizeLocationsOffsetMap,
  sanitizeLocationsSizeMap,
  sanitizeMenuOffsetMap,
  sanitizeMenuSizeMap,
  sanitizeMeritsOffsetMap,
  sanitizeMeritsSizeMap,
  sanitizePlatformOffsetMap,
  sanitizePlatformSizeMap,
  sanitizeResponsiveBoxes,
  sanitizeReviewsOffsetMap,
  sanitizeReviewsSizeMap,
  sanitizeStatsOffsetMap,
  sanitizeStatsSizeMap,
  sanitizeStepsOffsetMap,
  sanitizeStepsSizeMap,
  sanitizeTeachersOffsetMap,
  sanitizeTeachersSizeMap,
  sanitizeTextColsOffsetMap,
  sanitizeTextColsSizeMap,
  sanitizeTimerOffsetMap,
  sanitizeTimerSizeMap,
  sanitizePricingTableOffsetMap,
  sanitizePricingTableSizeMap,
  sanitizeLogosOffsetMap,
  sanitizeLogosSizeMap,
  sanitizeMapOffsetMap,
  sanitizeMapSizeMap,
  sanitizeTextPhotoOffsetMap,
  sanitizeTextPhotoSizeMap,
  sanitizeZigzagOffsetMap,
  sanitizeZigzagSizeMap,
  sanitizeCardsGridOffsetMap,
  sanitizeCardsGridSizeMap,
  sanitizeTabsOffsetMap,
  sanitizeTabsSizeMap,
  sanitizeChecklistOffsetMap,
  sanitizeChecklistSizeMap,
  sanitizeAudienceOffsetMap,
  sanitizeAudienceSizeMap,
  sanitizeAuthorOffsetMap,
  sanitizeAuthorSizeMap,
  sanitizeScheduleOffsetMap,
  sanitizeScheduleSizeMap,
  sanitizeBeforeAfterOffsetMap,
  sanitizeBeforeAfterSizeMap,
  sanitizeBonusesOffsetMap,
  sanitizeBonusesSizeMap,
  sanitizeCertificateOffsetMap,
  sanitizeCertificateSizeMap,
  sanitizeSubscribeOffsetMap,
  sanitizeSubscribeSizeMap,
  sanitizeMarqueeOffsetMap,
  sanitizeMarqueeSizeMap,
  sanitizeFilesOffsetMap,
  sanitizeFilesSizeMap,
  sanitizeTableOffsetMap,
  sanitizeTableSizeMap,
  sanitizeQuizOffsetMap,
  sanitizeQuizSizeMap,
  sanitizeCalculatorOffsetMap,
  sanitizeCalculatorSizeMap,
  sanitizeGroupsOffsetMap,
  sanitizeGroupsSizeMap,
  sanitizeVideoReviewsOffsetMap,
  sanitizeVideoReviewsSizeMap,
  sanitizeRatingsOffsetMap,
  sanitizeRatingsSizeMap,
  sanitizeGuaranteeOffsetMap,
  sanitizeGuaranteeSizeMap,
  sanitizePromoOffsetMap,
  sanitizePromoSizeMap,
  sanitizeSalariesOffsetMap,
  sanitizeSalariesSizeMap,
  sanitizeRoadmapOffsetMap,
  sanitizeRoadmapSizeMap,
  sanitizeArticlesOffsetMap,
  sanitizeArticlesSizeMap,
  sanitizePromoBarOffsetMap,
  sanitizePromoBarSizeMap,
  sanitizeAnchorMenuOffsetMap,
  sanitizeAnchorMenuSizeMap,
  sanitizeFloatingButtonOffsetMap,
  sanitizeFloatingButtonSizeMap,
  sanitizeFooterOffsetMap,
  sanitizeFooterSizeMap,
  sanitizeFullImageOffsetMap,
  sanitizeFullImageSizeMap,
  sanitizeMediaOffsetMap,
  sanitizeMediaSizeMap,
  sanitizeImageOffsetMap,
  sanitizeImageSizeMap,
  sanitizeVideoOffsetMap,
  sanitizeVideoSizeMap,
} from '../../../core/responsive';
import { createLeadForm } from '../../../core/leadFormDefaults';
import { createLocations } from '../../../core/locationsDefaults';
import { createLogos } from '../../../core/logosDefaults';
import { createMap } from '../../../core/mapDefaults';
import { createMenu } from '../../../core/menuDefaults';
import { createMerits } from '../../../core/meritsDefaults';
import { createPlatform } from '../../../core/platformDefaults';
import { createPricing } from '../../../core/pricingDefaults';
import { createPricingTable } from '../../../core/pricingTableDefaults';
import { createReviews } from '../../../core/reviewsDefaults';
import { createStats } from '../../../core/statsDefaults';
import { createSteps } from '../../../core/stepsDefaults';
import { createTeachers } from '../../../core/teachersDefaults';
import { createTextCols } from '../../../core/textColsDefaults';
import { createTextPhoto } from '../../../core/textPhotoDefaults';
import { createZigzag } from '../../../core/zigzagDefaults';
import { createCardsGrid } from '../../../core/cardsGridDefaults';
import { createTabs } from '../../../core/tabsDefaults';
import { createChecklist } from '../../../core/checklistDefaults';
import { createAudience } from '../../../core/audienceDefaults';
import { createAuthor } from '../../../core/authorDefaults';
import { createSchedule } from '../../../core/scheduleDefaults';
import { createBeforeAfter } from '../../../core/beforeAfterDefaults';
import { createBonuses } from '../../../core/bonusesDefaults';
import { createCertificate } from '../../../core/certificateDefaults';
import { createSubscribe } from '../../../core/subscribeDefaults';
import { clampMarqueeSpeed, createMarquee } from '../../../core/marqueeDefaults';
import { createFiles } from '../../../core/filesDefaults';
import { createTable } from '../../../core/tableDefaults';
import { createHtml } from '../../../core/htmlDefaults';
import { createQuiz } from '../../../core/quizDefaults';
import { createCalculator } from '../../../core/calculatorDefaults';
import { createGroups } from '../../../core/groupsDefaults';
import { createVideoReviews } from '../../../core/videoReviewsDefaults';
import { createRatings } from '../../../core/ratingsDefaults';
import { createGuarantee } from '../../../core/guaranteeDefaults';
import { createPromo } from '../../../core/promoDefaults';
import { createSalaries } from '../../../core/salariesDefaults';
import { createRoadmap } from '../../../core/roadmapDefaults';
import { createArticles } from '../../../core/articlesDefaults';
import { createPromoBar } from '../../../core/promoBarDefaults';
import { createAnchorMenu } from '../../../core/anchorMenuDefaults';
import { createFloatingButton } from '../../../core/floatingButtonDefaults';
import { createFooter } from '../../../core/footerDefaults';
import { createFullImage } from '../../../core/fullImageDefaults';
import { createMedia, createNewMediaPhoto } from '../../../core/mediaDefaults';
import { createImage } from '../../../core/imageDefaults';
import { createVideo } from '../../../core/videoDefaults';
import { createTimer } from '../../../core/timerDefaults';
import { isValidHexColor, normalizeHexColor, sanitizeSiteStyle } from '../../../core/siteStyle';
import type {
  CarouselBlock,
  CarouselCourse,
  CarouselCourseStat,
  CarouselCourseTariff,
  CarouselTextId,
  CarouselTheme,
  ContactChannelType,
  ContactsBlock,
  ContactsColumns,
  ContactsContentWidth,
  ContactsItem,
  ContactsLayout,
  ContactsNavLink,
  ContactsTextId,
  CourseGridBlock,
  CourseGridCard,
  CourseGridColumns,
  CourseGridContentWidth,
  CourseGridTextId,
  CourseGridTheme,
  CoursesBlock,
  CoursesContentWidth,
  CoursesItem,
  CoursesLayout,
  CoursesTextId,
  CoursesTheme,
  DividerBlock,
  DividerLineStyle,
  DividerWidth,
  PopupBlock,
  PopupTextId,
  PopupTrigger,
  PopupVariant,
  CoverBlock,
  CtaBlock,
  CtaContentWidth,
  CtaLayout,
  CtaTextId,
  CtaTheme,
  FaqBlock,
  FaqContentWidth,
  FaqItem,
  FaqLayout,
  FaqTextId,
  FeaturesBlock,
  FeaturesContentWidth,
  FeaturesItem,
  FeaturesLayout,
  FeaturesTextId,
  FeaturesTheme,
  GalleryAspect,
  GalleryBlock,
  GalleryColumns,
  GalleryContentWidth,
  GalleryItem,
  GalleryLayout,
  GalleryTextId,
  HeadingAlign,
  HeadingBlock,
  HeadingContentWidth,
  HeadingLayout,
  HeadingTextId,
  LandingBlock,
  Layout,
  LeadFormBlock,
  LeadFormConsent,
  LeadFormField,
  LeadFormFieldType,
  LeadFormLayout,
  LeadFormTextId,
  LeadFormTheme,
  LocationsBlock,
  LocationsContentWidth,
  LocationsItem,
  LocationsLayout,
  LocationsTextId,
  LogosBlock,
  LogosItem,
  LogosLayout,
  LogosTextId,
  MapBlock,
  MapHeight,
  MapTextId,
  MapView,
  MenuAlign,
  MenuBlock,
  MenuNavItem,
  MenuTextId,
  MenuTheme,
  TextColsAlign,
  TextColsBlock,
  TextColsContentWidth,
  TextColsItem,
  TextColsMode,
  TextColsQuoteSize,
  TextColsTextId,
  TextPhotoBlock,
  TextPhotoContentWidth,
  TextPhotoFact,
  TextPhotoLayout,
  TextPhotoTextId,
  ZigzagBlock,
  ZigzagContentWidth,
  ZigzagItem,
  ZigzagLayout,
  ZigzagTextId,
  CardsGridBlock,
  CardsGridColumns,
  CardsGridContentWidth,
  CardsGridItem,
  CardsGridLayout,
  CardsGridTextId,
  TabsBlock,
  TabsContentWidth,
  TabsItem,
  TabsLayout,
  TabsTextId,
  ChecklistBlock,
  ChecklistColumns,
  ChecklistContentWidth,
  ChecklistItem,
  ChecklistLayout,
  ChecklistTextId,
  MeritsBlock,
  MeritsCardStyle,
  MeritsContentWidth,
  MeritsIconId,
  MeritsIconStyle,
  MeritsItem,
  MeritsLogo,
  MeritsTextId,
  MeritsTitlePosition,
  PlatformBlock,
  PlatformBullet,
  PlatformContentWidth,
  PlatformLayout,
  PlatformScreen,
  PlatformTextId,
  PlatformTheme,
  PricingBlock,
  PricingContentWidth,
  PricingPackage,
  PricingStat,
  PricingTableBlock,
  PricingTableContentWidth,
  PricingTablePlan,
  PricingTableRow,
  PricingTableTextId,
  PricingTableVariant,
  PricingTextId,
  PricingTheme,
  ReviewsBlock,
  ReviewsContentWidth,
  ReviewsItem,
  ReviewsLayout,
  ReviewsTextId,
  ReviewsTheme,
  SiteStyle,
  Spacing,
  StatsBlock,
  StatsContentWidth,
  StatsMetric,
  StatsTextId,
  StatsTheme,
  StepsBlock,
  StepsColumns,
  StepsContentWidth,
  StepsItem,
  StepsLayout,
  StepsTextId,
  TeachersBlock,
  TeachersContentWidth,
  TeachersItem,
  TeachersLayout,
  TeachersTextId,
  TextId,
  Theme,
  TimerBlock,
  TimerTextId,
  TimerTheme,
  AudienceBlock,
  AudienceContentWidth,
  AudienceItem,
  AudienceLayout,
  AudienceTextId,
  AuthorAchievement,
  AuthorBlock,
  AuthorContentWidth,
  AuthorLayout,
  AuthorTextId,
  ScheduleBlock,
  ScheduleContentWidth,
  ScheduleItem,
  ScheduleLayout,
  ScheduleTextId,
  BeforeAfterBlock,
  BeforeAfterContentWidth,
  BeforeAfterItem,
  BeforeAfterLayout,
  BeforeAfterTextId,
  BonusesBlock,
  BonusesContentWidth,
  BonusesLayout,
  BonusesTextId,
  CertificateBlock,
  CertificateContentWidth,
  CertificateLayout,
  CertificatePoint,
  CertificateTextId,
  SubscribeBlock,
  SubscribeContentWidth,
  SubscribeLayout,
  SubscribeTextId,
  MarqueeBlock,
  MarqueeContentWidth,
  MarqueeItem,
  MarqueeVariant,
  FilesBlock,
  FilesContentWidth,
  FilesItem,
  FilesLayout,
  TableBlock,
  TableContentWidth,
  TableLayout,
  TableRow,
  HtmlBlock,
  HtmlContentWidth,
  QuizBlock,
  QuizBullet,
  QuizContentWidth,
  QuizLayout,
  QuizQuestion,
  QuizTextId,
  CalculatorBlock,
  CalculatorContentWidth,
  CalculatorDiscount,
  CalculatorLayout,
  CalculatorTextId,
  GroupItem,
  GroupsBlock,
  GroupsContentWidth,
  GroupsLayout,
  GroupsTextId,
  VideoReviewItem,
  VideoReviewsBlock,
  VideoReviewsContentWidth,
  VideoReviewsLayout,
  VideoReviewsTextId,
  RatingItem,
  RatingsBlock,
  RatingsContentWidth,
  RatingsLayout,
  RatingsTextId,
  GuaranteeItem,
  GuaranteeBlock,
  GuaranteeContentWidth,
  GuaranteeLayout,
  GuaranteeTextId,
  PromoBlock,
  PromoContentWidth,
  PromoLayout,
  PromoTextId,
  PromoTheme,
  SalariesBlock,
  SalariesContentWidth,
  SalariesItem,
  SalariesLayout,
  SalariesTextId,
  RoadmapBlock,
  RoadmapContentWidth,
  RoadmapItem,
  RoadmapLayout,
  RoadmapTextId,
  ArticlesBlock,
  ArticlesContentWidth,
  ArticlesItem,
  ArticlesLayout,
  ArticlesTextId,
  PromoBarBlock,
  PromoBarContentWidth,
  PromoBarTextId,
  PromoBarVariant,
  AnchorMenuBlock,
  AnchorMenuContentWidth,
  AnchorMenuItem,
  AnchorMenuVariant,
  FloatingButtonBlock,
  FloatingButtonChannel,
  FloatingButtonContentWidth,
  FloatingButtonPosition,
  FooterBlock,
  FooterColumn,
  FooterContentWidth,
  FooterLink,
  FooterTheme,
  FooterVariant,
  FullImageAlign,
  FullImageBlock,
  FullImageHeight,
  FullImageTextId,
  MediaBlock,
  MediaContentWidth,
  MediaLayout,
  MediaPhotoItem,
  MediaTextId,
  ImageAspectRatio,
  ImageBlock,
  ImageContentWidth,
  VideoAspectRatio,
  VideoBlock,
  VideoContentWidth,
  VideoPlayerWidth,
  VideoTextId,
  BonusItem,
} from '../../../core/types';
import { createDefaultSiteStyle } from './mockLandings';
import type { LandingContent } from '../../api/types';
import type { LandingKind, LandingRecord } from './types';

const CODE_PREFIX = 'LB1:';
const VALID_KINDS: LandingKind[] = ['course', 'event', 'school', 'catalog'];
const VALID_LAYOUTS: Layout[] = ['split', 'center'];
const VALID_THEMES: Theme[] = ['auto', 'dark', 'light'];
const VALID_SPACINGS: Spacing[] = ['compact', 'normal', 'spacious'];
const VALID_LF_LAYOUTS: LeadFormLayout[] = ['split', 'card'];
const VALID_LF_THEMES: LeadFormTheme[] = ['auto', 'dark', 'light', 'accent'];
const VALID_LF_FIELD_TYPES: LeadFormFieldType[] = ['name', 'phone', 'email', 'text', 'textarea'];
const VALID_PRICING_THEMES: PricingTheme[] = ['auto', 'light', 'dark'];
const VALID_PRICING_WIDTHS: PricingContentWidth[] = ['narrow', 'normal', 'wide', 'full'];
const VALID_CTA_LAYOUTS: CtaLayout[] = ['band', 'card', 'row'];
const VALID_CTA_THEMES: CtaTheme[] = ['auto', 'accent', 'dark', 'light'];
const VALID_CTA_WIDTHS: CtaContentWidth[] = ['narrow', 'normal', 'wide', 'full'];
const VALID_TEACHERS_LAYOUTS: TeachersLayout[] = ['cards', 'round', 'list'];
const VALID_TEACHERS_WIDTHS: TeachersContentWidth[] = ['narrow', 'normal', 'wide', 'full'];
const TEACHERS_TEXT_KEYS: TeachersTextId[] = ['eyebrow', 'title', 'subtitle'];
const VALID_HEADING_LAYOUTS: HeadingLayout[] = ['center', 'left', 'split', 'big'];
const VALID_HEADING_ALIGNS: HeadingAlign[] = ['left', 'center'];
const VALID_HEADING_WIDTHS: HeadingContentWidth[] = ['narrow', 'normal', 'wide', 'full'];
const HEADING_TEXT_KEYS: HeadingTextId[] = ['eyebrow', 'title', 'subtitle'];
const VALID_FEATURES_LAYOUTS: FeaturesLayout[] = [
  'cards4',
  'cards3',
  'plain',
  'numbered',
  'rows',
  'dark',
];
const VALID_FEATURES_THEMES: FeaturesTheme[] = ['auto', 'light', 'dark'];
const VALID_FEATURES_WIDTHS: FeaturesContentWidth[] = ['narrow', 'normal', 'wide', 'full'];
const FEATURES_TEXT_KEYS: FeaturesTextId[] = ['eyebrow', 'title', 'subtitle'];
const VALID_COURSES_LAYOUTS: CoursesLayout[] = ['list', 'cards', 'dark'];
const VALID_COURSES_THEMES: CoursesTheme[] = ['auto', 'light', 'dark'];
const VALID_COURSES_WIDTHS: CoursesContentWidth[] = ['narrow', 'normal', 'wide', 'full'];
const COURSES_TEXT_KEYS: CoursesTextId[] = ['eyebrow', 'title', 'subtitle'];
const VALID_REVIEWS_LAYOUTS: ReviewsLayout[] = ['grid3', 'grid2', 'plain', 'dark'];
const VALID_REVIEWS_THEMES: ReviewsTheme[] = ['auto', 'light', 'dark'];
const VALID_REVIEWS_WIDTHS: ReviewsContentWidth[] = ['narrow', 'normal', 'wide', 'full'];
const REVIEWS_TEXT_KEYS: ReviewsTextId[] = ['eyebrow', 'title', 'subtitle'];
const VALID_LOCATIONS_LAYOUTS: LocationsLayout[] = ['right', 'left', 'top', 'cards', 'overlay'];
const VALID_LOCATIONS_WIDTHS: LocationsContentWidth[] = ['narrow', 'normal', 'wide', 'full'];
const LOCATIONS_TEXT_KEYS: LocationsTextId[] = ['eyebrow', 'title', 'subtitle'];
const VALID_CONTACTS_LAYOUTS: ContactsLayout[] = ['cards', 'bar', 'inline', 'buttons'];
const VALID_CONTACTS_COLUMNS: ContactsColumns[] = [2, 3, 4];
const VALID_CONTACTS_WIDTHS: ContactsContentWidth[] = ['narrow', 'normal', 'wide', 'full'];
const VALID_CONTACT_CHANNELS: ContactChannelType[] = [
  'phone',
  'telegram',
  'max',
  'whatsapp',
  'vk',
  'email',
  'website',
];
const CONTACTS_TEXT_KEYS: ContactsTextId[] = [
  'eyebrow',
  'title',
  'subtitle',
  'brandName',
  'brandTagline',
];

const TEXT_KEYS: TextId[] = [
  'eyebrow',
  'title',
  'subtitle',
  'primaryButton',
  'secondaryButton',
  'badges',
];

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function sanitizeImage(raw: unknown, fallback: CoverBlock['image']): CoverBlock['image'] {
  if (!isPlainObject(raw)) return { ...fallback };
  const next: CoverBlock['image'] = { ...fallback };
  if (typeof raw.src === 'string') {
    next.src = raw.src;
  }
  if (
    typeof raw.width === 'string' ||
    (typeof raw.width === 'number' && Number.isFinite(raw.width))
  ) {
    next.width = raw.width;
  }
  if (
    typeof raw.height === 'string' ||
    (typeof raw.height === 'number' && Number.isFinite(raw.height))
  ) {
    next.height = raw.height;
  }
  return next;
}

const LF_TEXT_KEYS: LeadFormTextId[] = [
  'eyebrow',
  'title',
  'subtitle',
  'formTitle',
  'formSubtitle',
  'submitButton',
  'privacyNote',
];

const PRICING_TEXT_KEYS: PricingTextId[] = [
  'eyebrow',
  'title',
  'subtitle',
  'buttonText',
  'buttonNote',
];

const PRICING_TABLE_TEXT_KEYS: PricingTableTextId[] = ['title', 'subtitle'];
const VALID_PRICING_TABLE_VARIANTS: PricingTableVariant[] = ['classic', 'striped', 'cards'];
const VALID_PRICING_TABLE_WIDTHS: PricingTableContentWidth[] = ['narrow', 'normal', 'wide', 'full'];

const LOGOS_TEXT_KEYS: LogosTextId[] = ['label'];
const VALID_LOGOS_LAYOUTS: LogosLayout[] = ['grid', 'marquee'];

const CTA_TEXT_KEYS: CtaTextId[] = ['title', 'subtitle', 'buttonText'];
const VALID_CAROUSEL_THEMES: CarouselTheme[] = ['auto', 'light', 'dark'];
const CAROUSEL_TEXT_KEYS: CarouselTextId[] = ['eyebrow', 'title', 'subtitle'];
const VALID_GRID_THEMES: CourseGridTheme[] = ['auto', 'light', 'dark'];
const VALID_GRID_COLUMNS: CourseGridColumns[] = [4, 3, 2];
const VALID_GRID_WIDTHS: CourseGridContentWidth[] = ['narrow', 'normal', 'wide', 'full'];
const GRID_TEXT_KEYS: CourseGridTextId[] = ['eyebrow', 'title', 'subtitle'];
const VALID_PLATFORM_LAYOUTS: PlatformLayout[] = [
  'split',
  'big',
  'carousel',
  'gallery',
  'split-reverse',
];
const VALID_PLATFORM_THEMES: PlatformTheme[] = ['auto', 'light', 'dark'];
const VALID_PLATFORM_WIDTHS: PlatformContentWidth[] = ['narrow', 'normal', 'wide', 'full'];
const PLATFORM_TEXT_KEYS: PlatformTextId[] = ['eyebrow', 'title', 'description', 'buttonText'];
const VALID_STATS_THEMES: StatsTheme[] = ['auto', 'accent', 'dark', 'light'];
const VALID_STATS_WIDTHS: StatsContentWidth[] = ['narrow', 'normal', 'wide', 'full'];
const STATS_TEXT_KEYS: StatsTextId[] = ['title', 'subtitle'];
const VALID_MERITS_CARD_STYLES: MeritsCardStyle[] = ['cards', 'list', 'tiles'];
const VALID_MERITS_ICON_STYLES: MeritsIconStyle[] = ['tint', 'solid', 'plain'];
const VALID_MERITS_TITLE_POSITIONS: MeritsTitlePosition[] = ['left', 'top'];
const VALID_MERITS_WIDTHS: MeritsContentWidth[] = ['narrow', 'normal', 'wide', 'full'];
const VALID_MERITS_ICONS: MeritsIconId[] = [
  'award',
  'shield',
  'trophy',
  'star',
  'zap',
  'check',
  'rocket',
  'cap',
];
const MERITS_TEXT_KEYS: MeritsTextId[] = ['title', 'subtitle', 'logosLabel'];
const VALID_STEPS_LAYOUTS: StepsLayout[] = ['timeline', 'cards', 'carousel', 'auto'];
const VALID_STEPS_COLUMNS: StepsColumns[] = [2, 3, 4];
const VALID_STEPS_WIDTHS: StepsContentWidth[] = ['narrow', 'normal', 'wide', 'full'];
const STEPS_TEXT_KEYS: StepsTextId[] = ['eyebrow', 'title', 'subtitle'];
const VALID_FAQ_LAYOUTS: FaqLayout[] = ['list', 'cols', 'split'];
const VALID_FAQ_WIDTHS: FaqContentWidth[] = ['narrow', 'normal', 'wide', 'full'];
const FAQ_TEXT_KEYS: FaqTextId[] = ['eyebrow', 'title', 'subtitle'];
const VALID_MENU_THEMES: MenuTheme[] = ['auto', 'light', 'dark', 'accent'];
const VALID_MENU_ALIGNS: MenuAlign[] = ['left', 'center'];
const MENU_TEXT_KEYS: MenuTextId[] = ['logoText', 'phone', 'buttonText'];
const VALID_TEXT_COLS_MODES: TextColsMode[] = ['cols', 'quote'];
const VALID_TEXT_COLS_ALIGNS: TextColsAlign[] = ['left', 'center'];
const VALID_TEXT_COLS_QUOTE_SIZES: TextColsQuoteSize[] = ['md', 'lg'];
const VALID_TEXT_COLS_WIDTHS: TextColsContentWidth[] = ['narrow', 'normal', 'wide', 'full'];
const TEXT_COLS_TEXT_KEYS: TextColsTextId[] = [
  'title',
  'subtitle',
  'quote',
  'authorName',
  'authorRole',
];
const VALID_GALLERY_LAYOUTS: GalleryLayout[] = ['grid', 'slider', 'masonry'];
const VALID_GALLERY_COLUMNS: GalleryColumns[] = [2, 3, 4, 5];
const VALID_GALLERY_ASPECTS: GalleryAspect[] = ['1:1', '4:3', '3:2', '16:9'];
const VALID_GALLERY_WIDTHS: GalleryContentWidth[] = ['narrow', 'normal', 'wide', 'full'];
const GALLERY_TEXT_KEYS: GalleryTextId[] = ['title', 'subtitle'];
const VALID_TIMER_THEMES: TimerTheme[] = ['auto', 'dark', 'light', 'accent'];
const TIMER_TEXT_KEYS: TimerTextId[] = ['title', 'subtitle', 'buttonText', 'expiredText'];
const VALID_MAP_VIEWS: MapView[] = ['card', 'full', 'only'];
const VALID_MAP_HEIGHTS: MapHeight[] = ['sm', 'md', 'lg'];
const MAP_TEXT_KEYS: MapTextId[] = ['title', 'subtitle', 'address', 'hint', 'buttonText'];

export interface ExportedLandingJson {
  app: 'lp-editor';
  version: 1;
  name: string;
  type: LandingKind;
  blocks: LandingBlock[];
  siteStyle?: SiteStyle;
}

function utf8ToBase64Url(str: string): string {
  const bytes = new TextEncoder().encode(str);
  let binary = '';
  for (const b of bytes) {
    binary += String.fromCharCode(b);
  }
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function base64UrlToUtf8(b64url: string): string {
  const b64 = b64url.replace(/-/g, '+').replace(/_/g, '/');
  const padded = b64 + '='.repeat((4 - (b64.length % 4)) % 4);
  const binary = atob(padded);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) {
    bytes[i] = binary.charCodeAt(i);
  }
  return new TextDecoder().decode(bytes);
}

export function toLandingExportPayload(
  landing: Pick<LandingRecord, 'kind' | 'title' | 'blocks' | 'siteStyle'>,
): ExportedLandingJson {
  return {
    app: 'lp-editor',
    version: 1,
    name: landing.title,
    type: landing.kind,
    blocks: landing.blocks,
    ...(landing.siteStyle ? { siteStyle: landing.siteStyle } : {}),
  };
}

export function formatLandingExportJson(
  landing: Pick<LandingRecord, 'kind' | 'title' | 'blocks' | 'siteStyle'>,
): string {
  return JSON.stringify(toLandingExportPayload(landing), null, 2);
}

const SERVER_LANDING_TYPES: Record<LandingKind, string> = {
  course: 'course',
  event: 'event',
  school: 'school',
  catalog: 'group',
};

const SERVER_BLOCK_TYPES: Record<LandingBlock['type'], string> = {
  cover: 'hero',
  leadForm: 'promo',
  pricing: 'promo',
  cta: 'promo',
  carousel: 'promo',
  grid: 'promo',
  platform: 'promo',
  stats: 'promo',
  merits: 'promo',
  steps: 'promo',
  teachers: 'promo',
  heading: 'promo',
  features: 'promo',
  courses: 'promo',
  reviews: 'promo',
  locations: 'promo',
  contacts: 'promo',
  faq: 'promo',
  menu: 'promo',
  textCols: 'promo',
  gallery: 'promo',
  timer: 'promo',
  pricingTable: 'promo',
  logos: 'promo',
  map: 'promo',
  divider: 'promo',
  popup: 'promo',
  textPhoto: 'promo',
  zigzag: 'promo',
  cardsGrid: 'promo',
  tabs: 'promo',
  checklist: 'promo',
  audience: 'promo',
  author: 'promo',
  schedule: 'promo',
  beforeAfter: 'promo',
  bonuses: 'promo',
  certificate: 'promo',
  subscribe: 'promo',
  marquee: 'promo',
  files: 'resources',
  table: 'table',
  html: 'html',
  quiz: 'quiz',
  calculator: 'calculator',
  groups: 'groups',
  videoReviews: 'videoReviews',
  ratings: 'ratings',
  guarantee: 'guarantee',
  salaries: 'salaries',
  roadmap: 'roadmap',
  articles: 'articles',
  promoBar: 'promoBar',
  anchorMenu: 'anchorMenu',
  floatingButton: 'floatingButton',
  footer: 'footer',
  fullImage: 'fullImage',
  media: 'media',
  image: 'image',
  video: 'video',
};

/** Преобразует локальный лендинг в LandingDocument для Landing.Api (schemaVersion 1). */
export function toLandingDocument(
  landing: Pick<LandingRecord, 'kind' | 'title' | 'blocks' | 'siteStyle'>,
): LandingContent {
  return {
    name: landing.title,
    type: SERVER_LANDING_TYPES[landing.kind],
    theme: landing.siteStyle ? { ...landing.siteStyle } : {},
    schemaVersion: 1,
    blocks: landing.blocks.map((block) => {
      const props: Record<string, unknown> = { ...block, editorType: block.type };
      delete props.id;
      delete props.type;
      delete props.hidden;
      return {
        id: block.id,
        type: SERVER_BLOCK_TYPES[block.type],
        props,
        hidden: block.hidden,
      };
    }),
  };
}

export function encodeLandingCode(
  landing: Pick<LandingRecord, 'kind' | 'title' | 'blocks' | 'siteStyle'>,
): string {
  return `${CODE_PREFIX}${utf8ToBase64Url(JSON.stringify(toLandingExportPayload(landing)))}`;
}

export function buildLandingShareUrl(
  landing: Pick<LandingRecord, 'kind' | 'title' | 'blocks' | 'siteStyle'>,
): string {
  const code = encodeLandingCode(landing);
  if (typeof window === 'undefined') return code;
  const base = `${window.location.origin}${window.location.pathname}`;
  return `${base}#import=${code}`;
}

function sanitizeLeadFormFields(raw: unknown, fallback: LeadFormField[]): LeadFormField[] {
  if (!Array.isArray(raw) || raw.length === 0) return fallback;
  const sanitized: LeadFormField[] = [];

  for (const item of raw) {
    if (!item || typeof item !== 'object') continue;
    const obj = item as Record<string, unknown>;
    const type: LeadFormFieldType = VALID_LF_FIELD_TYPES.includes(obj.type as LeadFormFieldType)
      ? (obj.type as LeadFormFieldType)
      : 'text';
    sanitized.push({
      id:
        typeof obj.id === 'string' && obj.id.trim()
          ? obj.id.trim()
          : `field-${crypto.randomUUID().slice(0, 8)}`,
      type,
      label: typeof obj.label === 'string' ? obj.label : 'Поле',
      placeholder: typeof obj.placeholder === 'string' ? obj.placeholder : '',
      required: typeof obj.required === 'boolean' ? obj.required : false,
      enabled: typeof obj.enabled === 'boolean' ? obj.enabled : true,
    });
  }

  return sanitized.length > 0 ? sanitized : fallback;
}

function sanitizeLeadFormConsents(raw: unknown, fallback: LeadFormConsent[]): LeadFormConsent[] {
  if (!Array.isArray(raw)) return fallback;
  const sanitized: LeadFormConsent[] = [];

  for (const item of raw) {
    if (!item || typeof item !== 'object') continue;
    const obj = item as Record<string, unknown>;
    sanitized.push({
      id:
        typeof obj.id === 'string' && obj.id.trim()
          ? obj.id.trim()
          : `consent-${crypto.randomUUID().slice(0, 8)}`,
      text: typeof obj.text === 'string' ? obj.text : '',
      linkText: typeof obj.linkText === 'string' ? obj.linkText : '',
      linkHref: typeof obj.linkHref === 'string' ? obj.linkHref : '#',
      required: typeof obj.required === 'boolean' ? obj.required : false,
      enabled: typeof obj.enabled === 'boolean' ? obj.enabled : true,
      defaultChecked: typeof obj.defaultChecked === 'boolean' ? obj.defaultChecked : false,
    });
  }

  return sanitized;
}

function sanitizeLeadFormBlock(candidate: Record<string, unknown>): LeadFormBlock {
  const fallback = createLeadForm();
  const rawContent =
    candidate.content && typeof candidate.content === 'object'
      ? (candidate.content as Record<string, unknown>)
      : {};

  const content = { ...fallback.content };
  for (const key of LF_TEXT_KEYS) {
    if (typeof rawContent[key] === 'string') {
      content[key] = rawContent[key] as string;
    }
  }

  const perks = Array.isArray(candidate.perks)
    ? candidate.perks.filter((item): item is string => typeof item === 'string')
    : fallback.perks;

  return {
    id: crypto.randomUUID(),
    type: 'leadForm',
    layout: VALID_LF_LAYOUTS.includes(candidate.layout as LeadFormLayout)
      ? (candidate.layout as LeadFormLayout)
      : fallback.layout,
    theme: VALID_LF_THEMES.includes(candidate.theme as LeadFormTheme)
      ? (candidate.theme as LeadFormTheme)
      : fallback.theme,
    spacing: VALID_SPACINGS.includes(candidate.spacing as Spacing)
      ? (candidate.spacing as Spacing)
      : fallback.spacing,
    showEyebrow:
      typeof candidate.showEyebrow === 'boolean'
        ? candidate.showEyebrow
        : fallback.showEyebrow,
    showPerks:
      typeof candidate.showPerks === 'boolean'
        ? candidate.showPerks
        : fallback.showPerks,
    showPrivacyNote:
      typeof candidate.showPrivacyNote === 'boolean'
        ? candidate.showPrivacyNote
        : fallback.showPrivacyNote,
    content,
    perks,
    fields: sanitizeLeadFormFields(candidate.fields, fallback.fields),
    consents: sanitizeLeadFormConsents(candidate.consents, fallback.consents),
    successTitle:
      typeof candidate.successTitle === 'string'
        ? candidate.successTitle
        : fallback.successTitle,
    successMessage:
      typeof candidate.successMessage === 'string'
        ? candidate.successMessage
        : fallback.successMessage,
    redirectUrl:
      typeof candidate.redirectUrl === 'string'
        ? candidate.redirectUrl
        : fallback.redirectUrl,
    offsets:
      candidate.offsets && typeof candidate.offsets === 'object'
        ? (structuredClone(candidate.offsets) as LeadFormBlock['offsets'])
        : {},
    sizes:
      candidate.sizes && typeof candidate.sizes === 'object'
        ? (structuredClone(candidate.sizes) as LeadFormBlock['sizes'])
        : {},
    hidden: typeof candidate.hidden === 'boolean' ? candidate.hidden : false,
  };
}

function sanitizeCoverBlock(candidate: Record<string, unknown>): CoverBlock {
  const fallback = createCover();
  const rawContent =
    candidate.content && typeof candidate.content === 'object'
      ? (candidate.content as Record<string, unknown>)
      : {};

  const content = { ...fallback.content };
  for (const key of TEXT_KEYS) {
    if (typeof rawContent[key] === 'string') {
      content[key] = rawContent[key] as string;
    }
  }

  const responsive = sanitizeResponsiveBoxes(candidate.responsive);

  return {
    id: crypto.randomUUID(),
    type: 'cover',
    layout: VALID_LAYOUTS.includes(candidate.layout as Layout)
      ? (candidate.layout as Layout)
      : fallback.layout,
    theme: VALID_THEMES.includes(candidate.theme as Theme)
      ? (candidate.theme as Theme)
      : fallback.theme,
    spacing: VALID_SPACINGS.includes(candidate.spacing as Spacing)
      ? (candidate.spacing as Spacing)
      : fallback.spacing,
    showImage:
      typeof candidate.showImage === 'boolean'
        ? candidate.showImage
        : fallback.showImage,
    content,
    responsive,
    image: sanitizeImage(candidate.image, fallback.image),
    hidden: typeof candidate.hidden === 'boolean' ? candidate.hidden : false,
  };
}

function sanitizePricingStats(raw: unknown, fallback: PricingStat[]): PricingStat[] {
  if (!Array.isArray(raw) || raw.length === 0) return fallback;
  const sanitized: PricingStat[] = [];

  for (const item of raw) {
    if (!item || typeof item !== 'object') continue;
    const obj = item as Record<string, unknown>;
    sanitized.push({
      id:
        typeof obj.id === 'string' && obj.id.trim()
          ? obj.id.trim()
          : `stat-${crypto.randomUUID().slice(0, 8)}`,
      label: typeof obj.label === 'string' ? obj.label : '',
      value: typeof obj.value === 'string' ? obj.value : '',
    });
  }

  return sanitized.length > 0 ? sanitized : fallback;
}

function sanitizePricingPackages(
  raw: unknown,
  fallback: PricingPackage[],
): PricingPackage[] {
  if (!Array.isArray(raw) || raw.length === 0) return fallback;
  const sanitized: PricingPackage[] = [];

  for (const item of raw) {
    if (!item || typeof item !== 'object') continue;
    const obj = item as Record<string, unknown>;
    sanitized.push({
      id:
        typeof obj.id === 'string' && obj.id.trim()
          ? obj.id.trim()
          : `pkg-${crypto.randomUUID().slice(0, 8)}`,
      name: typeof obj.name === 'string' ? obj.name : 'Новый пакет',
      price: typeof obj.price === 'string' ? obj.price : '0 ₽',
      oldPrice: typeof obj.oldPrice === 'string' ? obj.oldPrice : '',
      discount: typeof obj.discount === 'string' ? obj.discount : '',
      note: typeof obj.note === 'string' ? obj.note : '',
      featured: typeof obj.featured === 'boolean' ? obj.featured : false,
    });
  }

  return sanitized.length > 0 ? sanitized : fallback;
}

function sanitizePricingBlock(candidate: Record<string, unknown>): PricingBlock {
  const fallback = createPricing();
  const rawContent =
    candidate.content && typeof candidate.content === 'object'
      ? (candidate.content as Record<string, unknown>)
      : {};

  const content = { ...fallback.content };
  for (const key of PRICING_TEXT_KEYS) {
    if (typeof rawContent[key] === 'string') {
      content[key] = rawContent[key] as string;
    }
  }

  const accentColor =
    typeof candidate.accentColor === 'string' && isValidHexColor(candidate.accentColor)
      ? normalizeHexColor(candidate.accentColor)
      : '';

  return {
    id: crypto.randomUUID(),
    type: 'pricing',
    theme: VALID_PRICING_THEMES.includes(candidate.theme as PricingTheme)
      ? (candidate.theme as PricingTheme)
      : fallback.theme,
    spacing: VALID_SPACINGS.includes(candidate.spacing as Spacing)
      ? (candidate.spacing as Spacing)
      : fallback.spacing,
    contentWidth: VALID_PRICING_WIDTHS.includes(candidate.contentWidth as PricingContentWidth)
      ? (candidate.contentWidth as PricingContentWidth)
      : fallback.contentWidth,
    accentColor,
    showStats:
      typeof candidate.showStats === 'boolean' ? candidate.showStats : fallback.showStats,
    content,
    stats: sanitizePricingStats(candidate.stats, fallback.stats),
    packages: sanitizePricingPackages(candidate.packages, fallback.packages),
    offsets:
      candidate.offsets && typeof candidate.offsets === 'object'
        ? (structuredClone(candidate.offsets) as PricingBlock['offsets'])
        : {},
    sizes:
      candidate.sizes && typeof candidate.sizes === 'object'
        ? (structuredClone(candidate.sizes) as PricingBlock['sizes'])
        : {},
    hidden: typeof candidate.hidden === 'boolean' ? candidate.hidden : false,
  };
}

function sanitizeCtaBlock(candidate: Record<string, unknown>): CtaBlock {
  const fallback = createCta();
  const rawContent =
    candidate.content && typeof candidate.content === 'object'
      ? (candidate.content as Record<string, unknown>)
      : {};

  const content = { ...fallback.content };
  for (const key of CTA_TEXT_KEYS) {
    if (typeof rawContent[key] === 'string') {
      content[key] = rawContent[key] as string;
    }
  }

  const buttonColor =
    typeof candidate.buttonColor === 'string' && isValidHexColor(candidate.buttonColor)
      ? normalizeHexColor(candidate.buttonColor)
      : '';

  return {
    id: crypto.randomUUID(),
    type: 'cta',
    layout: VALID_CTA_LAYOUTS.includes(candidate.layout as CtaLayout)
      ? (candidate.layout as CtaLayout)
      : fallback.layout,
    theme: VALID_CTA_THEMES.includes(candidate.theme as CtaTheme)
      ? (candidate.theme as CtaTheme)
      : fallback.theme,
    spacing: VALID_SPACINGS.includes(candidate.spacing as Spacing)
      ? (candidate.spacing as Spacing)
      : fallback.spacing,
    contentWidth: VALID_CTA_WIDTHS.includes(candidate.contentWidth as CtaContentWidth)
      ? (candidate.contentWidth as CtaContentWidth)
      : fallback.contentWidth,
    buttonColor,
    content,
    offsets: sanitizeCtaOffsetMap(candidate.offsets),
    sizes: sanitizeCtaSizeMap(candidate.sizes),
    hidden: typeof candidate.hidden === 'boolean' ? candidate.hidden : false,
  };
}

function sanitizeCarouselStats(
  raw: unknown,
  fallback: CarouselCourseStat[],
): CarouselCourseStat[] {
  if (!Array.isArray(raw) || raw.length === 0) return fallback;
  const sanitized: CarouselCourseStat[] = [];

  for (const item of raw) {
    if (!item || typeof item !== 'object') continue;
    const obj = item as Record<string, unknown>;
    sanitized.push({
      id:
        typeof obj.id === 'string' && obj.id.trim()
          ? obj.id.trim()
          : `stat-${crypto.randomUUID().slice(0, 8)}`,
      label: typeof obj.label === 'string' ? obj.label : '',
      value: typeof obj.value === 'string' ? obj.value : '',
    });
  }

  return sanitized.length > 0 ? sanitized : fallback;
}

function sanitizeCarouselTariffs(
  raw: unknown,
  fallback: CarouselCourseTariff[],
): CarouselCourseTariff[] {
  if (!Array.isArray(raw) || raw.length === 0) return fallback;
  const sanitized: CarouselCourseTariff[] = [];

  for (const item of raw) {
    if (!item || typeof item !== 'object') continue;
    const obj = item as Record<string, unknown>;
    sanitized.push({
      id:
        typeof obj.id === 'string' && obj.id.trim()
          ? obj.id.trim()
          : `trf-${crypto.randomUUID().slice(0, 8)}`,
      name: typeof obj.name === 'string' ? obj.name : 'Тариф',
      price: typeof obj.price === 'string' ? obj.price : '0 ₽',
      oldPrice: typeof obj.oldPrice === 'string' ? obj.oldPrice : '',
      discount: typeof obj.discount === 'string' ? obj.discount : '',
    });
  }

  return sanitized.length > 0 ? sanitized : fallback;
}

function sanitizeCarouselCourses(
  raw: unknown,
  fallback: CarouselCourse[],
): CarouselCourse[] {
  if (!Array.isArray(raw) || raw.length === 0) return fallback;
  const sanitized: CarouselCourse[] = [];

  for (const item of raw) {
    if (!item || typeof item !== 'object') continue;
    const obj = item as Record<string, unknown>;
    const title = typeof obj.title === 'string' ? obj.title : 'Новый курс';
    sanitized.push({
      id:
        typeof obj.id === 'string' && obj.id.trim()
          ? obj.id.trim()
          : `course-${crypto.randomUUID().slice(0, 8)}`,
      image: typeof obj.image === 'string' ? obj.image : '',
      imagePlaceholder:
        typeof obj.imagePlaceholder === 'string'
          ? obj.imagePlaceholder
          : `«${title}» · обложка`,
      category: typeof obj.category === 'string' ? obj.category : '',
      ageBadge: typeof obj.ageBadge === 'string' ? obj.ageBadge : '',
      title,
      age: typeof obj.age === 'string' ? obj.age : '',
      description: typeof obj.description === 'string' ? obj.description : '',
      price: typeof obj.price === 'string' ? obj.price : '',
      lessons: typeof obj.lessons === 'string' ? obj.lessons : '',
      duration: typeof obj.duration === 'string' ? obj.duration : '',
      stats: sanitizeCarouselStats(obj.stats, createDefaultCourseStats()),
      tariffs: sanitizeCarouselTariffs(obj.tariffs, createDefaultCourseTariffs()),
    });
  }

  return sanitized.length > 0 ? sanitized : fallback;
}

function sanitizeCarouselBlock(candidate: Record<string, unknown>): CarouselBlock {
  const fallback = createCarousel();
  const rawContent =
    candidate.content && typeof candidate.content === 'object'
      ? (candidate.content as Record<string, unknown>)
      : {};

  const content = { ...fallback.content };
  for (const key of CAROUSEL_TEXT_KEYS) {
    if (typeof rawContent[key] === 'string') {
      content[key] = rawContent[key] as string;
    }
  }

  const accentColor =
    typeof candidate.accentColor === 'string' && isValidHexColor(candidate.accentColor)
      ? normalizeHexColor(candidate.accentColor)
      : '';

  return {
    id: crypto.randomUUID(),
    type: 'carousel',
    theme: VALID_CAROUSEL_THEMES.includes(candidate.theme as CarouselTheme)
      ? (candidate.theme as CarouselTheme)
      : fallback.theme,
    spacing: VALID_SPACINGS.includes(candidate.spacing as Spacing)
      ? (candidate.spacing as Spacing)
      : fallback.spacing,
    accentColor,
    autoplay: typeof candidate.autoplay === 'boolean' ? candidate.autoplay : fallback.autoplay,
    autoplaySpeed:
      typeof candidate.autoplaySpeed === 'number'
        ? clampCarouselSpeed(candidate.autoplaySpeed)
        : fallback.autoplaySpeed,
    content,
    courses: sanitizeCarouselCourses(candidate.courses, fallback.courses),
    offsets: sanitizeCarouselOffsetMap(candidate.offsets),
    sizes: sanitizeCarouselSizeMap(candidate.sizes),
    hidden: typeof candidate.hidden === 'boolean' ? candidate.hidden : false,
  };
}

function sanitizeCourseGridCards(
  raw: unknown,
  fallback: CourseGridCard[],
): CourseGridCard[] {
  if (!Array.isArray(raw) || raw.length === 0) return fallback;
  const sanitized: CourseGridCard[] = [];

  for (const item of raw) {
    if (!item || typeof item !== 'object') continue;
    const obj = item as Record<string, unknown>;
    const title = typeof obj.title === 'string' ? obj.title : 'Новый курс';
    sanitized.push({
      id:
        typeof obj.id === 'string' && obj.id.trim()
          ? obj.id.trim()
          : `grid-card-${crypto.randomUUID().slice(0, 8)}`,
      image: typeof obj.image === 'string' ? obj.image : '',
      ages: typeof obj.ages === 'string' ? obj.ages : '',
      title,
      titleColor:
        typeof obj.titleColor === 'string' && isValidHexColor(obj.titleColor)
          ? normalizeHexColor(obj.titleColor, '#17171C')
          : '#17171C',
      description: typeof obj.description === 'string' ? obj.description : '',
      name: typeof obj.name === 'string' ? obj.name : title,
      price: typeof obj.price === 'string' ? obj.price : '',
    });
  }

  return sanitized.length > 0 ? sanitized : fallback;
}

function sanitizeCourseGridBlock(candidate: Record<string, unknown>): CourseGridBlock {
  const fallback = createCourseGrid();
  const rawContent =
    candidate.content && typeof candidate.content === 'object'
      ? (candidate.content as Record<string, unknown>)
      : {};

  const content = { ...fallback.content };
  for (const key of GRID_TEXT_KEYS) {
    if (typeof rawContent[key] === 'string') {
      content[key] = rawContent[key] as string;
    }
  }

  const accentColor =
    typeof candidate.accentColor === 'string' && isValidHexColor(candidate.accentColor)
      ? normalizeHexColor(candidate.accentColor)
      : '';

  return {
    id: crypto.randomUUID(),
    type: 'grid',
    theme: VALID_GRID_THEMES.includes(candidate.theme as CourseGridTheme)
      ? (candidate.theme as CourseGridTheme)
      : fallback.theme,
    columns: VALID_GRID_COLUMNS.includes(candidate.columns as CourseGridColumns)
      ? (candidate.columns as CourseGridColumns)
      : fallback.columns,
    spacing: VALID_SPACINGS.includes(candidate.spacing as Spacing)
      ? (candidate.spacing as Spacing)
      : fallback.spacing,
    contentWidth: VALID_GRID_WIDTHS.includes(candidate.contentWidth as CourseGridContentWidth)
      ? (candidate.contentWidth as CourseGridContentWidth)
      : fallback.contentWidth,
    accentColor,
    brand: typeof candidate.brand === 'string' ? candidate.brand : fallback.brand,
    content,
    cards: sanitizeCourseGridCards(candidate.cards, fallback.cards),
    offsets: sanitizeCourseGridOffsetMap(candidate.offsets),
    sizes: sanitizeCourseGridSizeMap(candidate.sizes),
    hidden: typeof candidate.hidden === 'boolean' ? candidate.hidden : false,
  };
}

function sanitizePlatformScreens(
  raw: unknown,
  fallback: PlatformScreen[],
): PlatformScreen[] {
  if (!Array.isArray(raw) || raw.length === 0) return fallback;
  const sanitized: PlatformScreen[] = [];

  for (const item of raw) {
    if (!item || typeof item !== 'object') continue;
    const obj = item as Record<string, unknown>;
    sanitized.push({
      id:
        typeof obj.id === 'string' && obj.id.trim()
          ? obj.id.trim()
          : `plat-screen-${crypto.randomUUID().slice(0, 8)}`,
      caption: typeof obj.caption === 'string' ? obj.caption : '',
    });
  }

  return sanitized.length > 0 ? sanitized : fallback;
}

function sanitizePlatformBullets(
  raw: unknown,
  fallback: PlatformBullet[],
): PlatformBullet[] {
  if (!Array.isArray(raw)) return fallback;
  const sanitized: PlatformBullet[] = [];

  for (const item of raw) {
    if (!item || typeof item !== 'object') continue;
    const obj = item as Record<string, unknown>;
    sanitized.push({
      id:
        typeof obj.id === 'string' && obj.id.trim()
          ? obj.id.trim()
          : `plat-bullet-${crypto.randomUUID().slice(0, 8)}`,
      text: typeof obj.text === 'string' ? obj.text : '',
    });
  }

  return sanitized;
}

function sanitizePlatformBlock(candidate: Record<string, unknown>): PlatformBlock {
  const fallback = createPlatform();
  const rawContent =
    candidate.content && typeof candidate.content === 'object'
      ? (candidate.content as Record<string, unknown>)
      : {};

  const content = { ...fallback.content };
  for (const key of PLATFORM_TEXT_KEYS) {
    if (typeof rawContent[key] === 'string') {
      content[key] = rawContent[key] as string;
    }
  }

  const accentColor =
    typeof candidate.accentColor === 'string' && isValidHexColor(candidate.accentColor)
      ? normalizeHexColor(candidate.accentColor)
      : '';

  return {
    id: crypto.randomUUID(),
    type: 'platform',
    layout: VALID_PLATFORM_LAYOUTS.includes(candidate.layout as PlatformLayout)
      ? (candidate.layout as PlatformLayout)
      : fallback.layout,
    theme: VALID_PLATFORM_THEMES.includes(candidate.theme as PlatformTheme)
      ? (candidate.theme as PlatformTheme)
      : fallback.theme,
    spacing: VALID_SPACINGS.includes(candidate.spacing as Spacing)
      ? (candidate.spacing as Spacing)
      : fallback.spacing,
    contentWidth: VALID_PLATFORM_WIDTHS.includes(candidate.contentWidth as PlatformContentWidth)
      ? (candidate.contentWidth as PlatformContentWidth)
      : fallback.contentWidth,
    accentColor,
    content,
    screens: sanitizePlatformScreens(candidate.screens, fallback.screens),
    bullets: sanitizePlatformBullets(candidate.bullets, fallback.bullets),
    offsets: sanitizePlatformOffsetMap(candidate.offsets),
    sizes: sanitizePlatformSizeMap(candidate.sizes),
    hidden: typeof candidate.hidden === 'boolean' ? candidate.hidden : false,
  };
}

function sanitizeStatsMetrics(
  raw: unknown,
  fallback: StatsMetric[],
): StatsMetric[] {
  if (!Array.isArray(raw) || raw.length === 0) return fallback;
  const sanitized: StatsMetric[] = [];

  for (const item of raw) {
    if (!item || typeof item !== 'object') continue;
    const obj = item as Record<string, unknown>;
    sanitized.push({
      id:
        typeof obj.id === 'string' && obj.id.trim()
          ? obj.id.trim()
          : `metric-${crypto.randomUUID().slice(0, 8)}`,
      value: typeof obj.value === 'string' ? obj.value : '',
      suffix: typeof obj.suffix === 'string' ? obj.suffix : '',
      label: typeof obj.label === 'string' ? obj.label : '',
    });
  }

  return sanitized.length > 0 ? sanitized : fallback;
}

function sanitizeStatsBlock(candidate: Record<string, unknown>): StatsBlock {
  const fallback = createStats();
  const rawContent =
    candidate.content && typeof candidate.content === 'object'
      ? (candidate.content as Record<string, unknown>)
      : {};

  const content = { ...fallback.content };
  for (const key of STATS_TEXT_KEYS) {
    if (typeof rawContent[key] === 'string') {
      content[key] = rawContent[key] as string;
    }
  }

  const accentColor =
    typeof candidate.accentColor === 'string' && isValidHexColor(candidate.accentColor)
      ? normalizeHexColor(candidate.accentColor)
      : '';

  return {
    id: crypto.randomUUID(),
    type: 'stats',
    theme: VALID_STATS_THEMES.includes(candidate.theme as StatsTheme)
      ? (candidate.theme as StatsTheme)
      : fallback.theme,
    spacing: VALID_SPACINGS.includes(candidate.spacing as Spacing)
      ? (candidate.spacing as Spacing)
      : fallback.spacing,
    contentWidth: VALID_STATS_WIDTHS.includes(candidate.contentWidth as StatsContentWidth)
      ? (candidate.contentWidth as StatsContentWidth)
      : fallback.contentWidth,
    accentColor,
    content,
    metrics: sanitizeStatsMetrics(candidate.metrics, fallback.metrics),
    offsets: sanitizeStatsOffsetMap(candidate.offsets),
    sizes: sanitizeStatsSizeMap(candidate.sizes),
    hidden: typeof candidate.hidden === 'boolean' ? candidate.hidden : false,
  };
}

function sanitizeMeritsItems(raw: unknown, fallback: MeritsItem[]): MeritsItem[] {
  if (!Array.isArray(raw) || raw.length === 0) return fallback;
  const sanitized: MeritsItem[] = [];

  for (const item of raw) {
    if (!item || typeof item !== 'object') continue;
    const obj = item as Record<string, unknown>;
    sanitized.push({
      id:
        typeof obj.id === 'string' && obj.id.trim()
          ? obj.id.trim()
          : `merit-${crypto.randomUUID().slice(0, 8)}`,
      icon: VALID_MERITS_ICONS.includes(obj.icon as MeritsIconId)
        ? (obj.icon as MeritsIconId)
        : 'award',
      heading: typeof obj.heading === 'string' ? obj.heading : '',
      text: typeof obj.text === 'string' ? obj.text : '',
    });
  }

  return sanitized.length > 0 ? sanitized : fallback;
}

function sanitizeMeritsLogos(raw: unknown, fallback: MeritsLogo[]): MeritsLogo[] {
  if (!Array.isArray(raw)) return fallback;
  const sanitized: MeritsLogo[] = [];

  for (const item of raw) {
    if (!item || typeof item !== 'object') continue;
    const obj = item as Record<string, unknown>;
    sanitized.push({
      id:
        typeof obj.id === 'string' && obj.id.trim()
          ? obj.id.trim()
          : `logo-${crypto.randomUUID().slice(0, 8)}`,
      name: typeof obj.name === 'string' ? obj.name : '',
      image: typeof obj.image === 'string' ? obj.image : '',
    });
  }

  return sanitized;
}

function sanitizeMeritsBlock(candidate: Record<string, unknown>): MeritsBlock {
  const fallback = createMerits();
  const rawContent =
    candidate.content && typeof candidate.content === 'object'
      ? (candidate.content as Record<string, unknown>)
      : {};

  const content = { ...fallback.content };
  for (const key of MERITS_TEXT_KEYS) {
    if (typeof rawContent[key] === 'string') {
      content[key] = rawContent[key] as string;
    }
  }

  const accentColor =
    typeof candidate.accentColor === 'string' && isValidHexColor(candidate.accentColor)
      ? normalizeHexColor(candidate.accentColor)
      : '';

  return {
    id: crypto.randomUUID(),
    type: 'merits',
    theme: VALID_THEMES.includes(candidate.theme as Theme)
      ? (candidate.theme as Theme)
      : fallback.theme,
    cardStyle: VALID_MERITS_CARD_STYLES.includes(candidate.cardStyle as MeritsCardStyle)
      ? (candidate.cardStyle as MeritsCardStyle)
      : fallback.cardStyle,
    iconStyle: VALID_MERITS_ICON_STYLES.includes(candidate.iconStyle as MeritsIconStyle)
      ? (candidate.iconStyle as MeritsIconStyle)
      : fallback.iconStyle,
    titlePosition: VALID_MERITS_TITLE_POSITIONS.includes(
      candidate.titlePosition as MeritsTitlePosition,
    )
      ? (candidate.titlePosition as MeritsTitlePosition)
      : fallback.titlePosition,
    spacing: VALID_SPACINGS.includes(candidate.spacing as Spacing)
      ? (candidate.spacing as Spacing)
      : fallback.spacing,
    contentWidth: VALID_MERITS_WIDTHS.includes(candidate.contentWidth as MeritsContentWidth)
      ? (candidate.contentWidth as MeritsContentWidth)
      : fallback.contentWidth,
    accentColor,
    showLogos:
      typeof candidate.showLogos === 'boolean' ? candidate.showLogos : fallback.showLogos,
    content,
    items: sanitizeMeritsItems(candidate.items, fallback.items),
    logos: sanitizeMeritsLogos(candidate.logos, fallback.logos),
    offsets: sanitizeMeritsOffsetMap(candidate.offsets),
    sizes: sanitizeMeritsSizeMap(candidate.sizes),
    hidden: typeof candidate.hidden === 'boolean' ? candidate.hidden : false,
  };
}

function sanitizeStepsItems(raw: unknown, fallback: StepsItem[]): StepsItem[] {
  if (!Array.isArray(raw) || raw.length === 0) return fallback;
  const sanitized: StepsItem[] = [];

  for (const item of raw) {
    if (!item || typeof item !== 'object') continue;
    const obj = item as Record<string, unknown>;
    sanitized.push({
      id:
        typeof obj.id === 'string' && obj.id.trim()
          ? obj.id.trim()
          : `step-${crypto.randomUUID().slice(0, 8)}`,
      image: typeof obj.image === 'string' ? obj.image : '',
      title: typeof obj.title === 'string' ? obj.title : '<p>Шаг</p>',
      description: typeof obj.description === 'string' ? obj.description : '',
    });
  }

  return sanitized.length > 0 ? sanitized : fallback;
}

function sanitizeStepsBlock(candidate: Record<string, unknown>): StepsBlock {
  const fallback = createSteps();
  const rawContent =
    candidate.content && typeof candidate.content === 'object'
      ? (candidate.content as Record<string, unknown>)
      : {};

  const content = { ...fallback.content };
  for (const key of STEPS_TEXT_KEYS) {
    if (typeof rawContent[key] === 'string') {
      content[key] = rawContent[key] as string;
    }
  }

  const accentColor =
    typeof candidate.accentColor === 'string' && isValidHexColor(candidate.accentColor)
      ? normalizeHexColor(candidate.accentColor)
      : '';

  return {
    id: crypto.randomUUID(),
    type: 'steps',
    theme: VALID_THEMES.includes(candidate.theme as Theme)
      ? (candidate.theme as Theme)
      : fallback.theme,
    layout: VALID_STEPS_LAYOUTS.includes(candidate.layout as StepsLayout)
      ? (candidate.layout as StepsLayout)
      : fallback.layout,
    columns: VALID_STEPS_COLUMNS.includes(candidate.columns as StepsColumns)
      ? (candidate.columns as StepsColumns)
      : fallback.columns,
    spacing: VALID_SPACINGS.includes(candidate.spacing as Spacing)
      ? (candidate.spacing as Spacing)
      : fallback.spacing,
    contentWidth: VALID_STEPS_WIDTHS.includes(candidate.contentWidth as StepsContentWidth)
      ? (candidate.contentWidth as StepsContentWidth)
      : fallback.contentWidth,
    accentColor,
    content,
    items: sanitizeStepsItems(candidate.items, fallback.items),
    offsets: sanitizeStepsOffsetMap(candidate.offsets),
    sizes: sanitizeStepsSizeMap(candidate.sizes),
    hidden: typeof candidate.hidden === 'boolean' ? candidate.hidden : false,
  };
}

function sanitizeTeachersItems(raw: unknown, fallback: TeachersItem[]): TeachersItem[] {
  if (!Array.isArray(raw) || raw.length === 0) return fallback;
  const sanitized: TeachersItem[] = [];

  for (const item of raw) {
    if (!item || typeof item !== 'object') continue;
    const obj = item as Record<string, unknown>;
    sanitized.push({
      id:
        typeof obj.id === 'string' && obj.id.trim()
          ? obj.id.trim()
          : `teacher-${crypto.randomUUID().slice(0, 8)}`,
      image: typeof obj.image === 'string' ? obj.image : '',
      name: typeof obj.name === 'string' ? obj.name : '<p>Преподаватель</p>',
      role: typeof obj.role === 'string' ? obj.role : '',
      bio: typeof obj.bio === 'string' ? obj.bio : '',
    });
  }

  return sanitized.length > 0 ? sanitized : fallback;
}

function sanitizeTeachersBlock(candidate: Record<string, unknown>): TeachersBlock {
  const fallback = createTeachers();
  const rawContent =
    candidate.content && typeof candidate.content === 'object'
      ? (candidate.content as Record<string, unknown>)
      : {};

  const content = { ...fallback.content };
  for (const key of TEACHERS_TEXT_KEYS) {
    if (typeof rawContent[key] === 'string') {
      content[key] = rawContent[key] as string;
    }
  }

  return {
    id: crypto.randomUUID(),
    type: 'teachers',
    theme: VALID_THEMES.includes(candidate.theme as Theme)
      ? (candidate.theme as Theme)
      : fallback.theme,
    layout: VALID_TEACHERS_LAYOUTS.includes(candidate.layout as TeachersLayout)
      ? (candidate.layout as TeachersLayout)
      : fallback.layout,
    spacing: VALID_SPACINGS.includes(candidate.spacing as Spacing)
      ? (candidate.spacing as Spacing)
      : fallback.spacing,
    contentWidth: VALID_TEACHERS_WIDTHS.includes(candidate.contentWidth as TeachersContentWidth)
      ? (candidate.contentWidth as TeachersContentWidth)
      : fallback.contentWidth,
    content,
    items: sanitizeTeachersItems(candidate.items, fallback.items),
    offsets: sanitizeTeachersOffsetMap(candidate.offsets),
    sizes: sanitizeTeachersSizeMap(candidate.sizes),
    hidden: typeof candidate.hidden === 'boolean' ? candidate.hidden : false,
  };
}

function sanitizeHeadingBlock(candidate: Record<string, unknown>): HeadingBlock {
  const fallback = createHeading();
  const rawContent =
    candidate.content && typeof candidate.content === 'object'
      ? (candidate.content as Record<string, unknown>)
      : {};

  const content = { ...fallback.content };
  for (const key of HEADING_TEXT_KEYS) {
    if (typeof rawContent[key] === 'string') {
      content[key] = rawContent[key] as string;
    }
  }

  const layout: HeadingLayout = VALID_HEADING_LAYOUTS.includes(candidate.layout as HeadingLayout)
    ? (candidate.layout as HeadingLayout)
    : fallback.layout;
  const align: HeadingAlign = VALID_HEADING_ALIGNS.includes(candidate.align as HeadingAlign)
    ? (candidate.align as HeadingAlign)
    : layout === 'center'
      ? 'center'
      : 'left';

  return {
    id: crypto.randomUUID(),
    type: 'heading',
    layout,
    align,
    theme: VALID_THEMES.includes(candidate.theme as Theme)
      ? (candidate.theme as Theme)
      : fallback.theme,
    spacing: VALID_SPACINGS.includes(candidate.spacing as Spacing)
      ? (candidate.spacing as Spacing)
      : fallback.spacing,
    contentWidth: VALID_HEADING_WIDTHS.includes(candidate.contentWidth as HeadingContentWidth)
      ? (candidate.contentWidth as HeadingContentWidth)
      : fallback.contentWidth,
    content,
    offsets: sanitizeHeadingOffsetMap(candidate.offsets),
    sizes: sanitizeHeadingSizeMap(candidate.sizes),
    hidden: typeof candidate.hidden === 'boolean' ? candidate.hidden : false,
  };
}

function sanitizeFeaturesItems(raw: unknown, fallback: FeaturesItem[]): FeaturesItem[] {
  if (!Array.isArray(raw) || raw.length === 0) return fallback;
  const sanitized: FeaturesItem[] = [];

  for (const item of raw) {
    if (!item || typeof item !== 'object') continue;
    const obj = item as Record<string, unknown>;
    sanitized.push({
      id:
        typeof obj.id === 'string' && obj.id.trim()
          ? obj.id.trim()
          : `feat-${crypto.randomUUID().slice(0, 8)}`,
      title: typeof obj.title === 'string' ? obj.title : '<p>Преимущество</p>',
      description: typeof obj.description === 'string' ? obj.description : '',
    });
  }

  return sanitized.length > 0 ? sanitized : fallback;
}

function sanitizeFeaturesBlock(candidate: Record<string, unknown>): FeaturesBlock {
  const fallback = createFeatures();
  const rawContent =
    candidate.content && typeof candidate.content === 'object'
      ? (candidate.content as Record<string, unknown>)
      : {};

  const content = { ...fallback.content };
  for (const key of FEATURES_TEXT_KEYS) {
    if (typeof rawContent[key] === 'string') {
      content[key] = rawContent[key] as string;
    }
  }

  const rawLayout: FeaturesLayout = VALID_FEATURES_LAYOUTS.includes(
    candidate.layout as FeaturesLayout,
  )
    ? (candidate.layout as FeaturesLayout)
    : fallback.layout;
  const layout: FeaturesLayout = rawLayout === 'dark' ? 'cards4' : rawLayout;
  const theme: FeaturesTheme = VALID_FEATURES_THEMES.includes(candidate.theme as FeaturesTheme)
    ? (candidate.theme as FeaturesTheme)
    : rawLayout === 'dark'
      ? 'dark'
      : fallback.theme;

  return {
    id: crypto.randomUUID(),
    type: 'features',
    layout,
    theme,
    spacing: VALID_SPACINGS.includes(candidate.spacing as Spacing)
      ? (candidate.spacing as Spacing)
      : fallback.spacing,
    contentWidth: VALID_FEATURES_WIDTHS.includes(candidate.contentWidth as FeaturesContentWidth)
      ? (candidate.contentWidth as FeaturesContentWidth)
      : fallback.contentWidth,
    content,
    items: sanitizeFeaturesItems(candidate.items, fallback.items),
    offsets: sanitizeFeaturesOffsetMap(candidate.offsets),
    sizes: sanitizeFeaturesSizeMap(candidate.sizes),
    hidden: typeof candidate.hidden === 'boolean' ? candidate.hidden : false,
  };
}

function sanitizeCoursesItems(raw: unknown, fallback: CoursesItem[]): CoursesItem[] {
  if (!Array.isArray(raw) || raw.length === 0) return fallback;
  const sanitized: CoursesItem[] = [];

  for (const item of raw) {
    if (!item || typeof item !== 'object') continue;
    const obj = item as Record<string, unknown>;
    sanitized.push({
      id:
        typeof obj.id === 'string' && obj.id.trim()
          ? obj.id.trim()
          : `crs-${crypto.randomUUID().slice(0, 8)}`,
      tag: typeof obj.tag === 'string' ? obj.tag : '<p>Модуль</p>',
      title: typeof obj.title === 'string' ? obj.title : '<p>Новый модуль</p>',
      description: typeof obj.description === 'string' ? obj.description : '',
      lessons: typeof obj.lessons === 'string' ? obj.lessons : '',
      hours: typeof obj.hours === 'string' ? obj.hours : '',
    });
  }

  return sanitized.length > 0 ? sanitized : fallback;
}

function sanitizeCoursesBlock(candidate: Record<string, unknown>): CoursesBlock {
  const fallback = createCourses();
  const rawContent =
    candidate.content && typeof candidate.content === 'object'
      ? (candidate.content as Record<string, unknown>)
      : {};

  const content = { ...fallback.content };
  for (const key of COURSES_TEXT_KEYS) {
    if (typeof rawContent[key] === 'string') {
      content[key] = rawContent[key] as string;
    }
  }

  const rawLayout: CoursesLayout = VALID_COURSES_LAYOUTS.includes(
    candidate.layout as CoursesLayout,
  )
    ? (candidate.layout as CoursesLayout)
    : fallback.layout;
  const layout: CoursesLayout = rawLayout === 'dark' ? 'list' : rawLayout;
  const theme: CoursesTheme = VALID_COURSES_THEMES.includes(candidate.theme as CoursesTheme)
    ? (candidate.theme as CoursesTheme)
    : rawLayout === 'dark'
      ? 'dark'
      : fallback.theme;

  return {
    id: crypto.randomUUID(),
    type: 'courses',
    layout,
    theme,
    spacing: VALID_SPACINGS.includes(candidate.spacing as Spacing)
      ? (candidate.spacing as Spacing)
      : fallback.spacing,
    contentWidth: VALID_COURSES_WIDTHS.includes(candidate.contentWidth as CoursesContentWidth)
      ? (candidate.contentWidth as CoursesContentWidth)
      : fallback.contentWidth,
    content,
    items: sanitizeCoursesItems(candidate.items, fallback.items),
    offsets: sanitizeCoursesOffsetMap(candidate.offsets),
    sizes: sanitizeCoursesSizeMap(candidate.sizes),
    hidden: typeof candidate.hidden === 'boolean' ? candidate.hidden : false,
  };
}

function sanitizeReviewsItems(raw: unknown, fallback: ReviewsItem[]): ReviewsItem[] {
  if (!Array.isArray(raw) || raw.length === 0) return fallback;
  const sanitized: ReviewsItem[] = [];

  for (const item of raw) {
    if (!item || typeof item !== 'object') continue;
    const obj = item as Record<string, unknown>;
    sanitized.push({
      id:
        typeof obj.id === 'string' && obj.id.trim()
          ? obj.id.trim()
          : `rev-${crypto.randomUUID().slice(0, 8)}`,
      name: typeof obj.name === 'string' ? obj.name : '<p>Автор отзыва</p>',
      role: typeof obj.role === 'string' ? obj.role : '',
      text: typeof obj.text === 'string' ? obj.text : '',
      sourceLabel: typeof obj.sourceLabel === 'string' ? obj.sourceLabel : '',
      sourceUrl: typeof obj.sourceUrl === 'string' ? obj.sourceUrl : '',
    });
  }

  return sanitized.length > 0 ? sanitized : fallback;
}

function sanitizeReviewsBlock(candidate: Record<string, unknown>): ReviewsBlock {
  const fallback = createReviews();
  const rawContent =
    candidate.content && typeof candidate.content === 'object'
      ? (candidate.content as Record<string, unknown>)
      : {};

  const content = { ...fallback.content };
  for (const key of REVIEWS_TEXT_KEYS) {
    if (typeof rawContent[key] === 'string') {
      content[key] = rawContent[key] as string;
    }
  }

  const rawLayout: ReviewsLayout = VALID_REVIEWS_LAYOUTS.includes(
    candidate.layout as ReviewsLayout,
  )
    ? (candidate.layout as ReviewsLayout)
    : fallback.layout;
  const layout: ReviewsLayout = rawLayout === 'dark' ? 'grid3' : rawLayout;
  const theme: ReviewsTheme = VALID_REVIEWS_THEMES.includes(candidate.theme as ReviewsTheme)
    ? (candidate.theme as ReviewsTheme)
    : rawLayout === 'dark'
      ? 'dark'
      : fallback.theme;

  return {
    id: crypto.randomUUID(),
    type: 'reviews',
    layout,
    theme,
    spacing: VALID_SPACINGS.includes(candidate.spacing as Spacing)
      ? (candidate.spacing as Spacing)
      : fallback.spacing,
    contentWidth: VALID_REVIEWS_WIDTHS.includes(candidate.contentWidth as ReviewsContentWidth)
      ? (candidate.contentWidth as ReviewsContentWidth)
      : fallback.contentWidth,
    content,
    items: sanitizeReviewsItems(candidate.items, fallback.items),
    offsets: sanitizeReviewsOffsetMap(candidate.offsets),
    sizes: sanitizeReviewsSizeMap(candidate.sizes),
    hidden: typeof candidate.hidden === 'boolean' ? candidate.hidden : false,
  };
}

function sanitizeLocationsItems(raw: unknown, fallback: LocationsItem[]): LocationsItem[] {
  if (!Array.isArray(raw) || raw.length === 0) return fallback;
  const sanitized: LocationsItem[] = [];

  for (const item of raw) {
    if (!item || typeof item !== 'object') continue;
    const obj = item as Record<string, unknown>;
    sanitized.push({
      id:
        typeof obj.id === 'string' && obj.id.trim()
          ? obj.id.trim()
          : `loc-${crypto.randomUUID().slice(0, 8)}`,
      name: typeof obj.name === 'string' ? obj.name : '<p>Центр</p>',
      address: typeof obj.address === 'string' ? obj.address : '',
      phone: typeof obj.phone === 'string' ? obj.phone : '',
      hours: typeof obj.hours === 'string' ? obj.hours : '',
    });
  }

  return sanitized.length > 0 ? sanitized : fallback;
}

function sanitizeLocationsBlock(candidate: Record<string, unknown>): LocationsBlock {
  const fallback = createLocations();
  const rawContent =
    candidate.content && typeof candidate.content === 'object'
      ? (candidate.content as Record<string, unknown>)
      : {};

  const content = { ...fallback.content };
  for (const key of LOCATIONS_TEXT_KEYS) {
    if (typeof rawContent[key] === 'string') {
      content[key] = rawContent[key] as string;
    }
  }

  const accentColor =
    typeof candidate.accentColor === 'string' && isValidHexColor(candidate.accentColor)
      ? normalizeHexColor(candidate.accentColor)
      : '';

  return {
    id: crypto.randomUUID(),
    type: 'locations',
    layout: VALID_LOCATIONS_LAYOUTS.includes(candidate.layout as LocationsLayout)
      ? (candidate.layout as LocationsLayout)
      : fallback.layout,
    theme: VALID_THEMES.includes(candidate.theme as Theme)
      ? (candidate.theme as Theme)
      : fallback.theme,
    spacing: VALID_SPACINGS.includes(candidate.spacing as Spacing)
      ? (candidate.spacing as Spacing)
      : fallback.spacing,
    contentWidth: VALID_LOCATIONS_WIDTHS.includes(candidate.contentWidth as LocationsContentWidth)
      ? (candidate.contentWidth as LocationsContentWidth)
      : fallback.contentWidth,
    accentColor,
    mapUrl: typeof candidate.mapUrl === 'string' ? candidate.mapUrl : '',
    mapImage: typeof candidate.mapImage === 'string' ? candidate.mapImage : '',
    content,
    items: sanitizeLocationsItems(candidate.items, fallback.items),
    offsets: sanitizeLocationsOffsetMap(candidate.offsets),
    sizes: sanitizeLocationsSizeMap(candidate.sizes),
    hidden: typeof candidate.hidden === 'boolean' ? candidate.hidden : false,
  };
}

function sanitizeContactsItems(raw: unknown, fallback: ContactsItem[]): ContactsItem[] {
  if (!Array.isArray(raw) || raw.length === 0) return fallback;
  const sanitized: ContactsItem[] = [];

  for (const item of raw) {
    if (!item || typeof item !== 'object') continue;
    const obj = item as Record<string, unknown>;
    const channel: ContactChannelType = VALID_CONTACT_CHANNELS.includes(
      obj.channel as ContactChannelType,
    )
      ? (obj.channel as ContactChannelType)
      : 'telegram';
    sanitized.push({
      id:
        typeof obj.id === 'string' && obj.id.trim()
          ? obj.id.trim()
          : `cnt-${crypto.randomUUID().slice(0, 8)}`,
      channel,
      label: typeof obj.label === 'string' ? obj.label : '',
      value: typeof obj.value === 'string' ? obj.value : '',
      href: typeof obj.href === 'string' ? obj.href : '#',
    });
  }

  return sanitized.length > 0 ? sanitized : fallback;
}

function sanitizeContactsNavLinks(
  raw: unknown,
  fallback: ContactsNavLink[],
): ContactsNavLink[] {
  if (!Array.isArray(raw)) return fallback;
  const sanitized: ContactsNavLink[] = [];

  for (const item of raw) {
    if (!item || typeof item !== 'object') continue;
    const obj = item as Record<string, unknown>;
    sanitized.push({
      id:
        typeof obj.id === 'string' && obj.id.trim()
          ? obj.id.trim()
          : `cnav-${crypto.randomUUID().slice(0, 8)}`,
      label: typeof obj.label === 'string' ? obj.label : 'Ссылка',
      href: typeof obj.href === 'string' ? obj.href : '#',
    });
  }

  return sanitized;
}

function sanitizeContactsBlock(candidate: Record<string, unknown>): ContactsBlock {
  const fallback = createContacts();
  const rawContent =
    candidate.content && typeof candidate.content === 'object'
      ? (candidate.content as Record<string, unknown>)
      : {};

  const content = { ...fallback.content };
  for (const key of CONTACTS_TEXT_KEYS) {
    if (typeof rawContent[key] === 'string') {
      content[key] = rawContent[key] as string;
    }
  }

  const accentColor =
    typeof candidate.accentColor === 'string' && isValidHexColor(candidate.accentColor)
      ? normalizeHexColor(candidate.accentColor)
      : '';

  return {
    id: crypto.randomUUID(),
    type: 'contacts',
    layout: VALID_CONTACTS_LAYOUTS.includes(candidate.layout as ContactsLayout)
      ? (candidate.layout as ContactsLayout)
      : fallback.layout,
    theme: VALID_THEMES.includes(candidate.theme as Theme)
      ? (candidate.theme as Theme)
      : fallback.theme,
    columns: VALID_CONTACTS_COLUMNS.includes(candidate.columns as ContactsColumns)
      ? (candidate.columns as ContactsColumns)
      : fallback.columns,
    spacing: VALID_SPACINGS.includes(candidate.spacing as Spacing)
      ? (candidate.spacing as Spacing)
      : fallback.spacing,
    contentWidth: VALID_CONTACTS_WIDTHS.includes(candidate.contentWidth as ContactsContentWidth)
      ? (candidate.contentWidth as ContactsContentWidth)
      : fallback.contentWidth,
    accentColor,
    content,
    items: sanitizeContactsItems(candidate.items, fallback.items),
    navLinks: sanitizeContactsNavLinks(candidate.navLinks, fallback.navLinks),
    offsets: sanitizeContactsOffsetMap(candidate.offsets),
    sizes: sanitizeContactsSizeMap(candidate.sizes),
    hidden: typeof candidate.hidden === 'boolean' ? candidate.hidden : false,
  };
}

function sanitizeFaqItems(raw: unknown, fallback: FaqItem[]): FaqItem[] {
  if (!Array.isArray(raw) || raw.length === 0) return fallback;
  const sanitized: FaqItem[] = [];

  for (const item of raw) {
    if (!item || typeof item !== 'object') continue;
    const obj = item as Record<string, unknown>;
    sanitized.push({
      id:
        typeof obj.id === 'string' && obj.id.trim()
          ? obj.id.trim()
          : `faq-${crypto.randomUUID().slice(0, 8)}`,
      question: typeof obj.question === 'string' ? obj.question : '<p>Вопрос</p>',
      answer: typeof obj.answer === 'string' ? obj.answer : '',
    });
  }

  return sanitized.length > 0 ? sanitized : fallback;
}

function sanitizeFaqBlock(candidate: Record<string, unknown>): FaqBlock {
  const fallback = createFaq();
  const rawContent =
    candidate.content && typeof candidate.content === 'object'
      ? (candidate.content as Record<string, unknown>)
      : {};

  const content = { ...fallback.content };
  for (const key of FAQ_TEXT_KEYS) {
    if (typeof rawContent[key] === 'string') {
      content[key] = rawContent[key] as string;
    }
  }

  return {
    id: crypto.randomUUID(),
    type: 'faq',
    layout: VALID_FAQ_LAYOUTS.includes(candidate.layout as FaqLayout)
      ? (candidate.layout as FaqLayout)
      : fallback.layout,
    theme: VALID_THEMES.includes(candidate.theme as Theme)
      ? (candidate.theme as Theme)
      : fallback.theme,
    spacing: VALID_SPACINGS.includes(candidate.spacing as Spacing)
      ? (candidate.spacing as Spacing)
      : fallback.spacing,
    contentWidth: VALID_FAQ_WIDTHS.includes(candidate.contentWidth as FaqContentWidth)
      ? (candidate.contentWidth as FaqContentWidth)
      : fallback.contentWidth,
    content,
    items: sanitizeFaqItems(candidate.items, fallback.items),
    offsets: sanitizeFaqOffsetMap(candidate.offsets),
    sizes: sanitizeFaqSizeMap(candidate.sizes),
    hidden: typeof candidate.hidden === 'boolean' ? candidate.hidden : false,
  };
}

function sanitizeMenuItems(raw: unknown, fallback: MenuNavItem[]): MenuNavItem[] {
  if (!Array.isArray(raw)) return fallback;
  const sanitized: MenuNavItem[] = [];

  for (const item of raw) {
    if (!item || typeof item !== 'object') continue;
    const obj = item as Record<string, unknown>;
    sanitized.push({
      id:
        typeof obj.id === 'string' && obj.id.trim()
          ? obj.id.trim()
          : `mn-${crypto.randomUUID().slice(0, 8)}`,
      label: typeof obj.label === 'string' ? obj.label : 'Пункт меню',
      href: typeof obj.href === 'string' ? obj.href : '#',
    });
  }

  return sanitized;
}

function sanitizeMenuBlock(candidate: Record<string, unknown>): MenuBlock {
  const fallback = createMenu();
  const rawContent =
    candidate.content && typeof candidate.content === 'object'
      ? (candidate.content as Record<string, unknown>)
      : {};

  const content = { ...fallback.content };
  for (const key of MENU_TEXT_KEYS) {
    if (typeof rawContent[key] === 'string') {
      content[key] = rawContent[key] as string;
    }
  }

  return {
    id: crypto.randomUUID(),
    type: 'menu',
    theme: VALID_MENU_THEMES.includes(candidate.theme as MenuTheme)
      ? (candidate.theme as MenuTheme)
      : fallback.theme,
    align: VALID_MENU_ALIGNS.includes(candidate.align as MenuAlign)
      ? (candidate.align as MenuAlign)
      : fallback.align,
    bordered: typeof candidate.bordered === 'boolean' ? candidate.bordered : fallback.bordered,
    spacing: VALID_SPACINGS.includes(candidate.spacing as Spacing)
      ? (candidate.spacing as Spacing)
      : fallback.spacing,
    logoImage: typeof candidate.logoImage === 'string' ? candidate.logoImage : '',
    content,
    items: sanitizeMenuItems(candidate.items, fallback.items),
    offsets: sanitizeMenuOffsetMap(candidate.offsets),
    sizes: sanitizeMenuSizeMap(candidate.sizes),
    hidden: typeof candidate.hidden === 'boolean' ? candidate.hidden : false,
  };
}

function sanitizeTextColsItems(raw: unknown, fallback: TextColsItem[]): TextColsItem[] {
  if (!Array.isArray(raw) || raw.length === 0) return fallback;
  const sanitized: TextColsItem[] = [];

  for (const item of raw) {
    if (!item || typeof item !== 'object') continue;
    const obj = item as Record<string, unknown>;
    sanitized.push({
      id:
        typeof obj.id === 'string' && obj.id.trim()
          ? obj.id.trim()
          : `tc-${crypto.randomUUID().slice(0, 8)}`,
      title: typeof obj.title === 'string' ? obj.title : '<p>Колонка</p>',
      text: typeof obj.text === 'string' ? obj.text : '',
    });
  }

  return sanitized.length > 0 ? sanitized : fallback;
}

function sanitizeTextColsBlock(candidate: Record<string, unknown>): TextColsBlock {
  const fallback = createTextCols();
  const rawContent =
    candidate.content && typeof candidate.content === 'object'
      ? (candidate.content as Record<string, unknown>)
      : {};

  const content = { ...fallback.content };
  for (const key of TEXT_COLS_TEXT_KEYS) {
    if (typeof rawContent[key] === 'string') {
      content[key] = rawContent[key] as string;
    }
  }

  return {
    id: crypto.randomUUID(),
    type: 'textCols',
    mode: VALID_TEXT_COLS_MODES.includes(candidate.mode as TextColsMode)
      ? (candidate.mode as TextColsMode)
      : fallback.mode,
    numbered: typeof candidate.numbered === 'boolean' ? candidate.numbered : fallback.numbered,
    headAlign: VALID_TEXT_COLS_ALIGNS.includes(candidate.headAlign as TextColsAlign)
      ? (candidate.headAlign as TextColsAlign)
      : fallback.headAlign,
    quoteAlign: VALID_TEXT_COLS_ALIGNS.includes(candidate.quoteAlign as TextColsAlign)
      ? (candidate.quoteAlign as TextColsAlign)
      : fallback.quoteAlign,
    quoteSize: VALID_TEXT_COLS_QUOTE_SIZES.includes(candidate.quoteSize as TextColsQuoteSize)
      ? (candidate.quoteSize as TextColsQuoteSize)
      : fallback.quoteSize,
    theme: VALID_THEMES.includes(candidate.theme as Theme)
      ? (candidate.theme as Theme)
      : fallback.theme,
    spacing: VALID_SPACINGS.includes(candidate.spacing as Spacing)
      ? (candidate.spacing as Spacing)
      : fallback.spacing,
    contentWidth: VALID_TEXT_COLS_WIDTHS.includes(candidate.contentWidth as TextColsContentWidth)
      ? (candidate.contentWidth as TextColsContentWidth)
      : fallback.contentWidth,
    content,
    items: sanitizeTextColsItems(candidate.items, fallback.items),
    offsets: sanitizeTextColsOffsetMap(candidate.offsets),
    sizes: sanitizeTextColsSizeMap(candidate.sizes),
    hidden: typeof candidate.hidden === 'boolean' ? candidate.hidden : false,
  };
}

function sanitizeGalleryItems(raw: unknown, fallback: GalleryItem[]): GalleryItem[] {
  if (!Array.isArray(raw) || raw.length === 0) return fallback;
  const sanitized: GalleryItem[] = [];

  for (const item of raw) {
    if (!item || typeof item !== 'object') continue;
    const obj = item as Record<string, unknown>;
    sanitized.push({
      id:
        typeof obj.id === 'string' && obj.id.trim()
          ? obj.id.trim()
          : `gal-${crypto.randomUUID().slice(0, 8)}`,
      caption: typeof obj.caption === 'string' ? obj.caption : '',
      image: typeof obj.image === 'string' ? obj.image : '',
    });
  }

  return sanitized.length > 0 ? sanitized : fallback;
}

function sanitizeGalleryBlock(candidate: Record<string, unknown>): GalleryBlock {
  const fallback = createGallery();
  const rawContent =
    candidate.content && typeof candidate.content === 'object'
      ? (candidate.content as Record<string, unknown>)
      : {};

  const content = { ...fallback.content };
  for (const key of GALLERY_TEXT_KEYS) {
    if (typeof rawContent[key] === 'string') {
      content[key] = rawContent[key] as string;
    }
  }

  const rawGap =
    typeof candidate.gap === 'number' && Number.isFinite(candidate.gap)
      ? Math.round(candidate.gap)
      : fallback.gap;
  const gap = Math.min(GALLERY_MAX_GAP, Math.max(GALLERY_MIN_GAP, rawGap));

  return {
    id: crypto.randomUUID(),
    type: 'gallery',
    layout: VALID_GALLERY_LAYOUTS.includes(candidate.layout as GalleryLayout)
      ? (candidate.layout as GalleryLayout)
      : fallback.layout,
    columns: VALID_GALLERY_COLUMNS.includes(candidate.columns as GalleryColumns)
      ? (candidate.columns as GalleryColumns)
      : fallback.columns,
    aspect: VALID_GALLERY_ASPECTS.includes(candidate.aspect as GalleryAspect)
      ? (candidate.aspect as GalleryAspect)
      : fallback.aspect,
    gap,
    theme: VALID_THEMES.includes(candidate.theme as Theme)
      ? (candidate.theme as Theme)
      : fallback.theme,
    spacing: VALID_SPACINGS.includes(candidate.spacing as Spacing)
      ? (candidate.spacing as Spacing)
      : fallback.spacing,
    contentWidth: VALID_GALLERY_WIDTHS.includes(candidate.contentWidth as GalleryContentWidth)
      ? (candidate.contentWidth as GalleryContentWidth)
      : fallback.contentWidth,
    content,
    items: sanitizeGalleryItems(candidate.items, fallback.items),
    offsets: sanitizeGalleryOffsetMap(candidate.offsets),
    sizes: sanitizeGallerySizeMap(candidate.sizes),
    hidden: typeof candidate.hidden === 'boolean' ? candidate.hidden : false,
  };
}

function sanitizeTimerBlock(candidate: Record<string, unknown>): TimerBlock {
  const fallback = createTimer();
  const rawContent =
    candidate.content && typeof candidate.content === 'object'
      ? (candidate.content as Record<string, unknown>)
      : {};

  const content = { ...fallback.content };
  for (const key of TIMER_TEXT_KEYS) {
    if (typeof rawContent[key] === 'string') {
      content[key] = rawContent[key] as string;
    }
  }

  const targetDate =
    typeof candidate.targetDate === 'string' && candidate.targetDate.trim()
      ? candidate.targetDate.trim()
      : fallback.targetDate;

  return {
    id: crypto.randomUUID(),
    type: 'timer',
    theme: VALID_TIMER_THEMES.includes(candidate.theme as TimerTheme)
      ? (candidate.theme as TimerTheme)
      : fallback.theme,
    spacing: VALID_SPACINGS.includes(candidate.spacing as Spacing)
      ? (candidate.spacing as Spacing)
      : fallback.spacing,
    targetDate,
    showDays:
      typeof candidate.showDays === 'boolean' ? candidate.showDays : fallback.showDays,
    content,
    offsets: sanitizeTimerOffsetMap(candidate.offsets),
    sizes: sanitizeTimerSizeMap(candidate.sizes),
    hidden: typeof candidate.hidden === 'boolean' ? candidate.hidden : false,
  };
}

function sanitizePricingTablePlans(
  raw: unknown,
  fallback: PricingTablePlan[],
): PricingTablePlan[] {
  if (!Array.isArray(raw) || raw.length === 0) return fallback;
  const result: PricingTablePlan[] = [];
  for (const item of raw) {
    if (!item || typeof item !== 'object') continue;
    const obj = item as Record<string, unknown>;
    result.push({
      id: typeof obj.id === 'string' && obj.id.trim() ? obj.id.trim() : crypto.randomUUID(),
      name: typeof obj.name === 'string' ? obj.name : 'Тариф',
      price: typeof obj.price === 'string' ? obj.price : '',
      period: typeof obj.period === 'string' ? obj.period : '',
      buttonText: typeof obj.buttonText === 'string' ? obj.buttonText : 'Выбрать',
      featured: typeof obj.featured === 'boolean' ? obj.featured : false,
    });
  }
  return result.length > 0 ? result : fallback;
}

function sanitizePricingTableRows(
  raw: unknown,
  planCount: number,
  fallback: PricingTableRow[],
): PricingTableRow[] {
  if (!Array.isArray(raw)) return fallback;
  const result: PricingTableRow[] = [];
  for (const item of raw) {
    if (!item || typeof item !== 'object') continue;
    const obj = item as Record<string, unknown>;
    const rawVals = Array.isArray(obj.values) ? obj.values : [];
    const values = Array.from({ length: Math.max(planCount, 1) }, (_, idx) =>
      typeof rawVals[idx] === 'string' ? (rawVals[idx] as string) : '—',
    );
    result.push({
      id: typeof obj.id === 'string' && obj.id.trim() ? obj.id.trim() : crypto.randomUUID(),
      label: typeof obj.label === 'string' ? obj.label : 'Опция',
      values,
    });
  }
  return result;
}

function sanitizePricingTableBlock(candidate: Record<string, unknown>): PricingTableBlock {
  const fallback = createPricingTable();
  const rawContent =
    candidate.content && typeof candidate.content === 'object'
      ? (candidate.content as Record<string, unknown>)
      : {};

  const content = { ...fallback.content };
  for (const key of PRICING_TABLE_TEXT_KEYS) {
    if (typeof rawContent[key] === 'string') {
      content[key] = rawContent[key] as string;
    }
  }

  const plans = sanitizePricingTablePlans(candidate.plans, fallback.plans);
  const rows = sanitizePricingTableRows(candidate.rows, plans.length, fallback.rows);
  const rawAccent = typeof candidate.accentColor === 'string' ? candidate.accentColor.trim() : '';
  const accentColor = rawAccent && isValidHexColor(rawAccent) ? normalizeHexColor(rawAccent) : '';

  return {
    id: crypto.randomUUID(),
    type: 'pricingTable',
    variant: VALID_PRICING_TABLE_VARIANTS.includes(candidate.variant as PricingTableVariant)
      ? (candidate.variant as PricingTableVariant)
      : fallback.variant,
    theme: VALID_THEMES.includes(candidate.theme as Theme)
      ? (candidate.theme as Theme)
      : fallback.theme,
    spacing: VALID_SPACINGS.includes(candidate.spacing as Spacing)
      ? (candidate.spacing as Spacing)
      : fallback.spacing,
    contentWidth: VALID_PRICING_TABLE_WIDTHS.includes(
      candidate.contentWidth as PricingTableContentWidth,
    )
      ? (candidate.contentWidth as PricingTableContentWidth)
      : fallback.contentWidth,
    accentColor,
    content,
    plans,
    rows,
    offsets: sanitizePricingTableOffsetMap(candidate.offsets),
    sizes: sanitizePricingTableSizeMap(candidate.sizes),
    hidden: typeof candidate.hidden === 'boolean' ? candidate.hidden : false,
  };
}

function sanitizeLogosItems(raw: unknown, fallback: LogosItem[]): LogosItem[] {
  if (!Array.isArray(raw) || raw.length === 0) return fallback;
  const result: LogosItem[] = [];
  for (const item of raw) {
    if (!item || typeof item !== 'object') continue;
    const obj = item as Record<string, unknown>;
    const id =
      typeof obj.id === 'string' && obj.id.trim()
        ? obj.id.trim()
        : `lg-${crypto.randomUUID().slice(0, 8)}`;
    const name = typeof obj.name === 'string' ? obj.name : '';
    const image = typeof obj.image === 'string' ? obj.image : '';
    result.push({ id, name, image });
  }
  return result.length > 0 ? result : fallback;
}

function sanitizeLogosBlock(candidate: Record<string, unknown>): LogosBlock {
  const fallback = createLogos();
  const rawContent =
    candidate.content && typeof candidate.content === 'object'
      ? (candidate.content as Record<string, unknown>)
      : {};
  const content = { ...fallback.content };
  for (const key of LOGOS_TEXT_KEYS) {
    if (typeof rawContent[key] === 'string') {
      content[key] = rawContent[key];
    }
  }

  return {
    id: crypto.randomUUID(),
    type: 'logos',
    layout: VALID_LOGOS_LAYOUTS.includes(candidate.layout as LogosLayout)
      ? (candidate.layout as LogosLayout)
      : fallback.layout,
    theme: VALID_THEMES.includes(candidate.theme as Theme)
      ? (candidate.theme as Theme)
      : fallback.theme,
    grayscale: typeof candidate.grayscale === 'boolean' ? candidate.grayscale : fallback.grayscale,
    spacing: VALID_SPACINGS.includes(candidate.spacing as Spacing)
      ? (candidate.spacing as Spacing)
      : fallback.spacing,
    content,
    items: sanitizeLogosItems(candidate.items, fallback.items),
    offsets: sanitizeLogosOffsetMap(candidate.offsets),
    sizes: sanitizeLogosSizeMap(candidate.sizes),
    hidden: typeof candidate.hidden === 'boolean' ? candidate.hidden : false,
  };
}

function sanitizeMapBlock(candidate: Record<string, unknown>): MapBlock {
  const fallback = createMap();
  const rawContent =
    candidate.content && typeof candidate.content === 'object'
      ? (candidate.content as Record<string, unknown>)
      : {};
  const content = { ...fallback.content };
  for (const key of MAP_TEXT_KEYS) {
    if (typeof rawContent[key] === 'string') {
      content[key] = rawContent[key];
    }
  }

  return {
    id: crypto.randomUUID(),
    type: 'map',
    view: VALID_MAP_VIEWS.includes(candidate.view as MapView)
      ? (candidate.view as MapView)
      : fallback.view,
    height: VALID_MAP_HEIGHTS.includes(candidate.height as MapHeight)
      ? (candidate.height as MapHeight)
      : fallback.height,
    theme: VALID_THEMES.includes(candidate.theme as Theme)
      ? (candidate.theme as Theme)
      : fallback.theme,
    spacing: VALID_SPACINGS.includes(candidate.spacing as Spacing)
      ? (candidate.spacing as Spacing)
      : fallback.spacing,
    embedCode: typeof candidate.embedCode === 'string' ? candidate.embedCode : fallback.embedCode,
    content,
    offsets: sanitizeMapOffsetMap(candidate.offsets),
    sizes: sanitizeMapSizeMap(candidate.sizes),
    hidden: typeof candidate.hidden === 'boolean' ? candidate.hidden : false,
  };
}

const VALID_DIVIDER_LINE_STYLES: readonly DividerLineStyle[] = [
  'solid',
  'dashed',
  'dots',
  'accent',
];
const VALID_DIVIDER_WIDTHS: readonly DividerWidth[] = ['narrow', 'normal', 'wide', 'full'];

function sanitizeDividerBlock(candidate: Record<string, unknown>): DividerBlock {
  const fallback = createDivider();
  const rawColor = typeof candidate.color === 'string' ? candidate.color.trim() : '';
  const color = isValidHexColor(rawColor)
    ? normalizeHexColor(rawColor, fallback.color).toLowerCase()
    : fallback.color;

  return {
    id: crypto.randomUUID(),
    type: 'divider',
    theme: VALID_THEMES.includes(candidate.theme as Theme)
      ? (candidate.theme as Theme)
      : fallback.theme,
    height: clampDividerHeight(candidate.height, fallback.height),
    showLine: typeof candidate.showLine === 'boolean' ? candidate.showLine : fallback.showLine,
    lineStyle: VALID_DIVIDER_LINE_STYLES.includes(candidate.lineStyle as DividerLineStyle)
      ? (candidate.lineStyle as DividerLineStyle)
      : fallback.lineStyle,
    color,
    width: VALID_DIVIDER_WIDTHS.includes(candidate.width as DividerWidth)
      ? (candidate.width as DividerWidth)
      : fallback.width,
    hidden: typeof candidate.hidden === 'boolean' ? candidate.hidden : false,
  };
}

const VALID_POPUP_VARIANTS: readonly PopupVariant[] = ['light', 'dark'];
const VALID_POPUP_TRIGGERS: readonly PopupTrigger[] = ['timer', 'exit', 'immediate'];
const POPUP_TEXT_KEYS: PopupTextId[] = ['title', 'text', 'buttonText', 'note'];

function sanitizePopupBlock(candidate: Record<string, unknown>): PopupBlock {
  const fallback = createPopup();
  const rawContent =
    candidate.content && typeof candidate.content === 'object'
      ? (candidate.content as Record<string, unknown>)
      : {};
  const content: Record<PopupTextId, string> = { ...fallback.content };
  for (const key of POPUP_TEXT_KEYS) {
    if (typeof rawContent[key] === 'string') {
      content[key] = rawContent[key];
    }
  }

  return {
    id: crypto.randomUUID(),
    type: 'popup',
    variant: VALID_POPUP_VARIANTS.includes(candidate.variant as PopupVariant)
      ? (candidate.variant as PopupVariant)
      : fallback.variant,
    theme: VALID_THEMES.includes(candidate.theme as Theme)
      ? (candidate.theme as Theme)
      : fallback.theme,
    trigger: VALID_POPUP_TRIGGERS.includes(candidate.trigger as PopupTrigger)
      ? (candidate.trigger as PopupTrigger)
      : fallback.trigger,
    delaySec: clampPopupDelay(candidate.delaySec, fallback.delaySec),
    placeholder:
      typeof candidate.placeholder === 'string' ? candidate.placeholder : fallback.placeholder,
    image: typeof candidate.image === 'string' ? candidate.image : fallback.image,
    content,
    hidden: typeof candidate.hidden === 'boolean' ? candidate.hidden : false,
  };
}

const VALID_TEXT_PHOTO_LAYOUTS: readonly TextPhotoLayout[] = ['right', 'left', 'top'];
const VALID_TEXT_PHOTO_WIDTHS: readonly TextPhotoContentWidth[] = [
  'narrow',
  'normal',
  'wide',
  'full',
];
const TEXT_PHOTO_TEXT_KEYS: TextPhotoTextId[] = ['eyebrow', 'title', 'description', 'buttonText'];

function sanitizeTextPhotoBlock(candidate: Record<string, unknown>): TextPhotoBlock {
  const fallback = createTextPhoto();
  const rawContent =
    candidate.content && typeof candidate.content === 'object'
      ? (candidate.content as Record<string, unknown>)
      : {};
  const content: Record<TextPhotoTextId, string> = { ...fallback.content };
  for (const key of TEXT_PHOTO_TEXT_KEYS) {
    if (typeof rawContent[key] === 'string') {
      content[key] = rawContent[key];
    }
  }

  let facts: TextPhotoFact[] = fallback.facts;
  if (Array.isArray(candidate.facts)) {
    const parsed: TextPhotoFact[] = [];
    for (const rawFact of candidate.facts) {
      if (!rawFact || typeof rawFact !== 'object') continue;
      const obj = rawFact as Record<string, unknown>;
      parsed.push({
        id:
          typeof obj.id === 'string' && obj.id.trim()
            ? obj.id.trim()
            : `tp-fact-${crypto.randomUUID().slice(0, 8)}`,
        value: typeof obj.value === 'string' ? obj.value : '<p>0</p>',
        label: typeof obj.label === 'string' ? obj.label : '<p>факт</p>',
      });
    }
    facts = parsed;
  }

  const rawAccent = typeof candidate.accentColor === 'string' ? candidate.accentColor.trim() : '';
  const accentColor =
    rawAccent && isValidHexColor(rawAccent) ? normalizeHexColor(rawAccent) : '';

  return {
    id: crypto.randomUUID(),
    type: 'textPhoto',
    layout: VALID_TEXT_PHOTO_LAYOUTS.includes(candidate.layout as TextPhotoLayout)
      ? (candidate.layout as TextPhotoLayout)
      : fallback.layout,
    theme: VALID_THEMES.includes(candidate.theme as Theme)
      ? (candidate.theme as Theme)
      : fallback.theme,
    spacing: VALID_SPACINGS.includes(candidate.spacing as Spacing)
      ? (candidate.spacing as Spacing)
      : fallback.spacing,
    contentWidth: VALID_TEXT_PHOTO_WIDTHS.includes(candidate.contentWidth as TextPhotoContentWidth)
      ? (candidate.contentWidth as TextPhotoContentWidth)
      : fallback.contentWidth,
    accentColor,
    image: typeof candidate.image === 'string' ? candidate.image : fallback.image,
    imagePlaceholder:
      typeof candidate.imagePlaceholder === 'string'
        ? candidate.imagePlaceholder
        : fallback.imagePlaceholder,
    content,
    facts,
    offsets: sanitizeTextPhotoOffsetMap(candidate.offsets),
    sizes: sanitizeTextPhotoSizeMap(candidate.sizes),
    hidden: typeof candidate.hidden === 'boolean' ? candidate.hidden : false,
  };
}

const VALID_ZIGZAG_LAYOUTS: readonly ZigzagLayout[] = ['zigzag', 'left', 'right', 'compact'];
const VALID_ZIGZAG_WIDTHS: readonly ZigzagContentWidth[] = [
  'narrow',
  'normal',
  'wide',
  'full',
];
const ZIGZAG_TEXT_KEYS: ZigzagTextId[] = ['title', 'subtitle'];

function sanitizeZigzagBlock(candidate: Record<string, unknown>): ZigzagBlock {
  const fallback = createZigzag();
  const rawContent =
    candidate.content && typeof candidate.content === 'object'
      ? (candidate.content as Record<string, unknown>)
      : {};
  const content: Record<ZigzagTextId, string> = { ...fallback.content };
  for (const key of ZIGZAG_TEXT_KEYS) {
    if (typeof rawContent[key] === 'string') {
      content[key] = rawContent[key];
    }
  }

  let items: ZigzagItem[] = fallback.items;
  if (Array.isArray(candidate.items)) {
    const parsed: ZigzagItem[] = [];
    for (const rawItem of candidate.items) {
      if (!rawItem || typeof rawItem !== 'object') continue;
      const obj = rawItem as Record<string, unknown>;
      parsed.push({
        id:
          typeof obj.id === 'string' && obj.id.trim()
            ? obj.id.trim()
            : `zz-item-${crypto.randomUUID().slice(0, 8)}`,
        title: typeof obj.title === 'string' ? obj.title : '<p>Пункт</p>',
        text: typeof obj.text === 'string' ? obj.text : '<p></p>',
        image: typeof obj.image === 'string' ? obj.image : '',
        imagePlaceholder:
          typeof obj.imagePlaceholder === 'string' ? obj.imagePlaceholder : 'фото',
      });
    }
    items = parsed;
  }

  const rawAccent = typeof candidate.accentColor === 'string' ? candidate.accentColor.trim() : '';
  const accentColor =
    rawAccent && isValidHexColor(rawAccent) ? normalizeHexColor(rawAccent) : '';

  return {
    id: crypto.randomUUID(),
    type: 'zigzag',
    layout: VALID_ZIGZAG_LAYOUTS.includes(candidate.layout as ZigzagLayout)
      ? (candidate.layout as ZigzagLayout)
      : fallback.layout,
    theme: VALID_THEMES.includes(candidate.theme as Theme)
      ? (candidate.theme as Theme)
      : fallback.theme,
    spacing: VALID_SPACINGS.includes(candidate.spacing as Spacing)
      ? (candidate.spacing as Spacing)
      : fallback.spacing,
    contentWidth: VALID_ZIGZAG_WIDTHS.includes(candidate.contentWidth as ZigzagContentWidth)
      ? (candidate.contentWidth as ZigzagContentWidth)
      : fallback.contentWidth,
    accentColor,
    content,
    items,
    offsets: sanitizeZigzagOffsetMap(candidate.offsets),
    sizes: sanitizeZigzagSizeMap(candidate.sizes),
    hidden: typeof candidate.hidden === 'boolean' ? candidate.hidden : false,
  };
}

const VALID_CARDS_GRID_LAYOUTS: readonly CardsGridLayout[] = ['icon', 'image', 'tint'];
const VALID_CARDS_GRID_COLUMNS: readonly CardsGridColumns[] = [2, 3, 4];
const VALID_CARDS_GRID_WIDTHS: readonly CardsGridContentWidth[] = [
  'narrow',
  'normal',
  'wide',
  'full',
];
const CARDS_GRID_TEXT_KEYS: CardsGridTextId[] = ['title', 'subtitle'];

function sanitizeCardsGridBlock(candidate: Record<string, unknown>): CardsGridBlock {
  const fallback = createCardsGrid();
  const rawContent =
    candidate.content && typeof candidate.content === 'object'
      ? (candidate.content as Record<string, unknown>)
      : {};
  const content: Record<CardsGridTextId, string> = { ...fallback.content };
  for (const key of CARDS_GRID_TEXT_KEYS) {
    if (typeof rawContent[key] === 'string') {
      content[key] = rawContent[key];
    }
  }

  let items: CardsGridItem[] = fallback.items;
  if (Array.isArray(candidate.items)) {
    const parsed: CardsGridItem[] = [];
    for (const rawItem of candidate.items) {
      if (!rawItem || typeof rawItem !== 'object') continue;
      const obj = rawItem as Record<string, unknown>;
      parsed.push({
        id:
          typeof obj.id === 'string' && obj.id.trim()
            ? obj.id.trim()
            : `cg-card-${crypto.randomUUID().slice(0, 8)}`,
        title: typeof obj.title === 'string' ? obj.title : '<p>Карточка</p>',
        text: typeof obj.text === 'string' ? obj.text : '<p></p>',
        icon: typeof obj.icon === 'string' ? obj.icon : 'bolt',
        image: typeof obj.image === 'string' ? obj.image : '',
      });
    }
    items = parsed;
  }

  const rawAccent = typeof candidate.accentColor === 'string' ? candidate.accentColor.trim() : '';
  const accentColor =
    rawAccent && isValidHexColor(rawAccent) ? normalizeHexColor(rawAccent) : '';

  return {
    id: crypto.randomUUID(),
    type: 'cardsGrid',
    layout: VALID_CARDS_GRID_LAYOUTS.includes(candidate.layout as CardsGridLayout)
      ? (candidate.layout as CardsGridLayout)
      : fallback.layout,
    columns: VALID_CARDS_GRID_COLUMNS.includes(candidate.columns as CardsGridColumns)
      ? (candidate.columns as CardsGridColumns)
      : fallback.columns,
    theme: VALID_THEMES.includes(candidate.theme as Theme)
      ? (candidate.theme as Theme)
      : fallback.theme,
    spacing: VALID_SPACINGS.includes(candidate.spacing as Spacing)
      ? (candidate.spacing as Spacing)
      : fallback.spacing,
    contentWidth: VALID_CARDS_GRID_WIDTHS.includes(
      candidate.contentWidth as CardsGridContentWidth,
    )
      ? (candidate.contentWidth as CardsGridContentWidth)
      : fallback.contentWidth,
    accentColor,
    content,
    items,
    offsets: sanitizeCardsGridOffsetMap(candidate.offsets),
    sizes: sanitizeCardsGridSizeMap(candidate.sizes),
    hidden: typeof candidate.hidden === 'boolean' ? candidate.hidden : false,
  };
}

const VALID_TABS_LAYOUTS: readonly TabsLayout[] = ['top', 'side', 'pills'];
const VALID_TABS_WIDTHS: readonly TabsContentWidth[] = [
  'narrow',
  'normal',
  'wide',
  'full',
];
const TABS_TEXT_KEYS: TabsTextId[] = ['title'];

function sanitizeTabsBlock(candidate: Record<string, unknown>): TabsBlock {
  const fallback = createTabs();
  const rawContent =
    candidate.content && typeof candidate.content === 'object'
      ? (candidate.content as Record<string, unknown>)
      : {};
  const content: Record<TabsTextId, string> = { ...fallback.content };
  for (const key of TABS_TEXT_KEYS) {
    if (typeof rawContent[key] === 'string') {
      content[key] = rawContent[key];
    }
  }

  let items: TabsItem[] = fallback.items;
  if (Array.isArray(candidate.items)) {
    const parsed: TabsItem[] = [];
    for (const rawItem of candidate.items) {
      if (!rawItem || typeof rawItem !== 'object') continue;
      const obj = rawItem as Record<string, unknown>;
      parsed.push({
        id:
          typeof obj.id === 'string' && obj.id.trim()
            ? obj.id.trim()
            : `tb-item-${crypto.randomUUID().slice(0, 8)}`,
        label: typeof obj.label === 'string' ? obj.label : 'Вкладка',
        title: typeof obj.title === 'string' ? obj.title : '<p>Заголовок</p>',
        text: typeof obj.text === 'string' ? obj.text : '<p></p>',
        image: typeof obj.image === 'string' ? obj.image : '',
        imagePlaceholder:
          typeof obj.imagePlaceholder === 'string' ? obj.imagePlaceholder : 'иллюстрация',
      });
    }
    if (parsed.length > 0) {
      items = parsed;
    }
  }

  const rawAccent = typeof candidate.accentColor === 'string' ? candidate.accentColor.trim() : '';
  const accentColor =
    rawAccent && isValidHexColor(rawAccent) ? normalizeHexColor(rawAccent) : '';

  return {
    id: crypto.randomUUID(),
    type: 'tabs',
    layout: VALID_TABS_LAYOUTS.includes(candidate.layout as TabsLayout)
      ? (candidate.layout as TabsLayout)
      : fallback.layout,
    theme: VALID_THEMES.includes(candidate.theme as Theme)
      ? (candidate.theme as Theme)
      : fallback.theme,
    spacing: VALID_SPACINGS.includes(candidate.spacing as Spacing)
      ? (candidate.spacing as Spacing)
      : fallback.spacing,
    contentWidth: VALID_TABS_WIDTHS.includes(candidate.contentWidth as TabsContentWidth)
      ? (candidate.contentWidth as TabsContentWidth)
      : fallback.contentWidth,
    showImage: typeof candidate.showImage === 'boolean' ? candidate.showImage : fallback.showImage,
    accentColor,
    content,
    items,
    offsets: sanitizeTabsOffsetMap(candidate.offsets),
    sizes: sanitizeTabsSizeMap(candidate.sizes),
    hidden: typeof candidate.hidden === 'boolean' ? candidate.hidden : false,
  };
}

const VALID_CHECKLIST_LAYOUTS: readonly ChecklistLayout[] = ['plain', 'card'];
const VALID_CHECKLIST_COLUMNS: readonly ChecklistColumns[] = [1, 2, 3];
const VALID_CHECKLIST_WIDTHS: readonly ChecklistContentWidth[] = [
  'narrow',
  'normal',
  'wide',
  'full',
];
const CHECKLIST_TEXT_KEYS: ChecklistTextId[] = ['title', 'subtitle'];

function sanitizeChecklistBlock(candidate: Record<string, unknown>): ChecklistBlock {
  const fallback = createChecklist();
  const rawContent =
    candidate.content && typeof candidate.content === 'object'
      ? (candidate.content as Record<string, unknown>)
      : {};
  const content: Record<ChecklistTextId, string> = { ...fallback.content };
  for (const key of CHECKLIST_TEXT_KEYS) {
    if (typeof rawContent[key] === 'string') {
      content[key] = rawContent[key];
    }
  }

  let items: ChecklistItem[] = fallback.items;
  if (Array.isArray(candidate.items)) {
    const parsed: ChecklistItem[] = [];
    for (const rawItem of candidate.items) {
      if (!rawItem || typeof rawItem !== 'object') continue;
      const obj = rawItem as Record<string, unknown>;
      parsed.push({
        id:
          typeof obj.id === 'string' && obj.id.trim()
            ? obj.id.trim()
            : `cl-item-${crypto.randomUUID().slice(0, 8)}`,
        text: typeof obj.text === 'string' ? obj.text : '<p></p>',
      });
    }
    if (parsed.length > 0) {
      items = parsed;
    }
  }

  const rawAccent = typeof candidate.accentColor === 'string' ? candidate.accentColor.trim() : '';
  const accentColor =
    rawAccent && isValidHexColor(rawAccent) ? normalizeHexColor(rawAccent) : '';

  const rawColumns = Number(candidate.columns);
  const columns = VALID_CHECKLIST_COLUMNS.includes(rawColumns as ChecklistColumns)
    ? (rawColumns as ChecklistColumns)
    : fallback.columns;

  return {
    id: crypto.randomUUID(),
    type: 'checklist',
    layout: VALID_CHECKLIST_LAYOUTS.includes(candidate.layout as ChecklistLayout)
      ? (candidate.layout as ChecklistLayout)
      : fallback.layout,
    columns,
    theme: VALID_THEMES.includes(candidate.theme as Theme)
      ? (candidate.theme as Theme)
      : fallback.theme,
    spacing: VALID_SPACINGS.includes(candidate.spacing as Spacing)
      ? (candidate.spacing as Spacing)
      : fallback.spacing,
    contentWidth: VALID_CHECKLIST_WIDTHS.includes(
      candidate.contentWidth as ChecklistContentWidth,
    )
      ? (candidate.contentWidth as ChecklistContentWidth)
      : fallback.contentWidth,
    accentColor,
    content,
    items,
    offsets: sanitizeChecklistOffsetMap(candidate.offsets),
    sizes: sanitizeChecklistSizeMap(candidate.sizes),
    hidden: typeof candidate.hidden === 'boolean' ? candidate.hidden : false,
  };
}

const VALID_AUDIENCE_LAYOUTS: readonly AudienceLayout[] = ['cards', 'photo', 'list'];
const VALID_AUDIENCE_WIDTHS: readonly AudienceContentWidth[] = [
  'narrow',
  'normal',
  'wide',
  'full',
];
const AUDIENCE_TEXT_KEYS: AudienceTextId[] = ['title', 'subtitle'];

function sanitizeAudienceBlock(candidate: Record<string, unknown>): AudienceBlock {
  const fallback = createAudience();
  const rawContent =
    candidate.content && typeof candidate.content === 'object'
      ? (candidate.content as Record<string, unknown>)
      : {};
  const content: Record<AudienceTextId, string> = { ...fallback.content };
  for (const key of AUDIENCE_TEXT_KEYS) {
    if (typeof rawContent[key] === 'string') {
      content[key] = rawContent[key];
    }
  }

  let items: AudienceItem[] = fallback.items;
  if (Array.isArray(candidate.items)) {
    const parsed: AudienceItem[] = [];
    for (const rawItem of candidate.items) {
      if (!rawItem || typeof rawItem !== 'object') continue;
      const obj = rawItem as Record<string, unknown>;
      parsed.push({
        id:
          typeof obj.id === 'string' && obj.id.trim()
            ? obj.id.trim()
            : `au-item-${crypto.randomUUID().slice(0, 8)}`,
        tag: typeof obj.tag === 'string' ? obj.tag : '<p></p>',
        title: typeof obj.title === 'string' ? obj.title : '<p></p>',
        text: typeof obj.text === 'string' ? obj.text : '<p></p>',
        image: typeof obj.image === 'string' ? obj.image : '',
      });
    }
    if (parsed.length > 0) {
      items = parsed;
    }
  }

  const rawAccent = typeof candidate.accentColor === 'string' ? candidate.accentColor.trim() : '';
  const accentColor =
    rawAccent && isValidHexColor(rawAccent) ? normalizeHexColor(rawAccent) : '';

  return {
    id: crypto.randomUUID(),
    type: 'audience',
    layout: VALID_AUDIENCE_LAYOUTS.includes(candidate.layout as AudienceLayout)
      ? (candidate.layout as AudienceLayout)
      : fallback.layout,
    theme: VALID_THEMES.includes(candidate.theme as Theme)
      ? (candidate.theme as Theme)
      : fallback.theme,
    spacing: VALID_SPACINGS.includes(candidate.spacing as Spacing)
      ? (candidate.spacing as Spacing)
      : fallback.spacing,
    contentWidth: VALID_AUDIENCE_WIDTHS.includes(
      candidate.contentWidth as AudienceContentWidth,
    )
      ? (candidate.contentWidth as AudienceContentWidth)
      : fallback.contentWidth,
    accentColor,
    content,
    items,
    offsets: sanitizeAudienceOffsetMap(candidate.offsets),
    sizes: sanitizeAudienceSizeMap(candidate.sizes),
    hidden: typeof candidate.hidden === 'boolean' ? candidate.hidden : false,
  };
}

const VALID_AUTHOR_LAYOUTS: readonly AuthorLayout[] = ['left', 'right', 'center'];
const VALID_AUTHOR_WIDTHS: readonly AuthorContentWidth[] = [
  'narrow',
  'normal',
  'wide',
  'full',
];
const AUTHOR_TEXT_KEYS: AuthorTextId[] = ['eyebrow', 'name', 'role', 'bio', 'buttonText'];

function sanitizeAuthorBlock(candidate: Record<string, unknown>): AuthorBlock {
  const fallback = createAuthor();
  const rawContent =
    candidate.content && typeof candidate.content === 'object'
      ? (candidate.content as Record<string, unknown>)
      : {};
  const content: Record<AuthorTextId, string> = { ...fallback.content };
  for (const key of AUTHOR_TEXT_KEYS) {
    if (typeof rawContent[key] === 'string') {
      content[key] = rawContent[key];
    }
  }

  let achievements: AuthorAchievement[] = fallback.achievements;
  if (Array.isArray(candidate.achievements)) {
    const parsed: AuthorAchievement[] = [];
    for (const rawItem of candidate.achievements) {
      if (!rawItem || typeof rawItem !== 'object') continue;
      const obj = rawItem as Record<string, unknown>;
      parsed.push({
        id:
          typeof obj.id === 'string' && obj.id.trim()
            ? obj.id.trim()
            : `ax-ach-${crypto.randomUUID().slice(0, 8)}`,
        value: typeof obj.value === 'string' ? obj.value : '<p></p>',
        label: typeof obj.label === 'string' ? obj.label : '<p></p>',
      });
    }
    achievements = parsed;
  }

  const rawAccent = typeof candidate.accentColor === 'string' ? candidate.accentColor.trim() : '';
  const accentColor =
    rawAccent && isValidHexColor(rawAccent) ? normalizeHexColor(rawAccent) : '';

  return {
    id: crypto.randomUUID(),
    type: 'author',
    layout: VALID_AUTHOR_LAYOUTS.includes(candidate.layout as AuthorLayout)
      ? (candidate.layout as AuthorLayout)
      : fallback.layout,
    theme: VALID_THEMES.includes(candidate.theme as Theme)
      ? (candidate.theme as Theme)
      : fallback.theme,
    spacing: VALID_SPACINGS.includes(candidate.spacing as Spacing)
      ? (candidate.spacing as Spacing)
      : fallback.spacing,
    contentWidth: VALID_AUTHOR_WIDTHS.includes(candidate.contentWidth as AuthorContentWidth)
      ? (candidate.contentWidth as AuthorContentWidth)
      : fallback.contentWidth,
    accentColor,
    image: typeof candidate.image === 'string' ? candidate.image : '',
    content,
    achievements,
    offsets: sanitizeAuthorOffsetMap(candidate.offsets),
    sizes: sanitizeAuthorSizeMap(candidate.sizes),
    hidden: typeof candidate.hidden === 'boolean' ? candidate.hidden : false,
  };
}

const VALID_SCHEDULE_LAYOUTS: readonly ScheduleLayout[] = ['timeline', 'table', 'cards'];
const VALID_SCHEDULE_WIDTHS: readonly ScheduleContentWidth[] = [
  'narrow',
  'normal',
  'wide',
  'full',
];
const SCHEDULE_TEXT_KEYS: ScheduleTextId[] = ['title', 'subtitle'];

function sanitizeScheduleBlock(candidate: Record<string, unknown>): ScheduleBlock {
  const fallback = createSchedule();
  const rawContent =
    candidate.content && typeof candidate.content === 'object'
      ? (candidate.content as Record<string, unknown>)
      : {};
  const content: Record<ScheduleTextId, string> = { ...fallback.content };
  for (const key of SCHEDULE_TEXT_KEYS) {
    if (typeof rawContent[key] === 'string') {
      content[key] = rawContent[key];
    }
  }

  let items: ScheduleItem[] = fallback.items;
  if (Array.isArray(candidate.items)) {
    const parsed: ScheduleItem[] = [];
    for (const rawItem of candidate.items) {
      if (!rawItem || typeof rawItem !== 'object') continue;
      const obj = rawItem as Record<string, unknown>;
      parsed.push({
        id:
          typeof obj.id === 'string' && obj.id.trim()
            ? obj.id.trim()
            : `sc-item-${crypto.randomUUID().slice(0, 8)}`,
        time: typeof obj.time === 'string' ? obj.time : '<p></p>',
        title: typeof obj.title === 'string' ? obj.title : '<p></p>',
        description: typeof obj.description === 'string' ? obj.description : '',
        tag: typeof obj.tag === 'string' ? obj.tag : '',
      });
    }
    if (parsed.length > 0) {
      items = parsed;
    }
  }

  const rawAccent = typeof candidate.accentColor === 'string' ? candidate.accentColor.trim() : '';
  const accentColor =
    rawAccent && isValidHexColor(rawAccent) ? normalizeHexColor(rawAccent) : '';

  return {
    id: crypto.randomUUID(),
    type: 'schedule',
    layout: VALID_SCHEDULE_LAYOUTS.includes(candidate.layout as ScheduleLayout)
      ? (candidate.layout as ScheduleLayout)
      : fallback.layout,
    theme: VALID_THEMES.includes(candidate.theme as Theme)
      ? (candidate.theme as Theme)
      : fallback.theme,
    spacing: VALID_SPACINGS.includes(candidate.spacing as Spacing)
      ? (candidate.spacing as Spacing)
      : fallback.spacing,
    contentWidth: VALID_SCHEDULE_WIDTHS.includes(
      candidate.contentWidth as ScheduleContentWidth,
    )
      ? (candidate.contentWidth as ScheduleContentWidth)
      : fallback.contentWidth,
    accentColor,
    content,
    items,
    offsets: sanitizeScheduleOffsetMap(candidate.offsets),
    sizes: sanitizeScheduleSizeMap(candidate.sizes),
    hidden: typeof candidate.hidden === 'boolean' ? candidate.hidden : false,
  };
}

const VALID_BEFORE_AFTER_LAYOUTS: readonly BeforeAfterLayout[] = ['columns', 'rows'];
const VALID_BEFORE_AFTER_WIDTHS: readonly BeforeAfterContentWidth[] = [
  'narrow',
  'normal',
  'wide',
  'full',
];
const BEFORE_AFTER_TEXT_KEYS: BeforeAfterTextId[] = [
  'title',
  'subtitle',
  'leftTitle',
  'rightTitle',
];

function sanitizeBeforeAfterItemList(
  rawList: unknown,
  side: 'left' | 'right',
  fallback: BeforeAfterItem[],
): BeforeAfterItem[] {
  if (!Array.isArray(rawList)) return fallback;
  const parsed: BeforeAfterItem[] = [];
  for (const rawItem of rawList) {
    if (!rawItem || typeof rawItem !== 'object') continue;
    const obj = rawItem as Record<string, unknown>;
    parsed.push({
      id:
        typeof obj.id === 'string' && obj.id.trim()
          ? obj.id.trim()
          : `ba-${side}-${crypto.randomUUID().slice(0, 8)}`,
      text: typeof obj.text === 'string' ? obj.text : '<p></p>',
    });
  }
  return parsed.length > 0 ? parsed : fallback;
}

function sanitizeBeforeAfterBlock(candidate: Record<string, unknown>): BeforeAfterBlock {
  const fallback = createBeforeAfter();
  const rawContent =
    candidate.content && typeof candidate.content === 'object'
      ? (candidate.content as Record<string, unknown>)
      : {};
  const content: Record<BeforeAfterTextId, string> = { ...fallback.content };
  for (const key of BEFORE_AFTER_TEXT_KEYS) {
    if (typeof rawContent[key] === 'string') {
      content[key] = rawContent[key];
    }
  }

  const leftItems = sanitizeBeforeAfterItemList(
    candidate.leftItems,
    'left',
    fallback.leftItems,
  );
  const rightItems = sanitizeBeforeAfterItemList(
    candidate.rightItems,
    'right',
    fallback.rightItems,
  );

  const rawAccent = typeof candidate.accentColor === 'string' ? candidate.accentColor.trim() : '';
  const accentColor =
    rawAccent && isValidHexColor(rawAccent) ? normalizeHexColor(rawAccent) : '';

  return {
    id: crypto.randomUUID(),
    type: 'beforeAfter',
    layout: VALID_BEFORE_AFTER_LAYOUTS.includes(candidate.layout as BeforeAfterLayout)
      ? (candidate.layout as BeforeAfterLayout)
      : fallback.layout,
    theme: VALID_THEMES.includes(candidate.theme as Theme)
      ? (candidate.theme as Theme)
      : fallback.theme,
    spacing: VALID_SPACINGS.includes(candidate.spacing as Spacing)
      ? (candidate.spacing as Spacing)
      : fallback.spacing,
    contentWidth: VALID_BEFORE_AFTER_WIDTHS.includes(
      candidate.contentWidth as BeforeAfterContentWidth,
    )
      ? (candidate.contentWidth as BeforeAfterContentWidth)
      : fallback.contentWidth,
    accentColor,
    content,
    leftItems,
    rightItems,
    offsets: sanitizeBeforeAfterOffsetMap(candidate.offsets),
    sizes: sanitizeBeforeAfterSizeMap(candidate.sizes),
    hidden: typeof candidate.hidden === 'boolean' ? candidate.hidden : false,
  };
}

const VALID_BONUSES_LAYOUTS: readonly BonusesLayout[] = ['cards', 'total'];
const VALID_BONUSES_WIDTHS: readonly BonusesContentWidth[] = [
  'narrow',
  'normal',
  'wide',
  'full',
];
const BONUSES_TEXT_KEYS: BonusesTextId[] = ['title', 'subtitle', 'totalLabel', 'totalSum'];

function sanitizeBonusesBlock(candidate: Record<string, unknown>): BonusesBlock {
  const fallback = createBonuses();
  const rawContent =
    candidate.content && typeof candidate.content === 'object'
      ? (candidate.content as Record<string, unknown>)
      : {};
  const content: Record<BonusesTextId, string> = { ...fallback.content };
  for (const key of BONUSES_TEXT_KEYS) {
    if (typeof rawContent[key] === 'string') {
      content[key] = rawContent[key];
    }
  }

  let items: BonusItem[] = fallback.items;
  if (Array.isArray(candidate.items)) {
    const parsed: BonusItem[] = [];
    for (const rawItem of candidate.items) {
      if (!rawItem || typeof rawItem !== 'object') continue;
      const obj = rawItem as Record<string, unknown>;
      parsed.push({
        id:
          typeof obj.id === 'string' && obj.id.trim()
            ? obj.id.trim()
            : `bn-${crypto.randomUUID().slice(0, 8)}`,
        title: typeof obj.title === 'string' ? obj.title : '<p></p>',
        description: typeof obj.description === 'string' ? obj.description : '',
        value: typeof obj.value === 'string' ? obj.value : '',
      });
    }
    if (parsed.length > 0) items = parsed;
  }

  const rawAccent = typeof candidate.accentColor === 'string' ? candidate.accentColor.trim() : '';
  const accentColor =
    rawAccent && isValidHexColor(rawAccent) ? normalizeHexColor(rawAccent) : '';

  return {
    id: crypto.randomUUID(),
    type: 'bonuses',
    layout: VALID_BONUSES_LAYOUTS.includes(candidate.layout as BonusesLayout)
      ? (candidate.layout as BonusesLayout)
      : fallback.layout,
    theme: VALID_THEMES.includes(candidate.theme as Theme)
      ? (candidate.theme as Theme)
      : fallback.theme,
    spacing: VALID_SPACINGS.includes(candidate.spacing as Spacing)
      ? (candidate.spacing as Spacing)
      : fallback.spacing,
    contentWidth: VALID_BONUSES_WIDTHS.includes(candidate.contentWidth as BonusesContentWidth)
      ? (candidate.contentWidth as BonusesContentWidth)
      : fallback.contentWidth,
    accentColor,
    content,
    items,
    offsets: sanitizeBonusesOffsetMap(candidate.offsets),
    sizes: sanitizeBonusesSizeMap(candidate.sizes),
    hidden: typeof candidate.hidden === 'boolean' ? candidate.hidden : false,
  };
}

const VALID_CERTIFICATE_LAYOUTS: readonly CertificateLayout[] = ['right', 'left', 'center'];
const VALID_CERTIFICATE_WIDTHS: readonly CertificateContentWidth[] = [
  'narrow',
  'normal',
  'wide',
  'full',
];
const CERTIFICATE_TEXT_KEYS: CertificateTextId[] = ['eyebrow', 'title', 'description'];

function sanitizeCertificateBlock(candidate: Record<string, unknown>): CertificateBlock {
  const fallback = createCertificate();
  const rawContent =
    candidate.content && typeof candidate.content === 'object'
      ? (candidate.content as Record<string, unknown>)
      : {};
  const content: Record<CertificateTextId, string> = { ...fallback.content };
  for (const key of CERTIFICATE_TEXT_KEYS) {
    if (typeof rawContent[key] === 'string') {
      content[key] = rawContent[key];
    }
  }

  let points: CertificatePoint[] = fallback.points;
  if (Array.isArray(candidate.points)) {
    const parsed: CertificatePoint[] = [];
    for (const rawPoint of candidate.points) {
      if (!rawPoint || typeof rawPoint !== 'object') continue;
      const obj = rawPoint as Record<string, unknown>;
      parsed.push({
        id:
          typeof obj.id === 'string' && obj.id.trim()
            ? obj.id.trim()
            : `ce-pt-${crypto.randomUUID().slice(0, 8)}`,
        text: typeof obj.text === 'string' ? obj.text : '<p></p>',
      });
    }
    points = parsed;
  }

  const rawAccent = typeof candidate.accentColor === 'string' ? candidate.accentColor.trim() : '';
  const accentColor =
    rawAccent && isValidHexColor(rawAccent) ? normalizeHexColor(rawAccent) : '';

  return {
    id: crypto.randomUUID(),
    type: 'certificate',
    layout: VALID_CERTIFICATE_LAYOUTS.includes(candidate.layout as CertificateLayout)
      ? (candidate.layout as CertificateLayout)
      : fallback.layout,
    theme: VALID_THEMES.includes(candidate.theme as Theme)
      ? (candidate.theme as Theme)
      : fallback.theme,
    spacing: VALID_SPACINGS.includes(candidate.spacing as Spacing)
      ? (candidate.spacing as Spacing)
      : fallback.spacing,
    contentWidth: VALID_CERTIFICATE_WIDTHS.includes(
      candidate.contentWidth as CertificateContentWidth,
    )
      ? (candidate.contentWidth as CertificateContentWidth)
      : fallback.contentWidth,
    accentColor,
    image: typeof candidate.image === 'string' ? candidate.image : '',
    imagePlaceholder:
      typeof candidate.imagePlaceholder === 'string'
        ? candidate.imagePlaceholder
        : fallback.imagePlaceholder,
    content,
    points,
    offsets: sanitizeCertificateOffsetMap(candidate.offsets),
    sizes: sanitizeCertificateSizeMap(candidate.sizes),
    hidden: typeof candidate.hidden === 'boolean' ? candidate.hidden : false,
  };
}

const VALID_SUBSCRIBE_LAYOUTS: readonly SubscribeLayout[] = ['band', 'card'];
const VALID_SUBSCRIBE_WIDTHS: readonly SubscribeContentWidth[] = [
  'narrow',
  'normal',
  'wide',
  'full',
];
const SUBSCRIBE_TEXT_KEYS: SubscribeTextId[] = ['title', 'description', 'buttonText', 'note'];

function sanitizeSubscribeBlock(candidate: Record<string, unknown>): SubscribeBlock {
  const fallback = createSubscribe();
  const rawContent =
    candidate.content && typeof candidate.content === 'object'
      ? (candidate.content as Record<string, unknown>)
      : {};
  const content: Record<SubscribeTextId, string> = { ...fallback.content };
  for (const key of SUBSCRIBE_TEXT_KEYS) {
    if (typeof rawContent[key] === 'string') {
      content[key] = rawContent[key];
    }
  }

  const rawAccent = typeof candidate.accentColor === 'string' ? candidate.accentColor.trim() : '';
  const accentColor =
    rawAccent && isValidHexColor(rawAccent) ? normalizeHexColor(rawAccent) : '';

  return {
    id: crypto.randomUUID(),
    type: 'subscribe',
    layout: VALID_SUBSCRIBE_LAYOUTS.includes(candidate.layout as SubscribeLayout)
      ? (candidate.layout as SubscribeLayout)
      : fallback.layout,
    theme: VALID_THEMES.includes(candidate.theme as Theme)
      ? (candidate.theme as Theme)
      : fallback.theme,
    spacing: VALID_SPACINGS.includes(candidate.spacing as Spacing)
      ? (candidate.spacing as Spacing)
      : fallback.spacing,
    contentWidth: VALID_SUBSCRIBE_WIDTHS.includes(
      candidate.contentWidth as SubscribeContentWidth,
    )
      ? (candidate.contentWidth as SubscribeContentWidth)
      : fallback.contentWidth,
    accentColor,
    placeholder:
      typeof candidate.placeholder === 'string' ? candidate.placeholder : fallback.placeholder,
    content,
    offsets: sanitizeSubscribeOffsetMap(candidate.offsets),
    sizes: sanitizeSubscribeSizeMap(candidate.sizes),
    hidden: typeof candidate.hidden === 'boolean' ? candidate.hidden : false,
  };
}

const VALID_MARQUEE_VARIANTS: readonly MarqueeVariant[] = ['accent', 'dark', 'outline'];
const VALID_MARQUEE_WIDTHS: readonly MarqueeContentWidth[] = [
  'narrow',
  'normal',
  'wide',
  'full',
];

function sanitizeMarqueeBlock(candidate: Record<string, unknown>): MarqueeBlock {
  const fallback = createMarquee();
  const rawAccent = typeof candidate.accentColor === 'string' ? candidate.accentColor.trim() : '';
  const accentColor =
    rawAccent && isValidHexColor(rawAccent) ? normalizeHexColor(rawAccent) : '';

  const rawItems = Array.isArray(candidate.items) ? candidate.items : [];
  const items: MarqueeItem[] = [];
  for (const rawItem of rawItems) {
    if (!rawItem || typeof rawItem !== 'object') continue;
    const item = rawItem as Record<string, unknown>;
    if (typeof item.text !== 'string') continue;
    items.push({
      id: typeof item.id === 'string' && item.id.trim() ? item.id : crypto.randomUUID(),
      text: item.text,
    });
  }

  return {
    id: crypto.randomUUID(),
    type: 'marquee',
    variant: VALID_MARQUEE_VARIANTS.includes(candidate.variant as MarqueeVariant)
      ? (candidate.variant as MarqueeVariant)
      : fallback.variant,
    theme: VALID_THEMES.includes(candidate.theme as Theme)
      ? (candidate.theme as Theme)
      : fallback.theme,
    speed: clampMarqueeSpeed(candidate.speed),
    spacing: VALID_SPACINGS.includes(candidate.spacing as Spacing)
      ? (candidate.spacing as Spacing)
      : fallback.spacing,
    contentWidth: VALID_MARQUEE_WIDTHS.includes(candidate.contentWidth as MarqueeContentWidth)
      ? (candidate.contentWidth as MarqueeContentWidth)
      : fallback.contentWidth,
    accentColor,
    items: items.length > 0 ? items : fallback.items,
    offsets: sanitizeMarqueeOffsetMap(candidate.offsets),
    sizes: sanitizeMarqueeSizeMap(candidate.sizes),
    hidden: typeof candidate.hidden === 'boolean' ? candidate.hidden : false,
  };
}

const VALID_FILES_LAYOUTS: readonly FilesLayout[] = ['list', 'cards'];
const VALID_FILES_WIDTHS: readonly FilesContentWidth[] = [
  'narrow',
  'normal',
  'wide',
  'full',
];

function sanitizeFilesBlock(candidate: Record<string, unknown>): FilesBlock {
  const fallback = createFiles();
  const rawContent =
    candidate.content && typeof candidate.content === 'object'
      ? (candidate.content as Record<string, unknown>)
      : {};
  const rawAccent = typeof candidate.accentColor === 'string' ? candidate.accentColor.trim() : '';
  const accentColor =
    rawAccent && isValidHexColor(rawAccent) ? normalizeHexColor(rawAccent) : '';

  const rawItems = Array.isArray(candidate.items) ? candidate.items : [];
  const items: FilesItem[] = [];
  for (const rawItem of rawItems) {
    if (!rawItem || typeof rawItem !== 'object') continue;
    const item = rawItem as Record<string, unknown>;
    if (typeof item.title !== 'string') continue;
    items.push({
      id: typeof item.id === 'string' && item.id.trim() ? item.id : crypto.randomUUID(),
      title: item.title,
      meta: typeof item.meta === 'string' ? item.meta : '',
      href: typeof item.href === 'string' ? item.href : '',
    });
  }

  return {
    id: crypto.randomUUID(),
    type: 'files',
    layout: VALID_FILES_LAYOUTS.includes(candidate.layout as FilesLayout)
      ? (candidate.layout as FilesLayout)
      : fallback.layout,
    theme: VALID_THEMES.includes(candidate.theme as Theme)
      ? (candidate.theme as Theme)
      : fallback.theme,
    spacing: VALID_SPACINGS.includes(candidate.spacing as Spacing)
      ? (candidate.spacing as Spacing)
      : fallback.spacing,
    contentWidth: VALID_FILES_WIDTHS.includes(candidate.contentWidth as FilesContentWidth)
      ? (candidate.contentWidth as FilesContentWidth)
      : fallback.contentWidth,
    accentColor,
    content: {
      title: typeof rawContent.title === 'string' ? rawContent.title : fallback.content.title,
      subtitle:
        typeof rawContent.subtitle === 'string' ? rawContent.subtitle : fallback.content.subtitle,
    },
    items: items.length > 0 ? items : fallback.items,
    offsets: sanitizeFilesOffsetMap(candidate.offsets),
    sizes: sanitizeFilesSizeMap(candidate.sizes),
    hidden: typeof candidate.hidden === 'boolean' ? candidate.hidden : false,
  };
}

const VALID_TABLE_LAYOUTS: readonly TableLayout[] = ['striped', 'lines', 'card'];
const VALID_TABLE_WIDTHS: readonly TableContentWidth[] = [
  'narrow',
  'normal',
  'wide',
  'full',
];

function sanitizeTableBlock(candidate: Record<string, unknown>): TableBlock {
  const fallback = createTable();
  const rawContent =
    candidate.content && typeof candidate.content === 'object'
      ? (candidate.content as Record<string, unknown>)
      : {};

  const rawRows = Array.isArray(candidate.rows) ? candidate.rows : [];
  const rows: TableRow[] = [];
  for (const rawRow of rawRows) {
    if (!rawRow || typeof rawRow !== 'object') continue;
    const row = rawRow as Record<string, unknown>;
    if (typeof row.cells !== 'string') continue;
    rows.push({
      id: typeof row.id === 'string' && row.id.trim() ? row.id : crypto.randomUUID(),
      cells: row.cells,
    });
  }

  return {
    id: crypto.randomUUID(),
    type: 'table',
    layout: VALID_TABLE_LAYOUTS.includes(candidate.layout as TableLayout)
      ? (candidate.layout as TableLayout)
      : fallback.layout,
    theme: VALID_THEMES.includes(candidate.theme as Theme)
      ? (candidate.theme as Theme)
      : fallback.theme,
    spacing: VALID_SPACINGS.includes(candidate.spacing as Spacing)
      ? (candidate.spacing as Spacing)
      : fallback.spacing,
    contentWidth: VALID_TABLE_WIDTHS.includes(candidate.contentWidth as TableContentWidth)
      ? (candidate.contentWidth as TableContentWidth)
      : fallback.contentWidth,
    content: {
      title: typeof rawContent.title === 'string' ? rawContent.title : fallback.content.title,
      subtitle:
        typeof rawContent.subtitle === 'string' ? rawContent.subtitle : fallback.content.subtitle,
    },
    headerRow:
      typeof candidate.headerRow === 'string' ? candidate.headerRow : fallback.headerRow,
    rows: rows.length > 0 ? rows : fallback.rows,
    offsets: sanitizeTableOffsetMap(candidate.offsets),
    sizes: sanitizeTableSizeMap(candidate.sizes),
    hidden: typeof candidate.hidden === 'boolean' ? candidate.hidden : false,
  };
}

const VALID_HTML_WIDTHS: readonly HtmlContentWidth[] = [
  'narrow',
  'normal',
  'wide',
  'full',
];

function sanitizeHtmlBlock(candidate: Record<string, unknown>): HtmlBlock {
  const fallback = createHtml();
  return {
    id: crypto.randomUUID(),
    type: 'html',
    theme: VALID_THEMES.includes(candidate.theme as Theme)
      ? (candidate.theme as Theme)
      : fallback.theme,
    fullWidth:
      typeof candidate.fullWidth === 'boolean' ? candidate.fullWidth : fallback.fullWidth,
    spacing: VALID_SPACINGS.includes(candidate.spacing as Spacing)
      ? (candidate.spacing as Spacing)
      : fallback.spacing,
    contentWidth: VALID_HTML_WIDTHS.includes(candidate.contentWidth as HtmlContentWidth)
      ? (candidate.contentWidth as HtmlContentWidth)
      : fallback.contentWidth,
    code: typeof candidate.code === 'string' ? candidate.code : fallback.code,
    hidden: typeof candidate.hidden === 'boolean' ? candidate.hidden : false,
  };
}

const VALID_QUIZ_LAYOUTS: readonly QuizLayout[] = ['card', 'split'];
const VALID_QUIZ_WIDTHS: readonly QuizContentWidth[] = [
  'narrow',
  'normal',
  'wide',
  'full',
];
const QUIZ_TEXT_KEYS: QuizTextId[] = [
  'eyebrow',
  'title',
  'subtitle',
  'finalTitle',
  'finalText',
  'finalButton',
  'doneTitle',
  'doneText',
];

function sanitizeQuizBlock(candidate: Record<string, unknown>): QuizBlock {
  const fallback = createQuiz();
  const rawContent =
    candidate.content && typeof candidate.content === 'object'
      ? (candidate.content as Record<string, unknown>)
      : {};
  const content: Record<QuizTextId, string> = { ...fallback.content };
  for (const key of QUIZ_TEXT_KEYS) {
    if (typeof rawContent[key] === 'string') {
      content[key] = rawContent[key];
    }
  }

  let questions: QuizQuestion[] = fallback.questions;
  if (Array.isArray(candidate.questions)) {
    const parsed: QuizQuestion[] = [];
    for (const rawQ of candidate.questions) {
      if (!rawQ || typeof rawQ !== 'object') continue;
      const obj = rawQ as Record<string, unknown>;
      parsed.push({
        id:
          typeof obj.id === 'string' && obj.id.trim()
            ? obj.id.trim()
            : `qz-q-${crypto.randomUUID().slice(0, 8)}`,
        question: typeof obj.question === 'string' ? obj.question : '',
        options: typeof obj.options === 'string' ? obj.options : '',
      });
    }
    questions = parsed;
  }

  let bullets: QuizBullet[] = fallback.bullets;
  if (Array.isArray(candidate.bullets)) {
    const parsed: QuizBullet[] = [];
    for (const rawB of candidate.bullets) {
      if (!rawB || typeof rawB !== 'object') continue;
      const obj = rawB as Record<string, unknown>;
      parsed.push({
        id:
          typeof obj.id === 'string' && obj.id.trim()
            ? obj.id.trim()
            : `qz-b-${crypto.randomUUID().slice(0, 8)}`,
        text: typeof obj.text === 'string' ? obj.text : '',
      });
    }
    bullets = parsed;
  }

  const rawAccent = typeof candidate.accentColor === 'string' ? candidate.accentColor.trim() : '';
  const accentColor =
    rawAccent && isValidHexColor(rawAccent) ? normalizeHexColor(rawAccent) : '';

  return {
    id: crypto.randomUUID(),
    type: 'quiz',
    layout: VALID_QUIZ_LAYOUTS.includes(candidate.layout as QuizLayout)
      ? (candidate.layout as QuizLayout)
      : fallback.layout,
    theme: VALID_THEMES.includes(candidate.theme as Theme)
      ? (candidate.theme as Theme)
      : fallback.theme,
    spacing: VALID_SPACINGS.includes(candidate.spacing as Spacing)
      ? (candidate.spacing as Spacing)
      : fallback.spacing,
    contentWidth: VALID_QUIZ_WIDTHS.includes(candidate.contentWidth as QuizContentWidth)
      ? (candidate.contentWidth as QuizContentWidth)
      : fallback.contentWidth,
    accentColor,
    content,
    questions,
    bullets,
    offsets: sanitizeQuizOffsetMap(candidate.offsets),
    sizes: sanitizeQuizSizeMap(candidate.sizes),
    hidden: typeof candidate.hidden === 'boolean' ? candidate.hidden : false,
  };
}

const VALID_CALCULATOR_LAYOUTS: readonly CalculatorLayout[] = ['card', 'band'];
const VALID_CALCULATOR_WIDTHS: readonly CalculatorContentWidth[] = [
  'narrow',
  'normal',
  'wide',
  'full',
];
const CALCULATOR_TEXT_KEYS: CalculatorTextId[] = [
  'title',
  'subtitle',
  'sliderLabel',
  'resultLabel',
  'buttonText',
];

function sanitizeCalculatorBlock(candidate: Record<string, unknown>): CalculatorBlock {
  const fallback = createCalculator();
  const rawContent =
    candidate.content && typeof candidate.content === 'object'
      ? (candidate.content as Record<string, unknown>)
      : {};
  const content: Record<CalculatorTextId, string> = { ...fallback.content };
  for (const key of CALCULATOR_TEXT_KEYS) {
    if (typeof rawContent[key] === 'string') {
      content[key] = rawContent[key];
    }
  }

  const readInt = (val: unknown, def: number, minVal = 0): number => {
    if (typeof val !== 'number' || !Number.isFinite(val)) return def;
    return Math.max(minVal, Math.round(val));
  };

  const min = readInt(candidate.min, fallback.min, 0);
  const max = Math.max(min + 1, readInt(candidate.max, fallback.max, 1));
  const step = readInt(candidate.step, fallback.step, 1);
  const defaultValue = Math.min(
    max,
    Math.max(min, readInt(candidate.defaultValue, fallback.defaultValue, 0)),
  );
  const pricePerUnit = readInt(candidate.pricePerUnit, fallback.pricePerUnit, 0);
  const unit = typeof candidate.unit === 'string' ? candidate.unit : fallback.unit;

  let discounts: CalculatorDiscount[] = fallback.discounts;
  if (Array.isArray(candidate.discounts)) {
    const parsed: CalculatorDiscount[] = [];
    for (const rawD of candidate.discounts) {
      if (!rawD || typeof rawD !== 'object') continue;
      const obj = rawD as Record<string, unknown>;
      parsed.push({
        id:
          typeof obj.id === 'string' && obj.id.trim()
            ? obj.id.trim()
            : `cl-d-${crypto.randomUUID().slice(0, 8)}`,
        from: readInt(obj.from, 0, 0),
        percent: Math.min(99, readInt(obj.percent, 0, 0)),
      });
    }
    discounts = parsed;
  }

  const rawAccent = typeof candidate.accentColor === 'string' ? candidate.accentColor.trim() : '';
  const accentColor =
    rawAccent && isValidHexColor(rawAccent) ? normalizeHexColor(rawAccent) : '';

  return {
    id: crypto.randomUUID(),
    type: 'calculator',
    layout: VALID_CALCULATOR_LAYOUTS.includes(candidate.layout as CalculatorLayout)
      ? (candidate.layout as CalculatorLayout)
      : fallback.layout,
    theme: VALID_THEMES.includes(candidate.theme as Theme)
      ? (candidate.theme as Theme)
      : fallback.theme,
    spacing: VALID_SPACINGS.includes(candidate.spacing as Spacing)
      ? (candidate.spacing as Spacing)
      : fallback.spacing,
    contentWidth: VALID_CALCULATOR_WIDTHS.includes(
      candidate.contentWidth as CalculatorContentWidth,
    )
      ? (candidate.contentWidth as CalculatorContentWidth)
      : fallback.contentWidth,
    accentColor,
    unit,
    min,
    max,
    step,
    defaultValue,
    pricePerUnit,
    discounts,
    content,
    offsets: sanitizeCalculatorOffsetMap(candidate.offsets),
    sizes: sanitizeCalculatorSizeMap(candidate.sizes),
    hidden: typeof candidate.hidden === 'boolean' ? candidate.hidden : false,
  };
}

const VALID_GROUPS_LAYOUTS: GroupsLayout[] = ['table', 'cards'];
const VALID_GROUPS_WIDTHS: GroupsContentWidth[] = ['narrow', 'normal', 'wide', 'full'];
const GROUPS_TEXT_KEYS: GroupsTextId[] = ['title', 'subtitle', 'buttonText'];

function sanitizeGroupsBlock(candidate: Record<string, unknown>): GroupsBlock {
  const fallback = createGroups();
  const rawContent =
    candidate.content && typeof candidate.content === 'object'
      ? (candidate.content as Record<string, unknown>)
      : {};
  const content: Record<GroupsTextId, string> = { ...fallback.content };
  for (const key of GROUPS_TEXT_KEYS) {
    if (typeof rawContent[key] === 'string') {
      content[key] = rawContent[key];
    }
  }

  let groups: GroupItem[] = fallback.groups;
  if (Array.isArray(candidate.groups)) {
    const parsed: GroupItem[] = [];
    for (const rawG of candidate.groups) {
      if (!rawG || typeof rawG !== 'object') continue;
      const obj = rawG as Record<string, unknown>;
      const rawSeats =
        typeof obj.seats === 'number' && Number.isFinite(obj.seats)
          ? Math.max(0, Math.round(obj.seats))
          : 0;
      parsed.push({
        id:
          typeof obj.id === 'string' && obj.id.trim()
            ? obj.id.trim()
            : `gp-${crypto.randomUUID().slice(0, 8)}`,
        name: typeof obj.name === 'string' ? obj.name : '',
        age: typeof obj.age === 'string' ? obj.age : '',
        start: typeof obj.start === 'string' ? obj.start : '',
        days: typeof obj.days === 'string' ? obj.days : '',
        time: typeof obj.time === 'string' ? obj.time : '',
        seats: rawSeats,
        price: typeof obj.price === 'string' ? obj.price : '',
      });
    }
    groups = parsed;
  }

  const rawAccent = typeof candidate.accentColor === 'string' ? candidate.accentColor.trim() : '';
  const accentColor =
    rawAccent && isValidHexColor(rawAccent) ? normalizeHexColor(rawAccent) : '';

  return {
    id: crypto.randomUUID(),
    type: 'groups',
    layout: VALID_GROUPS_LAYOUTS.includes(candidate.layout as GroupsLayout)
      ? (candidate.layout as GroupsLayout)
      : fallback.layout,
    theme: VALID_THEMES.includes(candidate.theme as Theme)
      ? (candidate.theme as Theme)
      : fallback.theme,
    spacing: VALID_SPACINGS.includes(candidate.spacing as Spacing)
      ? (candidate.spacing as Spacing)
      : fallback.spacing,
    contentWidth: VALID_GROUPS_WIDTHS.includes(candidate.contentWidth as GroupsContentWidth)
      ? (candidate.contentWidth as GroupsContentWidth)
      : fallback.contentWidth,
    accentColor,
    groups,
    content,
    offsets: sanitizeGroupsOffsetMap(candidate.offsets),
    sizes: sanitizeGroupsSizeMap(candidate.sizes),
    hidden: typeof candidate.hidden === 'boolean' ? candidate.hidden : false,
  };
}

const VALID_VIDEO_REVIEWS_LAYOUTS: VideoReviewsLayout[] = ['grid3', 'grid2', 'carousel'];
const VALID_VIDEO_REVIEWS_WIDTHS: VideoReviewsContentWidth[] = ['narrow', 'normal', 'wide', 'full'];
const VIDEO_REVIEWS_TEXT_KEYS: VideoReviewsTextId[] = ['title', 'subtitle'];

function sanitizeVideoReviewsBlock(candidate: Record<string, unknown>): VideoReviewsBlock {
  const fallback = createVideoReviews();
  const rawContent =
    candidate.content && typeof candidate.content === 'object'
      ? (candidate.content as Record<string, unknown>)
      : {};
  const content: Record<VideoReviewsTextId, string> = { ...fallback.content };
  for (const key of VIDEO_REVIEWS_TEXT_KEYS) {
    if (typeof rawContent[key] === 'string') {
      content[key] = rawContent[key];
    }
  }

  let items: VideoReviewItem[] = fallback.items;
  if (Array.isArray(candidate.items)) {
    const parsed: VideoReviewItem[] = [];
    for (const rawItem of candidate.items) {
      if (!rawItem || typeof rawItem !== 'object') continue;
      const obj = rawItem as Record<string, unknown>;
      parsed.push({
        id:
          typeof obj.id === 'string' && obj.id.trim()
            ? obj.id.trim()
            : `vr-${crypto.randomUUID().slice(0, 8)}`,
        name: typeof obj.name === 'string' ? obj.name : '',
        role: typeof obj.role === 'string' ? obj.role : '',
        videoUrl: typeof obj.videoUrl === 'string' ? obj.videoUrl : '',
        cover: typeof obj.cover === 'string' ? obj.cover : '',
      });
    }
    items = parsed;
  }

  const rawAccent = typeof candidate.accentColor === 'string' ? candidate.accentColor.trim() : '';
  const accentColor =
    rawAccent && isValidHexColor(rawAccent) ? normalizeHexColor(rawAccent) : '';

  return {
    id: crypto.randomUUID(),
    type: 'videoReviews',
    layout: VALID_VIDEO_REVIEWS_LAYOUTS.includes(candidate.layout as VideoReviewsLayout)
      ? (candidate.layout as VideoReviewsLayout)
      : fallback.layout,
    theme: VALID_THEMES.includes(candidate.theme as Theme)
      ? (candidate.theme as Theme)
      : fallback.theme,
    spacing: VALID_SPACINGS.includes(candidate.spacing as Spacing)
      ? (candidate.spacing as Spacing)
      : fallback.spacing,
    contentWidth: VALID_VIDEO_REVIEWS_WIDTHS.includes(
      candidate.contentWidth as VideoReviewsContentWidth,
    )
      ? (candidate.contentWidth as VideoReviewsContentWidth)
      : fallback.contentWidth,
    accentColor,
    items,
    content,
    offsets: sanitizeVideoReviewsOffsetMap(candidate.offsets),
    sizes: sanitizeVideoReviewsSizeMap(candidate.sizes),
    hidden: typeof candidate.hidden === 'boolean' ? candidate.hidden : false,
  };
}

const VALID_RATINGS_LAYOUTS: RatingsLayout[] = ['row', 'cards', 'strip'];
const VALID_RATINGS_WIDTHS: RatingsContentWidth[] = ['narrow', 'normal', 'wide', 'full'];
const RATINGS_TEXT_KEYS: RatingsTextId[] = ['title', 'subtitle'];

function sanitizeRatingsBlock(candidate: Record<string, unknown>): RatingsBlock {
  const fallback = createRatings();
  const rawContent =
    candidate.content && typeof candidate.content === 'object'
      ? (candidate.content as Record<string, unknown>)
      : {};
  const content: Record<RatingsTextId, string> = { ...fallback.content };
  for (const key of RATINGS_TEXT_KEYS) {
    if (typeof rawContent[key] === 'string') {
      content[key] = rawContent[key];
    }
  }

  let items: RatingItem[] = fallback.items;
  if (Array.isArray(candidate.items)) {
    const parsed: RatingItem[] = [];
    for (const rawItem of candidate.items) {
      if (!rawItem || typeof rawItem !== 'object') continue;
      const obj = rawItem as Record<string, unknown>;
      parsed.push({
        id:
          typeof obj.id === 'string' && obj.id.trim()
            ? obj.id.trim()
            : `rt-${crypto.randomUUID().slice(0, 8)}`,
        platform: typeof obj.platform === 'string' ? obj.platform : '',
        rating: typeof obj.rating === 'string' ? obj.rating : '5.0',
        reviewsCount: typeof obj.reviewsCount === 'string' ? obj.reviewsCount : '',
        url: typeof obj.url === 'string' ? obj.url : '',
      });
    }
    items = parsed;
  }

  const rawAccent = typeof candidate.accentColor === 'string' ? candidate.accentColor.trim() : '';
  const accentColor =
    rawAccent && isValidHexColor(rawAccent) ? normalizeHexColor(rawAccent) : '';

  return {
    id: crypto.randomUUID(),
    type: 'ratings',
    layout: VALID_RATINGS_LAYOUTS.includes(candidate.layout as RatingsLayout)
      ? (candidate.layout as RatingsLayout)
      : fallback.layout,
    theme: VALID_THEMES.includes(candidate.theme as Theme)
      ? (candidate.theme as Theme)
      : fallback.theme,
    spacing: VALID_SPACINGS.includes(candidate.spacing as Spacing)
      ? (candidate.spacing as Spacing)
      : fallback.spacing,
    contentWidth: VALID_RATINGS_WIDTHS.includes(candidate.contentWidth as RatingsContentWidth)
      ? (candidate.contentWidth as RatingsContentWidth)
      : fallback.contentWidth,
    accentColor,
    items,
    content,
    offsets: sanitizeRatingsOffsetMap(candidate.offsets),
    sizes: sanitizeRatingsSizeMap(candidate.sizes),
    hidden: typeof candidate.hidden === 'boolean' ? candidate.hidden : false,
  };
}

const VALID_GUARANTEE_LAYOUTS: GuaranteeLayout[] = ['card', 'center', 'band'];
const VALID_GUARANTEE_WIDTHS: GuaranteeContentWidth[] = ['narrow', 'normal', 'wide', 'full'];
const GUARANTEE_TEXT_KEYS: GuaranteeTextId[] = ['title', 'description'];

function sanitizeGuaranteeBlock(candidate: Record<string, unknown>): GuaranteeBlock {
  const fallback = createGuarantee();
  const rawContent =
    candidate.content && typeof candidate.content === 'object'
      ? (candidate.content as Record<string, unknown>)
      : {};
  const content: Record<GuaranteeTextId, string> = { ...fallback.content };
  for (const key of GUARANTEE_TEXT_KEYS) {
    if (typeof rawContent[key] === 'string') {
      content[key] = rawContent[key];
    }
  }

  let items: GuaranteeItem[] = fallback.items;
  if (Array.isArray(candidate.items)) {
    const parsed: GuaranteeItem[] = [];
    for (const rawItem of candidate.items) {
      if (!rawItem || typeof rawItem !== 'object') continue;
      const obj = rawItem as Record<string, unknown>;
      parsed.push({
        id:
          typeof obj.id === 'string' && obj.id.trim()
            ? obj.id.trim()
            : `gu-${crypto.randomUUID().slice(0, 8)}`,
        text: typeof obj.text === 'string' ? obj.text : '',
      });
    }
    items = parsed;
  }

  const rawAccent = typeof candidate.accentColor === 'string' ? candidate.accentColor.trim() : '';
  const accentColor =
    rawAccent && isValidHexColor(rawAccent) ? normalizeHexColor(rawAccent) : '';

  return {
    id: crypto.randomUUID(),
    type: 'guarantee',
    layout: VALID_GUARANTEE_LAYOUTS.includes(candidate.layout as GuaranteeLayout)
      ? (candidate.layout as GuaranteeLayout)
      : fallback.layout,
    theme: VALID_THEMES.includes(candidate.theme as Theme)
      ? (candidate.theme as Theme)
      : fallback.theme,
    spacing: VALID_SPACINGS.includes(candidate.spacing as Spacing)
      ? (candidate.spacing as Spacing)
      : fallback.spacing,
    contentWidth: VALID_GUARANTEE_WIDTHS.includes(candidate.contentWidth as GuaranteeContentWidth)
      ? (candidate.contentWidth as GuaranteeContentWidth)
      : fallback.contentWidth,
    accentColor,
    badgeValue: typeof candidate.badgeValue === 'string' ? candidate.badgeValue : fallback.badgeValue,
    badgeLabel: typeof candidate.badgeLabel === 'string' ? candidate.badgeLabel : fallback.badgeLabel,
    items,
    content,
    offsets: sanitizeGuaranteeOffsetMap(candidate.offsets),
    sizes: sanitizeGuaranteeSizeMap(candidate.sizes),
    hidden: typeof candidate.hidden === 'boolean' ? candidate.hidden : false,
  };
}

const VALID_PROMO_LAYOUTS: PromoLayout[] = ['strip', 'card'];
const VALID_PROMO_THEMES: PromoTheme[] = ['auto', 'accent', 'light', 'dark'];
const VALID_PROMO_WIDTHS: PromoContentWidth[] = ['narrow', 'normal', 'wide', 'full'];
const PROMO_TEXT_KEYS: PromoTextId[] = ['eyebrow', 'title', 'description'];

function sanitizePromoBlock(candidate: Record<string, unknown>): PromoBlock {
  const fallback = createPromo();
  const rawContent =
    candidate.content && typeof candidate.content === 'object'
      ? (candidate.content as Record<string, unknown>)
      : {};
  const content: Record<PromoTextId, string> = { ...fallback.content };
  for (const key of PROMO_TEXT_KEYS) {
    if (typeof rawContent[key] === 'string') {
      content[key] = rawContent[key];
    }
  }

  const rawAccent = typeof candidate.accentColor === 'string' ? candidate.accentColor.trim() : '';
  const accentColor =
    rawAccent && isValidHexColor(rawAccent) ? normalizeHexColor(rawAccent) : '';

  return {
    id: crypto.randomUUID(),
    type: 'promo',
    layout: VALID_PROMO_LAYOUTS.includes(candidate.layout as PromoLayout)
      ? (candidate.layout as PromoLayout)
      : fallback.layout,
    theme: VALID_PROMO_THEMES.includes(candidate.theme as PromoTheme)
      ? (candidate.theme as PromoTheme)
      : fallback.theme,
    spacing: VALID_SPACINGS.includes(candidate.spacing as Spacing)
      ? (candidate.spacing as Spacing)
      : fallback.spacing,
    contentWidth: VALID_PROMO_WIDTHS.includes(candidate.contentWidth as PromoContentWidth)
      ? (candidate.contentWidth as PromoContentWidth)
      : fallback.contentWidth,
    accentColor,
    code: typeof candidate.code === 'string' ? candidate.code : fallback.code,
    note: typeof candidate.note === 'string' ? candidate.note : fallback.note,
    copyLabel: typeof candidate.copyLabel === 'string' ? candidate.copyLabel : fallback.copyLabel,
    content,
    offsets: sanitizePromoOffsetMap(candidate.offsets),
    sizes: sanitizePromoSizeMap(candidate.sizes),
    hidden: typeof candidate.hidden === 'boolean' ? candidate.hidden : false,
  };
}

const VALID_SALARIES_LAYOUTS: SalariesLayout[] = ['bars', 'cards'];
const VALID_SALARIES_WIDTHS: SalariesContentWidth[] = ['narrow', 'normal', 'wide', 'full'];
const SALARIES_TEXT_KEYS: SalariesTextId[] = ['title', 'subtitle'];

function sanitizeSalariesBlock(candidate: Record<string, unknown>): SalariesBlock {
  const fallback = createSalaries();
  const rawContent =
    candidate.content && typeof candidate.content === 'object'
      ? (candidate.content as Record<string, unknown>)
      : {};
  const content: Record<SalariesTextId, string> = { ...fallback.content };
  for (const key of SALARIES_TEXT_KEYS) {
    if (typeof rawContent[key] === 'string') {
      content[key] = rawContent[key];
    }
  }

  let items: SalariesItem[] = fallback.items;
  if (Array.isArray(candidate.items)) {
    const parsed: SalariesItem[] = [];
    for (const rawItem of candidate.items) {
      if (!rawItem || typeof rawItem !== 'object') continue;
      const obj = rawItem as Record<string, unknown>;
      const rawPercent = Number(obj.percent);
      const percent = Number.isFinite(rawPercent)
        ? Math.max(0, Math.min(100, Math.round(rawPercent)))
        : 50;
      parsed.push({
        id:
          typeof obj.id === 'string' && obj.id.trim()
            ? obj.id.trim()
            : `sal-${crypto.randomUUID().slice(0, 8)}`,
        level: typeof obj.level === 'string' ? obj.level : '',
        experience: typeof obj.experience === 'string' ? obj.experience : '',
        salary: typeof obj.salary === 'string' ? obj.salary : '',
        percent,
      });
    }
    items = parsed;
  }

  const rawAccent = typeof candidate.accentColor === 'string' ? candidate.accentColor.trim() : '';
  const accentColor =
    rawAccent && isValidHexColor(rawAccent) ? normalizeHexColor(rawAccent) : '';

  return {
    id: crypto.randomUUID(),
    type: 'salaries',
    layout: VALID_SALARIES_LAYOUTS.includes(candidate.layout as SalariesLayout)
      ? (candidate.layout as SalariesLayout)
      : fallback.layout,
    theme: VALID_THEMES.includes(candidate.theme as Theme)
      ? (candidate.theme as Theme)
      : fallback.theme,
    spacing: VALID_SPACINGS.includes(candidate.spacing as Spacing)
      ? (candidate.spacing as Spacing)
      : fallback.spacing,
    contentWidth: VALID_SALARIES_WIDTHS.includes(candidate.contentWidth as SalariesContentWidth)
      ? (candidate.contentWidth as SalariesContentWidth)
      : fallback.contentWidth,
    accentColor,
    note: typeof candidate.note === 'string' ? candidate.note : fallback.note,
    items,
    content,
    offsets: sanitizeSalariesOffsetMap(candidate.offsets),
    sizes: sanitizeSalariesSizeMap(candidate.sizes),
    hidden: typeof candidate.hidden === 'boolean' ? candidate.hidden : false,
  };
}

const VALID_ROADMAP_LAYOUTS: RoadmapLayout[] = ['horizontal', 'vertical', 'cards'];
const VALID_ROADMAP_WIDTHS: RoadmapContentWidth[] = ['narrow', 'normal', 'wide', 'full'];
const ROADMAP_TEXT_KEYS: RoadmapTextId[] = ['title', 'subtitle'];

function sanitizeRoadmapBlock(candidate: Record<string, unknown>): RoadmapBlock {
  const fallback = createRoadmap();
  const rawContent =
    candidate.content && typeof candidate.content === 'object'
      ? (candidate.content as Record<string, unknown>)
      : {};
  const content: Record<RoadmapTextId, string> = { ...fallback.content };
  for (const key of ROADMAP_TEXT_KEYS) {
    if (typeof rawContent[key] === 'string') {
      content[key] = rawContent[key];
    }
  }

  let items: RoadmapItem[] = fallback.items;
  if (Array.isArray(candidate.items)) {
    const parsed: RoadmapItem[] = [];
    for (const rawItem of candidate.items) {
      if (!rawItem || typeof rawItem !== 'object') continue;
      const obj = rawItem as Record<string, unknown>;
      parsed.push({
        id:
          typeof obj.id === 'string' && obj.id.trim()
            ? obj.id.trim()
            : `rm-${crypto.randomUUID().slice(0, 8)}`,
        period: typeof obj.period === 'string' ? obj.period : '',
        title: typeof obj.title === 'string' ? obj.title : '',
        description: typeof obj.description === 'string' ? obj.description : '',
      });
    }
    items = parsed;
  }

  const rawAccent = typeof candidate.accentColor === 'string' ? candidate.accentColor.trim() : '';
  const accentColor =
    rawAccent && isValidHexColor(rawAccent) ? normalizeHexColor(rawAccent) : '';

  return {
    id: crypto.randomUUID(),
    type: 'roadmap',
    layout: VALID_ROADMAP_LAYOUTS.includes(candidate.layout as RoadmapLayout)
      ? (candidate.layout as RoadmapLayout)
      : fallback.layout,
    theme: VALID_THEMES.includes(candidate.theme as Theme)
      ? (candidate.theme as Theme)
      : fallback.theme,
    spacing: VALID_SPACINGS.includes(candidate.spacing as Spacing)
      ? (candidate.spacing as Spacing)
      : fallback.spacing,
    contentWidth: VALID_ROADMAP_WIDTHS.includes(candidate.contentWidth as RoadmapContentWidth)
      ? (candidate.contentWidth as RoadmapContentWidth)
      : fallback.contentWidth,
    accentColor,
    items,
    content,
    offsets: sanitizeRoadmapOffsetMap(candidate.offsets),
    sizes: sanitizeRoadmapSizeMap(candidate.sizes),
    hidden: typeof candidate.hidden === 'boolean' ? candidate.hidden : false,
  };
}

const VALID_ARTICLES_LAYOUTS: ArticlesLayout[] = ['cards', 'list', 'featured'];
const VALID_ARTICLES_WIDTHS: ArticlesContentWidth[] = ['narrow', 'normal', 'wide', 'full'];
const ARTICLES_TEXT_KEYS: ArticlesTextId[] = ['title', 'subtitle'];

function sanitizeArticlesBlock(candidate: Record<string, unknown>): ArticlesBlock {
  const fallback = createArticles();
  const rawContent =
    candidate.content && typeof candidate.content === 'object'
      ? (candidate.content as Record<string, unknown>)
      : {};
  const content: Record<ArticlesTextId, string> = { ...fallback.content };
  for (const key of ARTICLES_TEXT_KEYS) {
    if (typeof rawContent[key] === 'string') {
      content[key] = rawContent[key];
    }
  }

  let items: ArticlesItem[] = fallback.items;
  if (Array.isArray(candidate.items)) {
    const parsed: ArticlesItem[] = [];
    for (const rawItem of candidate.items) {
      if (!rawItem || typeof rawItem !== 'object') continue;
      const obj = rawItem as Record<string, unknown>;
      parsed.push({
        id:
          typeof obj.id === 'string' && obj.id.trim()
            ? obj.id.trim()
            : `ar-${crypto.randomUUID().slice(0, 8)}`,
        title: typeof obj.title === 'string' ? obj.title : '',
        excerpt: typeof obj.excerpt === 'string' ? obj.excerpt : '',
        category: typeof obj.category === 'string' ? obj.category : '',
        date: typeof obj.date === 'string' ? obj.date : '',
        image: typeof obj.image === 'string' ? obj.image : '',
        href: typeof obj.href === 'string' ? obj.href : '',
      });
    }
    items = parsed;
  }

  const rawAccent = typeof candidate.accentColor === 'string' ? candidate.accentColor.trim() : '';
  const accentColor =
    rawAccent && isValidHexColor(rawAccent) ? normalizeHexColor(rawAccent) : '';

  return {
    id: crypto.randomUUID(),
    type: 'articles',
    layout: VALID_ARTICLES_LAYOUTS.includes(candidate.layout as ArticlesLayout)
      ? (candidate.layout as ArticlesLayout)
      : fallback.layout,
    theme: VALID_THEMES.includes(candidate.theme as Theme)
      ? (candidate.theme as Theme)
      : fallback.theme,
    spacing: VALID_SPACINGS.includes(candidate.spacing as Spacing)
      ? (candidate.spacing as Spacing)
      : fallback.spacing,
    contentWidth: VALID_ARTICLES_WIDTHS.includes(candidate.contentWidth as ArticlesContentWidth)
      ? (candidate.contentWidth as ArticlesContentWidth)
      : fallback.contentWidth,
    accentColor,
    items,
    content,
    offsets: sanitizeArticlesOffsetMap(candidate.offsets),
    sizes: sanitizeArticlesSizeMap(candidate.sizes),
    hidden: typeof candidate.hidden === 'boolean' ? candidate.hidden : false,
  };
}

const VALID_PROMO_BAR_VARIANTS: PromoBarVariant[] = ['accent', 'dark', 'light'];
const VALID_PROMO_BAR_WIDTHS: PromoBarContentWidth[] = ['narrow', 'normal', 'wide', 'full'];
const PROMO_BAR_TEXT_KEYS: PromoBarTextId[] = ['text'];

function sanitizePromoBarBlock(candidate: Record<string, unknown>): PromoBarBlock {
  const fallback = createPromoBar();
  const rawContent =
    candidate.content && typeof candidate.content === 'object'
      ? (candidate.content as Record<string, unknown>)
      : {};
  const content: Record<PromoBarTextId, string> = { ...fallback.content };
  for (const key of PROMO_BAR_TEXT_KEYS) {
    if (typeof rawContent[key] === 'string') {
      content[key] = rawContent[key];
    }
  }

  const accentColor =
    typeof candidate.accentColor === 'string' && isValidHexColor(candidate.accentColor)
      ? normalizeHexColor(candidate.accentColor)
      : '';

  return {
    id: crypto.randomUUID(),
    type: 'promoBar',
    variant: VALID_PROMO_BAR_VARIANTS.includes(candidate.variant as PromoBarVariant)
      ? (candidate.variant as PromoBarVariant)
      : fallback.variant,
    theme: VALID_THEMES.includes(candidate.theme as Theme)
      ? (candidate.theme as Theme)
      : fallback.theme,
    spacing: VALID_SPACINGS.includes(candidate.spacing as Spacing)
      ? (candidate.spacing as Spacing)
      : fallback.spacing,
    contentWidth: VALID_PROMO_BAR_WIDTHS.includes(candidate.contentWidth as PromoBarContentWidth)
      ? (candidate.contentWidth as PromoBarContentWidth)
      : fallback.contentWidth,
    accentColor,
    badge: typeof candidate.badge === 'string' ? candidate.badge : fallback.badge,
    ctaLabel: typeof candidate.ctaLabel === 'string' ? candidate.ctaLabel : fallback.ctaLabel,
    ctaUrl: typeof candidate.ctaUrl === 'string' ? candidate.ctaUrl : fallback.ctaUrl,
    dismissible:
      typeof candidate.dismissible === 'boolean' ? candidate.dismissible : fallback.dismissible,
    content,
    offsets: sanitizePromoBarOffsetMap(candidate.offsets),
    sizes: sanitizePromoBarSizeMap(candidate.sizes),
    hidden: typeof candidate.hidden === 'boolean' ? candidate.hidden : false,
  };
}

const VALID_ANCHOR_MENU_VARIANTS: AnchorMenuVariant[] = ['text', 'pills'];
const VALID_ANCHOR_MENU_WIDTHS: AnchorMenuContentWidth[] = ['narrow', 'normal', 'wide', 'full'];

function sanitizeAnchorMenuBlock(candidate: Record<string, unknown>): AnchorMenuBlock {
  const fallback = createAnchorMenu();

  let items: AnchorMenuItem[] = fallback.items;
  if (Array.isArray(candidate.items)) {
    const parsed: AnchorMenuItem[] = [];
    for (const rawItem of candidate.items) {
      if (!rawItem || typeof rawItem !== 'object') continue;
      const obj = rawItem as Record<string, unknown>;
      parsed.push({
        id:
          typeof obj.id === 'string' && obj.id.trim()
            ? obj.id.trim()
            : `am-item-${crypto.randomUUID().slice(0, 8)}`,
        label: typeof obj.label === 'string' ? obj.label : 'Раздел',
        href: typeof obj.href === 'string' ? obj.href : '#section',
      });
    }
    if (parsed.length > 0) {
      items = parsed;
    }
  }

  const rawAccent = typeof candidate.accentColor === 'string' ? candidate.accentColor.trim() : '';
  const accentColor =
    rawAccent && isValidHexColor(rawAccent) ? normalizeHexColor(rawAccent) : '';

  return {
    id: crypto.randomUUID(),
    type: 'anchorMenu',
    variant: VALID_ANCHOR_MENU_VARIANTS.includes(candidate.variant as AnchorMenuVariant)
      ? (candidate.variant as AnchorMenuVariant)
      : fallback.variant,
    theme: VALID_THEMES.includes(candidate.theme as Theme)
      ? (candidate.theme as Theme)
      : fallback.theme,
    spacing: VALID_SPACINGS.includes(candidate.spacing as Spacing)
      ? (candidate.spacing as Spacing)
      : fallback.spacing,
    contentWidth: VALID_ANCHOR_MENU_WIDTHS.includes(
      candidate.contentWidth as AnchorMenuContentWidth,
    )
      ? (candidate.contentWidth as AnchorMenuContentWidth)
      : fallback.contentWidth,
    accentColor,
    items,
    ctaLabel: typeof candidate.ctaLabel === 'string' ? candidate.ctaLabel : fallback.ctaLabel,
    ctaHref: typeof candidate.ctaHref === 'string' ? candidate.ctaHref : fallback.ctaHref,
    sticky: typeof candidate.sticky === 'boolean' ? candidate.sticky : fallback.sticky,
    offsets: sanitizeAnchorMenuOffsetMap(candidate.offsets),
    sizes: sanitizeAnchorMenuSizeMap(candidate.sizes),
    hidden: typeof candidate.hidden === 'boolean' ? candidate.hidden : false,
  };
}

const VALID_FLOATING_BUTTON_CHANNELS: FloatingButtonChannel[] = [
  'telegram',
  'whatsapp',
  'max',
  'phone',
];
const VALID_FLOATING_BUTTON_POSITIONS: FloatingButtonPosition[] = ['right', 'left'];
const VALID_FLOATING_BUTTON_WIDTHS: FloatingButtonContentWidth[] = [
  'narrow',
  'normal',
  'wide',
  'full',
];

function sanitizeFloatingButtonBlock(candidate: Record<string, unknown>): FloatingButtonBlock {
  const fallback = createFloatingButton();

  const rawAccent = typeof candidate.accentColor === 'string' ? candidate.accentColor.trim() : '';
  const accentColor =
    rawAccent && isValidHexColor(rawAccent) ? normalizeHexColor(rawAccent) : '';

  return {
    id: crypto.randomUUID(),
    type: 'floatingButton',
    channel: VALID_FLOATING_BUTTON_CHANNELS.includes(candidate.channel as FloatingButtonChannel)
      ? (candidate.channel as FloatingButtonChannel)
      : fallback.channel,
    theme: VALID_THEMES.includes(candidate.theme as Theme)
      ? (candidate.theme as Theme)
      : fallback.theme,
    spacing: VALID_SPACINGS.includes(candidate.spacing as Spacing)
      ? (candidate.spacing as Spacing)
      : fallback.spacing,
    contentWidth: VALID_FLOATING_BUTTON_WIDTHS.includes(
      candidate.contentWidth as FloatingButtonContentWidth,
    )
      ? (candidate.contentWidth as FloatingButtonContentWidth)
      : fallback.contentWidth,
    accentColor,
    label: typeof candidate.label === 'string' ? candidate.label : fallback.label,
    url: typeof candidate.url === 'string' ? candidate.url : fallback.url,
    position: VALID_FLOATING_BUTTON_POSITIONS.includes(candidate.position as FloatingButtonPosition)
      ? (candidate.position as FloatingButtonPosition)
      : fallback.position,
    iconOnly: typeof candidate.iconOnly === 'boolean' ? candidate.iconOnly : fallback.iconOnly,
    offsets: sanitizeFloatingButtonOffsetMap(candidate.offsets),
    sizes: sanitizeFloatingButtonSizeMap(candidate.sizes),
    hidden: typeof candidate.hidden === 'boolean' ? candidate.hidden : false,
  };
}

const VALID_FOOTER_VARIANTS: FooterVariant[] = ['standard', 'compact'];
const VALID_FOOTER_THEMES: FooterTheme[] = ['auto', 'accent', 'light', 'dark'];
const VALID_FOOTER_WIDTHS: FooterContentWidth[] = ['narrow', 'normal', 'wide', 'full'];

function ensureRichHtml(raw: unknown): string {
  if (typeof raw !== 'string') return '';
  const trimmed = raw.trim();
  if (!trimmed) return '';
  return trimmed.includes('<') ? raw : `<p>${raw}</p>`;
}

function sanitizeFooterColumns(raw: unknown, fallback: FooterColumn[]): FooterColumn[] {
  if (!Array.isArray(raw)) return fallback;
  const cols: FooterColumn[] = [];
  for (let i = 0; i < raw.length; i += 1) {
    const col = raw[i];
    if (!col || typeof col !== 'object') continue;
    const c = col as Record<string, unknown>;
    const rawLinks = Array.isArray(c.links) ? c.links : [];
    const links: FooterLink[] = [];
    for (let j = 0; j < rawLinks.length; j += 1) {
      const l = rawLinks[j];
      if (!l || typeof l !== 'object') continue;
      const item = l as Record<string, unknown>;
      links.push({
        id:
          typeof item.id === 'string' && item.id.trim()
            ? item.id
            : `fl-${i}-${j}-${crypto.randomUUID().slice(0, 6)}`,
        label: ensureRichHtml(item.label),
        href: typeof item.href === 'string' ? item.href : '#',
      });
    }
    cols.push({
      id:
        typeof c.id === 'string' && c.id.trim()
          ? c.id
          : `fc-${i}-${crypto.randomUUID().slice(0, 6)}`,
      title: ensureRichHtml(c.title),
      links,
    });
  }
  return cols.length > 0 ? cols : fallback;
}

function sanitizeFooterBlock(candidate: Record<string, unknown>): FooterBlock {
  const fallback = createFooter();
  const rawContent =
    candidate.content && typeof candidate.content === 'object'
      ? (candidate.content as Record<string, unknown>)
      : {};

  const pickRich = (
    contentKey: 'brand' | 'tagline' | 'note',
    legacyKey: 'brand' | 'tagline' | 'note',
  ): string => {
    if (typeof rawContent[contentKey] === 'string') return rawContent[contentKey];
    if (typeof candidate[legacyKey] === 'string') return `<p>${candidate[legacyKey]}</p>`;
    return fallback.content[contentKey];
  };

  return {
    id: crypto.randomUUID(),
    type: 'footer',
    variant: VALID_FOOTER_VARIANTS.includes(candidate.variant as FooterVariant)
      ? (candidate.variant as FooterVariant)
      : fallback.variant,
    theme: VALID_FOOTER_THEMES.includes(candidate.theme as FooterTheme)
      ? (candidate.theme as FooterTheme)
      : fallback.theme,
    spacing: VALID_SPACINGS.includes(candidate.spacing as Spacing)
      ? (candidate.spacing as Spacing)
      : fallback.spacing,
    contentWidth: VALID_FOOTER_WIDTHS.includes(candidate.contentWidth as FooterContentWidth)
      ? (candidate.contentWidth as FooterContentWidth)
      : fallback.contentWidth,
    content: {
      brand: pickRich('brand', 'brand'),
      tagline: pickRich('tagline', 'tagline'),
      note: pickRich('note', 'note'),
    },
    columns: sanitizeFooterColumns(candidate.columns, fallback.columns),
    offsets: sanitizeFooterOffsetMap(candidate.offsets),
    sizes: sanitizeFooterSizeMap(candidate.sizes),
    hidden: typeof candidate.hidden === 'boolean' ? candidate.hidden : false,
  };
}

const VALID_FULL_IMAGE_HEIGHTS: readonly FullImageHeight[] = ['short', 'medium', 'tall'];
const VALID_FULL_IMAGE_ALIGNS: readonly FullImageAlign[] = ['left', 'center'];
const FULL_IMAGE_TEXT_KEYS: FullImageTextId[] = ['eyebrow', 'title', 'subtitle', 'buttonText'];

function sanitizeFullImageBlock(candidate: Record<string, unknown>): FullImageBlock {
  const fallback = createFullImage();
  const rawContent =
    candidate.content && typeof candidate.content === 'object'
      ? (candidate.content as Record<string, unknown>)
      : {};
  const content: Record<FullImageTextId, string> = { ...fallback.content };
  for (const key of FULL_IMAGE_TEXT_KEYS) {
    if (typeof rawContent[key] === 'string') {
      content[key] = rawContent[key];
    }
  }

  return {
    id: crypto.randomUUID(),
    type: 'fullImage',
    theme: VALID_THEMES.includes(candidate.theme as Theme)
      ? (candidate.theme as Theme)
      : fallback.theme,
    height: VALID_FULL_IMAGE_HEIGHTS.includes(candidate.height as FullImageHeight)
      ? (candidate.height as FullImageHeight)
      : fallback.height,
    align: VALID_FULL_IMAGE_ALIGNS.includes(candidate.align as FullImageAlign)
      ? (candidate.align as FullImageAlign)
      : fallback.align,
    scrim: typeof candidate.scrim === 'boolean' ? candidate.scrim : fallback.scrim,
    spacing: VALID_SPACINGS.includes(candidate.spacing as Spacing)
      ? (candidate.spacing as Spacing)
      : fallback.spacing,
    image: typeof candidate.image === 'string' ? candidate.image : fallback.image,
    imagePlaceholder:
      typeof candidate.imagePlaceholder === 'string'
        ? candidate.imagePlaceholder
        : fallback.imagePlaceholder,
    content,
    offsets: sanitizeFullImageOffsetMap(candidate.offsets),
    sizes: sanitizeFullImageSizeMap(candidate.sizes),
    hidden: typeof candidate.hidden === 'boolean' ? candidate.hidden : false,
  };
}

const VALID_MEDIA_LAYOUTS: readonly MediaLayout[] = [
  'videoGrid',
  'split',
  'gallery',
  'carousel',
  'auto',
];
const VALID_MEDIA_WIDTHS: readonly MediaContentWidth[] = ['narrow', 'normal', 'wide', 'full'];
const MEDIA_TEXT_KEYS: MediaTextId[] = ['eyebrow', 'title', 'subtitle'];

function sanitizeMediaBlock(candidate: Record<string, unknown>): MediaBlock {
  const fallback = createMedia();
  const rawContent =
    candidate.content && typeof candidate.content === 'object'
      ? (candidate.content as Record<string, unknown>)
      : {};
  const content: Record<MediaTextId, string> = { ...fallback.content };
  for (const key of MEDIA_TEXT_KEYS) {
    if (typeof rawContent[key] === 'string') {
      content[key] = rawContent[key];
    }
  }

  let photos: MediaPhotoItem[] = fallback.photos;
  if (Array.isArray(candidate.photos)) {
    const parsed: MediaPhotoItem[] = [];
    for (let i = 0; i < candidate.photos.length; i++) {
      const rawItem = candidate.photos[i];
      if (!rawItem || typeof rawItem !== 'object') continue;
      const obj = rawItem as Record<string, unknown>;
      const def = createNewMediaPhoto(i + 1);
      parsed.push({
        id: typeof obj.id === 'string' && obj.id.trim() ? obj.id : def.id,
        image: typeof obj.image === 'string' ? obj.image : '',
        caption: typeof obj.caption === 'string' ? obj.caption : def.caption,
      });
    }
    if (parsed.length > 0) {
      photos = parsed;
    }
  }

  return {
    id: crypto.randomUUID(),
    type: 'media',
    layout: VALID_MEDIA_LAYOUTS.includes(candidate.layout as MediaLayout)
      ? (candidate.layout as MediaLayout)
      : fallback.layout,
    theme: VALID_THEMES.includes(candidate.theme as Theme)
      ? (candidate.theme as Theme)
      : fallback.theme,
    spacing: VALID_SPACINGS.includes(candidate.spacing as Spacing)
      ? (candidate.spacing as Spacing)
      : fallback.spacing,
    contentWidth: VALID_MEDIA_WIDTHS.includes(candidate.contentWidth as MediaContentWidth)
      ? (candidate.contentWidth as MediaContentWidth)
      : fallback.contentWidth,
    videoUrl: typeof candidate.videoUrl === 'string' ? candidate.videoUrl : fallback.videoUrl,
    videoPreview:
      typeof candidate.videoPreview === 'string' ? candidate.videoPreview : fallback.videoPreview,
    photos,
    content,
    offsets: sanitizeMediaOffsetMap(candidate.offsets),
    sizes: sanitizeMediaSizeMap(candidate.sizes),
    hidden: typeof candidate.hidden === 'boolean' ? candidate.hidden : false,
  };
}

const VALID_IMAGE_RATIOS: readonly ImageAspectRatio[] = ['16:9', '4:3', '1:1'];
const VALID_IMAGE_WIDTHS: readonly ImageContentWidth[] = ['narrow', 'normal', 'wide', 'full'];

function sanitizeImageBlock(candidate: Record<string, unknown>): ImageBlock {
  const fallback = createImage();
  return {
    id: crypto.randomUUID(),
    type: 'image',
    theme: VALID_THEMES.includes(candidate.theme as Theme)
      ? (candidate.theme as Theme)
      : fallback.theme,
    fullWidth:
      typeof candidate.fullWidth === 'boolean' ? candidate.fullWidth : fallback.fullWidth,
    shadow: typeof candidate.shadow === 'boolean' ? candidate.shadow : fallback.shadow,
    aspectRatio: VALID_IMAGE_RATIOS.includes(candidate.aspectRatio as ImageAspectRatio)
      ? (candidate.aspectRatio as ImageAspectRatio)
      : fallback.aspectRatio,
    contentWidth: VALID_IMAGE_WIDTHS.includes(candidate.contentWidth as ImageContentWidth)
      ? (candidate.contentWidth as ImageContentWidth)
      : fallback.contentWidth,
    spacing: VALID_SPACINGS.includes(candidate.spacing as Spacing)
      ? (candidate.spacing as Spacing)
      : fallback.spacing,
    image: typeof candidate.image === 'string' ? candidate.image : fallback.image,
    placeholder:
      typeof candidate.placeholder === 'string' ? candidate.placeholder : fallback.placeholder,
    offsets: sanitizeImageOffsetMap(candidate.offsets),
    sizes: sanitizeImageSizeMap(candidate.sizes),
    hidden: typeof candidate.hidden === 'boolean' ? candidate.hidden : false,
  };
}

const VALID_VIDEO_RATIOS: readonly VideoAspectRatio[] = ['16:9', '4:3', '1:1', '9:16'];
const VALID_VIDEO_PLAYER_WIDTHS: readonly VideoPlayerWidth[] = ['narrow', 'normal', 'wide'];
const VALID_VIDEO_WIDTHS: readonly VideoContentWidth[] = ['narrow', 'normal', 'wide', 'full'];
const VIDEO_TEXT_KEYS: readonly VideoTextId[] = ['title', 'subtitle'];

function sanitizeVideoBlock(candidate: Record<string, unknown>): VideoBlock {
  const fallback = createVideo();
  const rawContent =
    candidate.content && typeof candidate.content === 'object'
      ? (candidate.content as Record<string, unknown>)
      : {};
  const content: Record<VideoTextId, string> = { ...fallback.content };
  for (const key of VIDEO_TEXT_KEYS) {
    if (typeof rawContent[key] === 'string') {
      content[key] = rawContent[key] as string;
    }
  }

  return {
    id: crypto.randomUUID(),
    type: 'video',
    theme: VALID_THEMES.includes(candidate.theme as Theme)
      ? (candidate.theme as Theme)
      : fallback.theme,
    aspectRatio: VALID_VIDEO_RATIOS.includes(candidate.aspectRatio as VideoAspectRatio)
      ? (candidate.aspectRatio as VideoAspectRatio)
      : fallback.aspectRatio,
    playerWidth: VALID_VIDEO_PLAYER_WIDTHS.includes(candidate.playerWidth as VideoPlayerWidth)
      ? (candidate.playerWidth as VideoPlayerWidth)
      : fallback.playerWidth,
    contentWidth: VALID_VIDEO_WIDTHS.includes(candidate.contentWidth as VideoContentWidth)
      ? (candidate.contentWidth as VideoContentWidth)
      : fallback.contentWidth,
    spacing: VALID_SPACINGS.includes(candidate.spacing as Spacing)
      ? (candidate.spacing as Spacing)
      : fallback.spacing,
    videoUrl: typeof candidate.videoUrl === 'string' ? candidate.videoUrl : fallback.videoUrl,
    poster: typeof candidate.poster === 'string' ? candidate.poster : fallback.poster,
    content,
    offsets: sanitizeVideoOffsetMap(candidate.offsets),
    sizes: sanitizeVideoSizeMap(candidate.sizes),
    hidden: typeof candidate.hidden === 'boolean' ? candidate.hidden : false,
  };
}

function sanitizeBlock(raw: unknown): LandingBlock {
  if (!raw || typeof raw !== 'object') return createCover();
  const candidate = raw as Record<string, unknown>;
  if (candidate.type === 'leadForm') {
    return sanitizeLeadFormBlock(candidate);
  }
  if (candidate.type === 'pricing') {
    return sanitizePricingBlock(candidate);
  }
  if (candidate.type === 'cta') {
    return sanitizeCtaBlock(candidate);
  }
  if (candidate.type === 'carousel') {
    return sanitizeCarouselBlock(candidate);
  }
  if (candidate.type === 'grid') {
    return sanitizeCourseGridBlock(candidate);
  }
  if (candidate.type === 'platform') {
    return sanitizePlatformBlock(candidate);
  }
  if (candidate.type === 'stats') {
    return sanitizeStatsBlock(candidate);
  }
  if (candidate.type === 'merits') {
    return sanitizeMeritsBlock(candidate);
  }
  if (candidate.type === 'steps') {
    return sanitizeStepsBlock(candidate);
  }
  if (candidate.type === 'teachers') {
    return sanitizeTeachersBlock(candidate);
  }
  if (candidate.type === 'heading') {
    return sanitizeHeadingBlock(candidate);
  }
  if (candidate.type === 'features') {
    return sanitizeFeaturesBlock(candidate);
  }
  if (candidate.type === 'courses') {
    return sanitizeCoursesBlock(candidate);
  }
  if (candidate.type === 'reviews') {
    return sanitizeReviewsBlock(candidate);
  }
  if (candidate.type === 'locations') {
    return sanitizeLocationsBlock(candidate);
  }
  if (candidate.type === 'contacts') {
    return sanitizeContactsBlock(candidate);
  }
  if (candidate.type === 'faq') {
    return sanitizeFaqBlock(candidate);
  }
  if (candidate.type === 'menu') {
    return sanitizeMenuBlock(candidate);
  }
  if (candidate.type === 'textCols') {
    return sanitizeTextColsBlock(candidate);
  }
  if (candidate.type === 'gallery') {
    return sanitizeGalleryBlock(candidate);
  }
  if (candidate.type === 'timer') {
    return sanitizeTimerBlock(candidate);
  }
  if (candidate.type === 'pricingTable') {
    return sanitizePricingTableBlock(candidate);
  }
  if (candidate.type === 'logos') {
    return sanitizeLogosBlock(candidate);
  }
  if (candidate.type === 'map') {
    return sanitizeMapBlock(candidate);
  }
  if (candidate.type === 'divider') {
    return sanitizeDividerBlock(candidate);
  }
  if (candidate.type === 'popup') {
    return sanitizePopupBlock(candidate);
  }
  if (candidate.type === 'textPhoto') {
    return sanitizeTextPhotoBlock(candidate);
  }
  if (candidate.type === 'zigzag') {
    return sanitizeZigzagBlock(candidate);
  }
  if (candidate.type === 'cardsGrid') {
    return sanitizeCardsGridBlock(candidate);
  }
  if (candidate.type === 'tabs') {
    return sanitizeTabsBlock(candidate);
  }
  if (candidate.type === 'checklist') {
    return sanitizeChecklistBlock(candidate);
  }
  if (candidate.type === 'audience') {
    return sanitizeAudienceBlock(candidate);
  }
  if (candidate.type === 'author') {
    return sanitizeAuthorBlock(candidate);
  }
  if (candidate.type === 'schedule') {
    return sanitizeScheduleBlock(candidate);
  }
  if (candidate.type === 'beforeAfter') {
    return sanitizeBeforeAfterBlock(candidate);
  }
  if (candidate.type === 'bonuses') {
    return sanitizeBonusesBlock(candidate);
  }
  if (candidate.type === 'certificate') {
    return sanitizeCertificateBlock(candidate);
  }
  if (candidate.type === 'subscribe') {
    return sanitizeSubscribeBlock(candidate);
  }
  if (candidate.type === 'marquee') {
    return sanitizeMarqueeBlock(candidate);
  }
  if (candidate.type === 'files') {
    return sanitizeFilesBlock(candidate);
  }
  if (candidate.type === 'table') {
    return sanitizeTableBlock(candidate);
  }
  if (candidate.type === 'html') {
    return sanitizeHtmlBlock(candidate);
  }
  if (candidate.type === 'quiz') {
    return sanitizeQuizBlock(candidate);
  }
  if (candidate.type === 'calculator') {
    return sanitizeCalculatorBlock(candidate);
  }
  if (candidate.type === 'groups') {
    return sanitizeGroupsBlock(candidate);
  }
  if (candidate.type === 'videoReviews') {
    return sanitizeVideoReviewsBlock(candidate);
  }
  if (candidate.type === 'ratings') {
    return sanitizeRatingsBlock(candidate);
  }
  if (candidate.type === 'guarantee') {
    return sanitizeGuaranteeBlock(candidate);
  }
  if (candidate.type === 'promo') {
    return sanitizePromoBlock(candidate);
  }
  if (candidate.type === 'salaries') {
    return sanitizeSalariesBlock(candidate);
  }
  if (candidate.type === 'roadmap') {
    return sanitizeRoadmapBlock(candidate);
  }
  if (candidate.type === 'articles') {
    return sanitizeArticlesBlock(candidate);
  }
  if (candidate.type === 'promoBar') {
    return sanitizePromoBarBlock(candidate);
  }
  if (candidate.type === 'anchorMenu') {
    return sanitizeAnchorMenuBlock(candidate);
  }
  if (candidate.type === 'floatingButton') {
    return sanitizeFloatingButtonBlock(candidate);
  }
  if (candidate.type === 'footer') {
    return sanitizeFooterBlock(candidate);
  }
  if (candidate.type === 'fullImage') {
    return sanitizeFullImageBlock(candidate);
  }
  if (candidate.type === 'media') {
    return sanitizeMediaBlock(candidate);
  }
  if (candidate.type === 'image') {
    return sanitizeImageBlock(candidate);
  }
  if (candidate.type === 'video') {
    return sanitizeVideoBlock(candidate);
  }
  return sanitizeCoverBlock(candidate);
}

function extractPayloadString(input: string): string {
  const trimmed = input.trim();
  if (!trimmed) {
    throw new Error('Вставьте код лендинга или блока (JSON).');
  }

  const importParamMatch = trimmed.match(/[?#&]import=([^&#\s]+)/);
  let token = trimmed;
  if (importParamMatch) {
    try {
      token = decodeURIComponent(importParamMatch[1]);
    } catch {
      throw new Error(
        'Некорректная ссылка импорта. Проверьте, что ссылка скопирована полностью.',
      );
    }
  }

  if (token.startsWith(CODE_PREFIX)) {
    try {
      return base64UrlToUtf8(token.slice(CODE_PREFIX.length));
    } catch {
      throw new Error(
        'Не удалось расшифровать код лендинга. Проверьте, что код скопирован полностью.',
      );
    }
  }

  return token;
}

export function decodeLandingCode(rawInput: string): {
  kind: LandingKind;
  title: string;
  blocks: LandingBlock[];
  siteStyle: SiteStyle;
} {
  const jsonText = extractPayloadString(rawInput);

  let parsed: unknown;
  try {
    parsed = JSON.parse(jsonText);
  } catch {
    throw new Error('Некорректный JSON. Проверьте синтаксис вставленного кода.');
  }

  if (Array.isArray(parsed)) {
    const blocks = parsed.map(sanitizeBlock);
    return {
      kind: 'course',
      title: 'Импортированный лендинг',
      blocks: blocks.length > 0 ? blocks : [createCover()],
      siteStyle: createDefaultSiteStyle('course'),
    };
  }

  if (!parsed || typeof parsed !== 'object') {
    throw new Error('Код не содержит данных лендинга или блока.');
  }

  const obj = parsed as Record<string, unknown>;

  // Поддержка импорта одного отдельного блока
  if (
    !Array.isArray(obj.blocks) &&
    (obj.type === 'cover' ||
      obj.type === 'leadForm' ||
      obj.type === 'pricing' ||
      obj.type === 'cta' ||
      obj.type === 'carousel' ||
      obj.type === 'grid' ||
      obj.type === 'platform' ||
      obj.type === 'stats' ||
      obj.type === 'merits' ||
      obj.type === 'steps' ||
      obj.type === 'teachers' ||
      obj.type === 'heading' ||
      obj.type === 'features' ||
      obj.type === 'courses' ||
      obj.type === 'reviews' ||
      obj.type === 'locations' ||
      obj.type === 'contacts' ||
      obj.type === 'faq' ||
      obj.type === 'menu' ||
      obj.type === 'textCols' ||
      obj.type === 'gallery' ||
      obj.type === 'timer' ||
      obj.type === 'pricingTable' ||
      obj.type === 'logos' ||
      obj.type === 'map' ||
      obj.type === 'divider' ||
      obj.type === 'popup' ||
      obj.type === 'textPhoto' ||
      obj.type === 'zigzag' ||
      obj.type === 'cardsGrid' ||
      obj.type === 'tabs' ||
      obj.type === 'checklist' ||
      obj.type === 'audience' ||
      obj.type === 'author' ||
      obj.type === 'schedule' ||
      obj.type === 'beforeAfter' ||
      obj.type === 'bonuses' ||
      obj.type === 'certificate' ||
      obj.type === 'subscribe' ||
      obj.type === 'marquee' ||
      obj.type === 'files' ||
      obj.type === 'table' ||
      obj.type === 'html' ||
      obj.type === 'quiz' ||
      obj.type === 'calculator' ||
      obj.type === 'groups' ||
      obj.type === 'videoReviews' ||
      obj.type === 'ratings' ||
      obj.type === 'guarantee' ||
      obj.type === 'promo' ||
      obj.type === 'salaries' ||
      obj.type === 'roadmap' ||
      obj.type === 'articles' ||
      obj.type === 'promoBar' ||
      obj.type === 'anchorMenu' ||
      obj.type === 'floatingButton' ||
      obj.type === 'footer' ||
      obj.type === 'fullImage' ||
      obj.type === 'media' ||
      obj.type === 'image' ||
      obj.type === 'video' ||
      obj.content)
  ) {
    return {
      kind: 'course',
      title:
        typeof obj.name === 'string' && obj.name.trim()
          ? obj.name.trim()
          : 'Импортированный блок',
      blocks: [sanitizeBlock(obj)],
      siteStyle: createDefaultSiteStyle('course'),
    };
  }

  if (!Array.isArray(obj.blocks)) {
    throw new Error('В JSON отсутствует поле blocks.');
  }

  const rawKind = (obj.type ?? obj.kind) as LandingKind;
  const kind: LandingKind = VALID_KINDS.includes(rawKind) ? rawKind : 'course';

  const rawTitle = obj.name ?? obj.title;
  const title =
    typeof rawTitle === 'string' && rawTitle.trim()
      ? rawTitle.trim()
      : 'Импортированный лендинг';

  const blocks = obj.blocks.map(sanitizeBlock);
  const siteStyle = sanitizeSiteStyle(obj.siteStyle, createDefaultSiteStyle(kind));

  return {
    kind,
    title,
    blocks,
    siteStyle,
  };
}
