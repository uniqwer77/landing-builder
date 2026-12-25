import { create } from 'zustand';
import { devtools } from 'zustand/middleware';
import {
  DEVICE_WIDTHS,
  getElementBoxForDevice,
  hasDeviceBoxOverrides,
  normalizeBlockResponsive,
  resetDeviceBoxes,
  setElementBoxForDevice,
} from '../../../../core/responsive';
import {
  DEFAULT_SITE_STYLE,
  getDefaultTextColor,
  normalizeHexColor,
  sanitizeSiteStyle,
} from '../../../../core/siteStyle';
import type {
  AnyElementId,
  AnyTextId,
  CarouselBlock,
  CarouselCourse,
  CarouselCourseStat,
  CarouselCourseTariff,
  ContactsBlock,
  ContactsItem,
  CourseGridBlock,
  CourseGridCard,
  CoursesBlock,
  CoursesItem,
  CoverBlock,
  CtaBlock,
  DeviceMode,
  DividerBlock,
  ElementBox,
  FaqBlock,
  FaqItem,
  FeaturesBlock,
  FeaturesItem,
  GalleryBlock,
  GalleryItem,
  HeadingBlock,
  LandingBlock,
  LeadFormBlock,
  LocationsBlock,
  LocationsItem,
  LogosBlock,
  LogosItem,
  MapBlock,
  MenuBlock,
  MenuNavItem,
  MeritsBlock,
  MeritsItem,
  MeritsLogo,
  Offset,
  PlatformBlock,
  PlatformBullet,
  PlatformScreen,
  PopupBlock,
  PricingBlock,
  PricingPackage,
  PricingStat,
  PricingTableBlock,
  PricingTablePlan,
  PricingTableRow,
  ReviewsBlock,
  ReviewsItem,
  SiteStyle,
  Size,
  StatsBlock,
  StatsMetric,
  StepsBlock,
  StepsItem,
  TeachersBlock,
  TeachersItem,
  TextColsBlock,
  TextColsItem,
  TextPhotoBlock,
  TextPhotoFact,
  Theme,
  TimerBlock,
  ZigzagBlock,
  ZigzagItem,
  CardsGridBlock,
  CardsGridItem,
  TabsBlock,
  TabsItem,
  ChecklistBlock,
  ChecklistItem,
  AudienceBlock,
  AudienceItem,
  AuthorBlock,
  AuthorAchievement,
  ScheduleBlock,
  ScheduleItem,
  BeforeAfterBlock,
  BonusesBlock,
  BonusItem,
  CertificateBlock,
  SubscribeBlock,
  MarqueeBlock,
  FilesBlock,
  FilesItem,
  TableBlock,
  TableRow,
  HtmlBlock,
  QuizBlock,
  QuizQuestion,
  QuizBullet,
  CalculatorBlock,
  CalculatorDiscount,
  GroupsBlock,
  GroupItem,
  VideoReviewsBlock,
  VideoReviewItem,
  RatingsBlock,
  RatingItem,
  GuaranteeBlock,
  GuaranteeItem,
  SalariesBlock,
  SalariesItem,
  RoadmapBlock,
  RoadmapItem,
  ArticlesBlock,
  ArticlesItem,
  PromoBarBlock,
  AnchorMenuBlock,
  AnchorMenuItem,
  FloatingButtonBlock,
  FooterBlock,
  FullImageBlock,
  MediaBlock,
  MediaPhotoItem,
  ImageBlock,
  VideoBlock,
} from '../../../../core/types';
import type { BlockType } from '../leftSidebar/catalog';
import { createBlock } from '../blocks/createBlock';
import { pushHistory, redoHistory, resetCoalescing, undoHistory } from './history';

export { DEVICE_WIDTHS, type DeviceMode };

export const MIN_ZOOM = 50;
export const MAX_ZOOM = 150;
export const ZOOM_STEP = 10;
export const DEFAULT_ZOOM = 100;

export function clampZoom(value: number): number {
  if (!Number.isFinite(value)) return DEFAULT_ZOOM;
  const rounded = Math.round(value / ZOOM_STEP) * ZOOM_STEP;
  return Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, rounded));
}

export type BlockPatch =
  | Partial<Omit<CoverBlock, 'id' | 'type'>>
  | Partial<Omit<LeadFormBlock, 'id' | 'type'>>
  | Partial<Omit<PricingBlock, 'id' | 'type'>>
  | Partial<Omit<CtaBlock, 'id' | 'type'>>
  | Partial<Omit<CarouselBlock, 'id' | 'type'>>
  | Partial<Omit<CourseGridBlock, 'id' | 'type'>>
  | Partial<Omit<PlatformBlock, 'id' | 'type'>>
  | Partial<Omit<StatsBlock, 'id' | 'type'>>
  | Partial<Omit<MeritsBlock, 'id' | 'type'>>
  | Partial<Omit<StepsBlock, 'id' | 'type'>>
  | Partial<Omit<TeachersBlock, 'id' | 'type'>>
  | Partial<Omit<HeadingBlock, 'id' | 'type'>>
  | Partial<Omit<FeaturesBlock, 'id' | 'type'>>
  | Partial<Omit<CoursesBlock, 'id' | 'type'>>
  | Partial<Omit<ReviewsBlock, 'id' | 'type'>>
  | Partial<Omit<LocationsBlock, 'id' | 'type'>>
  | Partial<Omit<ContactsBlock, 'id' | 'type'>>
  | Partial<Omit<FaqBlock, 'id' | 'type'>>
  | Partial<Omit<MenuBlock, 'id' | 'type'>>
  | Partial<Omit<TextColsBlock, 'id' | 'type'>>
  | Partial<Omit<GalleryBlock, 'id' | 'type'>>
  | Partial<Omit<TimerBlock, 'id' | 'type'>>
  | Partial<Omit<PricingTableBlock, 'id' | 'type'>>
  | Partial<Omit<LogosBlock, 'id' | 'type'>>
  | Partial<Omit<MapBlock, 'id' | 'type'>>
  | Partial<Omit<DividerBlock, 'id' | 'type'>>
  | Partial<Omit<PopupBlock, 'id' | 'type'>>
  | Partial<Omit<TextPhotoBlock, 'id' | 'type'>>
  | Partial<Omit<ZigzagBlock, 'id' | 'type'>>
  | Partial<Omit<CardsGridBlock, 'id' | 'type'>>
  | Partial<Omit<TabsBlock, 'id' | 'type'>>
  | Partial<Omit<ChecklistBlock, 'id' | 'type'>>
  | Partial<Omit<AudienceBlock, 'id' | 'type'>>
  | Partial<Omit<AuthorBlock, 'id' | 'type'>>
  | Partial<Omit<ScheduleBlock, 'id' | 'type'>>
  | Partial<Omit<BeforeAfterBlock, 'id' | 'type'>>
  | Partial<Omit<BonusesBlock, 'id' | 'type'>>
  | Partial<Omit<CertificateBlock, 'id' | 'type'>>
  | Partial<Omit<SubscribeBlock, 'id' | 'type'>>
  | Partial<Omit<MarqueeBlock, 'id' | 'type'>>
  | Partial<Omit<FilesBlock, 'id' | 'type'>>
  | Partial<Omit<TableBlock, 'id' | 'type'>>
  | Partial<Omit<HtmlBlock, 'id' | 'type'>>
  | Partial<Omit<QuizBlock, 'id' | 'type'>>
  | Partial<Omit<CalculatorBlock, 'id' | 'type'>>
  | Partial<Omit<GroupsBlock, 'id' | 'type'>>
  | Partial<Omit<VideoReviewsBlock, 'id' | 'type'>>
  | Partial<Omit<RatingsBlock, 'id' | 'type'>>
  | Partial<Omit<GuaranteeBlock, 'id' | 'type'>>
  | Partial<Omit<SalariesBlock, 'id' | 'type'>>
  | Partial<Omit<RoadmapBlock, 'id' | 'type'>>
  | Partial<Omit<ArticlesBlock, 'id' | 'type'>>
  | Partial<Omit<PromoBarBlock, 'id' | 'type'>>
  | Partial<Omit<AnchorMenuBlock, 'id' | 'type'>>
  | Partial<Omit<FloatingButtonBlock, 'id' | 'type'>>
  | Partial<Omit<FooterBlock, 'id' | 'type'>>
  | Partial<Omit<FullImageBlock, 'id' | 'type'>>
  | Partial<Omit<MediaBlock, 'id' | 'type'>>
  | Partial<Omit<ImageBlock, 'id' | 'type'>>
  | Partial<Omit<VideoBlock, 'id' | 'type'>>;

interface BuilderSnapshot {
  blocks: LandingBlock[];
  siteStyle: SiteStyle;
}

interface BuilderState {
  blocks: LandingBlock[];
  siteStyle: SiteStyle;
  siteStyleOpen: boolean;
  selectedBlockId: string | null;
  successPreviewBlockId: string | null;
  device: DeviceMode;
  zoom: number;
  preview: boolean;
  past: BuilderSnapshot[];
  future: BuilderSnapshot[];

  selectBlock: (id: string | null) => void;
  setSuccessPreviewBlockId: (id: string | null) => void;
  setDevice: (device: DeviceMode) => void;
  setZoom: (zoom: number) => void;
  zoomIn: () => void;
  zoomOut: () => void;
  resetZoom: () => void;
  setPreview: (v: boolean) => void;
  setSiteStyleOpen: (open: boolean) => void;
  toggleSiteStyleOpen: () => void;
  updateSiteStyle: (patch: Partial<SiteStyle>, coalesceKey?: string) => void;
  applyGlobalTheme: (theme: Theme) => void;
  loadLanding: (blocks: LandingBlock[], siteStyle?: SiteStyle) => void;
  undo: () => void;
  redo: () => void;
  addBlock: (type: BlockType, index?: number) => void;
  updateBlock: (id: string, patch: BlockPatch, coalesceKey?: string) => void;
  updateContent: (id: string, key: AnyTextId, html: string) => void;
  updateLeadFormPerk: (id: string, index: number, html: string) => void;
  updatePricingStat: (
    id: string,
    statId: string,
    patch: Partial<Omit<PricingStat, 'id'>>,
    coalesceKey?: string,
  ) => void;
  updatePricingPackage: (
    id: string,
    pkgId: string,
    patch: Partial<Omit<PricingPackage, 'id'>>,
    coalesceKey?: string,
  ) => void;
  updateCarouselCourse: (
    id: string,
    courseId: string,
    patch: Partial<Omit<CarouselCourse, 'id'>>,
    coalesceKey?: string,
  ) => void;
  updateCarouselCourseStat: (
    id: string,
    courseId: string,
    statId: string,
    patch: Partial<Omit<CarouselCourseStat, 'id'>>,
    coalesceKey?: string,
  ) => void;
  updateCarouselCourseTariff: (
    id: string,
    courseId: string,
    tariffId: string,
    patch: Partial<Omit<CarouselCourseTariff, 'id'>>,
    coalesceKey?: string,
  ) => void;
  updateCourseGridCard: (
    id: string,
    cardId: string,
    patch: Partial<Omit<CourseGridCard, 'id'>>,
    coalesceKey?: string,
  ) => void;
  updatePlatformScreen: (
    id: string,
    screenId: string,
    patch: Partial<Omit<PlatformScreen, 'id'>>,
    coalesceKey?: string,
  ) => void;
  updatePlatformBullet: (
    id: string,
    bulletId: string,
    patch: Partial<Omit<PlatformBullet, 'id'>>,
    coalesceKey?: string,
  ) => void;
  updateStatsMetric: (
    id: string,
    metricId: string,
    patch: Partial<Omit<StatsMetric, 'id'>>,
    coalesceKey?: string,
  ) => void;
  updateMeritsItem: (
    id: string,
    itemId: string,
    patch: Partial<Omit<MeritsItem, 'id'>>,
    coalesceKey?: string,
  ) => void;
  updateMeritsLogo: (
    id: string,
    logoId: string,
    patch: Partial<Omit<MeritsLogo, 'id'>>,
    coalesceKey?: string,
  ) => void;
  updateStepsItem: (
    id: string,
    itemId: string,
    patch: Partial<Omit<StepsItem, 'id'>>,
    coalesceKey?: string,
  ) => void;
  updateTeachersItem: (
    id: string,
    itemId: string,
    patch: Partial<Omit<TeachersItem, 'id'>>,
    coalesceKey?: string,
  ) => void;
  updateFeaturesItem: (
    id: string,
    itemId: string,
    patch: Partial<Omit<FeaturesItem, 'id'>>,
    coalesceKey?: string,
  ) => void;
  updateCoursesItem: (
    id: string,
    itemId: string,
    patch: Partial<Omit<CoursesItem, 'id'>>,
    coalesceKey?: string,
  ) => void;
  updateReviewsItem: (
    id: string,
    itemId: string,
    patch: Partial<Omit<ReviewsItem, 'id'>>,
    coalesceKey?: string,
  ) => void;
  updateLocationsItem: (
    id: string,
    itemId: string,
    patch: Partial<Omit<LocationsItem, 'id'>>,
    coalesceKey?: string,
  ) => void;
  updateContactsItem: (
    id: string,
    itemId: string,
    patch: Partial<Omit<ContactsItem, 'id'>>,
    coalesceKey?: string,
  ) => void;
  updateFaqItem: (
    id: string,
    itemId: string,
    patch: Partial<Omit<FaqItem, 'id'>>,
    coalesceKey?: string,
  ) => void;
  updateMenuItem: (
    id: string,
    itemId: string,
    patch: Partial<Omit<MenuNavItem, 'id'>>,
    coalesceKey?: string,
  ) => void;
  updateAnchorMenuItem: (
    id: string,
    itemId: string,
    patch: Partial<Omit<AnchorMenuItem, 'id'>>,
    coalesceKey?: string,
  ) => void;
  updateTextColsItem: (
    id: string,
    itemId: string,
    patch: Partial<Omit<TextColsItem, 'id'>>,
    coalesceKey?: string,
  ) => void;
  updateGalleryItem: (
    id: string,
    itemId: string,
    patch: Partial<Omit<GalleryItem, 'id'>>,
    coalesceKey?: string,
  ) => void;
  updateMediaPhoto: (
    id: string,
    photoId: string,
    patch: Partial<Omit<MediaPhotoItem, 'id'>>,
    coalesceKey?: string,
  ) => void;
  updatePricingTablePlan: (
    id: string,
    planId: string,
    patch: Partial<Omit<PricingTablePlan, 'id'>>,
    coalesceKey?: string,
  ) => void;
  updatePricingTableRow: (
    id: string,
    rowId: string,
    patch: Partial<Omit<PricingTableRow, 'id'>>,
    coalesceKey?: string,
  ) => void;
  updateLogosItem: (
    id: string,
    itemId: string,
    patch: Partial<Omit<LogosItem, 'id'>>,
    coalesceKey?: string,
  ) => void;
  updateTextPhotoFact: (
    id: string,
    factId: string,
    patch: Partial<Omit<TextPhotoFact, 'id'>>,
    coalesceKey?: string,
  ) => void;
  updateZigzagItem: (
    id: string,
    itemId: string,
    patch: Partial<Omit<ZigzagItem, 'id'>>,
    coalesceKey?: string,
  ) => void;
  updateCardsGridItem: (
    id: string,
    itemId: string,
    patch: Partial<Omit<CardsGridItem, 'id'>>,
    coalesceKey?: string,
  ) => void;
  updateTabsItem: (
    id: string,
    itemId: string,
    patch: Partial<Omit<TabsItem, 'id'>>,
    coalesceKey?: string,
  ) => void;
  updateChecklistItem: (
    id: string,
    itemId: string,
    patch: Partial<Omit<ChecklistItem, 'id'>>,
    coalesceKey?: string,
  ) => void;
  updateAudienceItem: (
    id: string,
    itemId: string,
    patch: Partial<Omit<AudienceItem, 'id'>>,
    coalesceKey?: string,
  ) => void;
  updateAuthorAchievement: (
    id: string,
    itemId: string,
    patch: Partial<Omit<AuthorAchievement, 'id'>>,
    coalesceKey?: string,
  ) => void;
  updateScheduleItem: (
    id: string,
    itemId: string,
    patch: Partial<Omit<ScheduleItem, 'id'>>,
    coalesceKey?: string,
  ) => void;
  updateBeforeAfterItem: (
    id: string,
    side: 'left' | 'right',
    itemId: string,
    text: string,
    coalesceKey?: string,
  ) => void;
  updateBonusItem: (
    id: string,
    itemId: string,
    patch: Partial<Omit<BonusItem, 'id'>>,
    coalesceKey?: string,
  ) => void;
  updateCertificatePoint: (
    id: string,
    pointId: string,
    text: string,
    coalesceKey?: string,
  ) => void;
  updateMarqueeItem: (
    id: string,
    itemId: string,
    text: string,
    coalesceKey?: string,
  ) => void;
  updateFilesItem: (
    id: string,
    itemId: string,
    patch: Partial<Omit<FilesItem, 'id'>>,
    coalesceKey?: string,
  ) => void;
  updateTableRow: (
    id: string,
    rowId: string,
    patch: Partial<Omit<TableRow, 'id'>>,
    coalesceKey?: string,
  ) => void;
  updateQuizQuestion: (
    id: string,
    questionId: string,
    patch: Partial<Omit<QuizQuestion, 'id'>>,
    coalesceKey?: string,
  ) => void;
  updateQuizBullet: (
    id: string,
    bulletId: string,
    patch: Partial<Omit<QuizBullet, 'id'>>,
    coalesceKey?: string,
  ) => void;
  updateCalculatorDiscount: (
    id: string,
    discountId: string,
    patch: Partial<Omit<CalculatorDiscount, 'id'>>,
    coalesceKey?: string,
  ) => void;
  updateGroupItem: (
    id: string,
    groupId: string,
    patch: Partial<Omit<GroupItem, 'id'>>,
    coalesceKey?: string,
  ) => void;
  updateVideoReviewItem: (
    id: string,
    itemId: string,
    patch: Partial<Omit<VideoReviewItem, 'id'>>,
    coalesceKey?: string,
  ) => void;
  updateRatingItem: (
    id: string,
    itemId: string,
    patch: Partial<Omit<RatingItem, 'id'>>,
    coalesceKey?: string,
  ) => void;
  updateGuaranteeItem: (
    id: string,
    itemId: string,
    patch: Partial<Omit<GuaranteeItem, 'id'>>,
    coalesceKey?: string,
  ) => void;
  updateSalariesItem: (
    id: string,
    itemId: string,
    patch: Partial<Omit<SalariesItem, 'id'>>,
    coalesceKey?: string,
  ) => void;
  updateRoadmapItem: (
    id: string,
    itemId: string,
    patch: Partial<Omit<RoadmapItem, 'id'>>,
    coalesceKey?: string,
  ) => void;
  updateArticlesItem: (
    id: string,
    itemId: string,
    patch: Partial<Omit<ArticlesItem, 'id'>>,
    coalesceKey?: string,
  ) => void;
  setElementBox: (id: string, el: AnyElementId, box: ElementBox) => void;
  resetBlockBoxes: (id: string, device?: DeviceMode) => void;
  moveBlock: (id: string, dir: -1 | 1) => void;
  moveBlockTo: (id: string, to: number) => void;
  duplicateBlock: (id: string) => void;
  removeBlock: (id: string) => void;
  toggleBlockHidden: (id: string) => void;
}

const patchBlock = (blocks: LandingBlock[], id: string, fn: (b: LandingBlock) => LandingBlock) =>
  blocks.map((b) => (b.id === id ? fn(b) : b));

const sameOffset = (a?: Offset, b?: Offset) => (a?.x ?? 0) === (b?.x ?? 0) && (a?.y ?? 0) === (b?.y ?? 0);
const sameSize = (a?: Size, b?: Size) => a?.width === b?.width && a?.height === b?.height;

const sameSiteStyle = (a: SiteStyle, b: SiteStyle) =>
  a.theme === b.theme &&
  a.accentColor === b.accentColor &&
  a.textColor === b.textColor &&
  a.backgroundColor === b.backgroundColor &&
  a.headingFont === b.headingFont &&
  a.bodyFont === b.bodyFont &&
  a.borderRadius === b.borderRadius;

function commit(
  s: BuilderState,
  next: Partial<BuilderSnapshot>,
  extra: Partial<BuilderState> = {},
  coalesceKey?: string,
): Partial<BuilderState> {
  const blocks = next.blocks ?? s.blocks;
  const siteStyle = next.siteStyle ?? s.siteStyle;
  return {
    blocks,
    siteStyle,
    ...pushHistory(s, { blocks: s.blocks, siteStyle: s.siteStyle }, coalesceKey),
    ...extra,
  };
}

const validSelection = (blocks: LandingBlock[], id: string | null) =>
  id && blocks.some((b) => b.id === id) ? id : (blocks[0]?.id ?? null);

const initial = createBlock('cover');

export const useBuilderStore = create<BuilderState>()(
  devtools(
    (set) => ({
      blocks: [initial],
      siteStyle: { ...DEFAULT_SITE_STYLE },
      siteStyleOpen: false,
      selectedBlockId: initial.id,
      successPreviewBlockId: null,
      device: 'desktop',
      zoom: DEFAULT_ZOOM,
      preview: false,
      past: [],
      future: [],

      selectBlock: (id) =>
        set(
          (s) => ({
            selectedBlockId: id,
            siteStyleOpen: id !== null ? false : s.siteStyleOpen,
            successPreviewBlockId:
              s.successPreviewBlockId && s.successPreviewBlockId === id
                ? s.successPreviewBlockId
                : null,
          }),
          undefined,
          'selectBlock',
        ),
      setSuccessPreviewBlockId: (successPreviewBlockId) =>
        set({ successPreviewBlockId }, undefined, 'setSuccessPreviewBlockId'),
      setDevice: (device) => set({ device }, undefined, 'setDevice'),
      setZoom: (zoom) => set({ zoom: clampZoom(zoom) }, undefined, 'setZoom'),
      zoomIn: () =>
        set((s) => ({ zoom: clampZoom(s.zoom + ZOOM_STEP) }), undefined, 'zoomIn'),
      zoomOut: () =>
        set((s) => ({ zoom: clampZoom(s.zoom - ZOOM_STEP) }), undefined, 'zoomOut'),
      resetZoom: () =>
        set(
          (s) => ({ zoom: s.zoom === 100 ? DEFAULT_ZOOM : 100 }),
          undefined,
          'resetZoom',
        ),
      setPreview: (preview) =>
        set(
          (s) => ({
            preview,
            successPreviewBlockId: preview ? null : s.successPreviewBlockId,
          }),
          undefined,
          'setPreview',
        ),
      setSiteStyleOpen: (siteStyleOpen) => set({ siteStyleOpen }, undefined, 'setSiteStyleOpen'),
      toggleSiteStyleOpen: () =>
        set((s) => ({ siteStyleOpen: !s.siteStyleOpen }), undefined, 'toggleSiteStyleOpen'),

      updateSiteStyle: (patch, coalesceKey) =>
        set(
          (s) => {
            const merged: Partial<SiteStyle> = { ...s.siteStyle, ...patch };
            // При смене фона на противоположный (тёмный ↔ светлый) автоматически
            // подбираем цвет текста, если пользователь его ещё не переопределял.
            if (patch.backgroundColor !== undefined && patch.textColor === undefined) {
              const nextBg = normalizeHexColor(patch.backgroundColor, s.siteStyle.backgroundColor);
              const prevAutoText = getDefaultTextColor(s.siteStyle.backgroundColor);
              const nextAutoText = getDefaultTextColor(nextBg);
              if (
                prevAutoText !== nextAutoText &&
                s.siteStyle.textColor.toUpperCase() === prevAutoText
              ) {
                merged.textColor = nextAutoText;
              }
            }
            const nextStyle = sanitizeSiteStyle(merged, s.siteStyle);
            const syncBlocksTheme =
              patch.theme !== undefined && nextStyle.theme !== s.siteStyle.theme;
            const resetLocalAccent = patch.accentColor !== undefined;
            const nextBlocks: LandingBlock[] =
              syncBlocksTheme || resetLocalAccent
                ? s.blocks.map((block) => {
                    let next = block;
                    if (syncBlocksTheme && next.theme !== nextStyle.theme) {
                      next = { ...next, theme: nextStyle.theme };
                    }
                    if (
                      resetLocalAccent &&
                      (next.type === 'pricing' ||
                        next.type === 'pricingTable' ||
                        next.type === 'carousel' ||
                        next.type === 'grid' ||
                        next.type === 'cardsGrid' ||
                        next.type === 'platform' ||
                        next.type === 'merits' ||
                        next.type === 'steps' ||
                        next.type === 'locations' ||
                        next.type === 'contacts' ||
                        next.type === 'textPhoto' ||
                        next.type === 'zigzag' ||
                        next.type === 'tabs' ||
                        next.type === 'checklist' ||
                        next.type === 'audience' ||
                        next.type === 'author' ||
                        next.type === 'schedule' ||
                        next.type === 'beforeAfter' ||
                        next.type === 'bonuses' ||
                        next.type === 'certificate' ||
                        next.type === 'subscribe' ||
                        next.type === 'files' ||
                        next.type === 'quiz' ||
                        next.type === 'calculator' ||
                        next.type === 'groups' ||
                        next.type === 'videoReviews' ||
                        next.type === 'guarantee' ||
                        next.type === 'promo' ||
                        next.type === 'salaries' ||
                        next.type === 'roadmap' ||
                        next.type === 'articles' ||
                        next.type === 'promoBar' ||
                        next.type === 'anchorMenu' ||
                        next.type === 'floatingButton') &&
                      next.accentColor !== ''
                    ) {
                      next = { ...next, accentColor: '' };
                    }
                    if (resetLocalAccent && next.type === 'cta' && next.buttonColor !== '') {
                      next = { ...next, buttonColor: '' };
                    }
                    return next;
                  })
                : s.blocks;
            const blocksChanged =
              (syncBlocksTheme || resetLocalAccent) &&
              nextBlocks.some((b, i) => b !== s.blocks[i]);
            if (sameSiteStyle(s.siteStyle, nextStyle) && !blocksChanged) return s;
            return commit(s, { blocks: nextBlocks, siteStyle: nextStyle }, {}, coalesceKey);
          },
          undefined,
          { type: 'updateSiteStyle', patch },
        ),

      applyGlobalTheme: (theme) =>
        set(
          (s) => {
            const stylePatch: Partial<SiteStyle> =
              theme === 'light'
                ? { theme, backgroundColor: '#F6F6F9', textColor: getDefaultTextColor('#F6F6F9') }
                : theme === 'dark'
                  ? { theme, backgroundColor: '#141418', textColor: getDefaultTextColor('#141418') }
                  : { theme };

            const nextStyle = sanitizeSiteStyle({ ...s.siteStyle, ...stylePatch }, s.siteStyle);
            const nextBlocks: LandingBlock[] = s.blocks.map((block) =>
              block.theme === theme ? block : { ...block, theme },
            );
            const blocksChanged = nextBlocks.some((b, i) => b !== s.blocks[i]);
            if (sameSiteStyle(s.siteStyle, nextStyle) && !blocksChanged) return s;
            return commit(s, { blocks: nextBlocks, siteStyle: nextStyle });
          },
          undefined,
          { type: 'applyGlobalTheme', theme },
        ),

      loadLanding: (blocks, siteStyle) => {
        resetCoalescing(); // первая правка нового лендинга не должна слиться со старой
        const normalizedBlocks = blocks.map(normalizeBlockResponsive);
        set(
          {
            blocks: normalizedBlocks,
            siteStyle: sanitizeSiteStyle(siteStyle, DEFAULT_SITE_STYLE),
            siteStyleOpen: false,
            selectedBlockId: normalizedBlocks[0]?.id ?? null,
            successPreviewBlockId: null,
            device: 'desktop',
            zoom: DEFAULT_ZOOM,
            preview: false,
            past: [],
            future: [],
          },
          undefined,
          'loadLanding',
        );
      },

      undo: () =>
        set(
          (s) => {
            const r = undoHistory(s, { blocks: s.blocks, siteStyle: s.siteStyle });
            if (!r) return s;
            return {
              blocks: r.present.blocks,
              siteStyle: r.present.siteStyle,
              ...r.history,
              selectedBlockId: validSelection(r.present.blocks, s.selectedBlockId),
            };
          },
          undefined,
          'undo',
        ),

      redo: () =>
        set(
          (s) => {
            const r = redoHistory(s, { blocks: s.blocks, siteStyle: s.siteStyle });
            if (!r) return s;
            return {
              blocks: r.present.blocks,
              siteStyle: r.present.siteStyle,
              ...r.history,
              selectedBlockId: validSelection(r.present.blocks, s.selectedBlockId),
            };
          },
          undefined,
          'redo',
        ),

      addBlock: (type, index) =>
        set(
          (s) => {
            const block = createBlock(type, s.siteStyle.theme);
            const at = Math.min(index ?? s.blocks.length, s.blocks.length);
            const next = [...s.blocks.slice(0, at), block, ...s.blocks.slice(at)];
            return {
              ...commit(s, { blocks: next }),
              selectedBlockId: block.id,
              siteStyleOpen: false,
            };
          },
          undefined,
          'addBlock',
        ),

      updateBlock: (id, patch, coalesceKey) =>
        set(
          (s) =>
            commit(
              s,
              {
                blocks: patchBlock(
                  s.blocks,
                  id,
                  (b) => ({ ...b, ...patch }) as LandingBlock,
                ),
              },
              {},
              coalesceKey,
            ),
          undefined,
          { type: 'updateBlock', id, patch },
        ),

      updateContent: (id, key, html) =>
        set(
          (s) => {
            const target = s.blocks.find((b) => b.id === id);
            if (
              !target ||
              target.type === 'divider' ||
              target.type === 'marquee' ||
              target.type === 'html' ||
              target.type === 'anchorMenu'
            ) {
              return s;
            }
            const currentContent = target.content as Record<string, string>;
            if (currentContent[key] === html) return s;
            return commit(
              s,
              {
                blocks: patchBlock(
                  s.blocks,
                  id,
                  (b) =>
                    b.type === 'divider' ||
                    b.type === 'marquee' ||
                    b.type === 'html' ||
                    b.type === 'anchorMenu'
                      ? b
                      : ({
                          ...b,
                          content: { ...b.content, [key]: html },
                        }) as LandingBlock,
                ),
              },
              {},
              `content:${id}:${key}`,
            );
          },
          undefined,
          { type: 'updateContent', id, key },
        ),

      updateLeadFormPerk: (id, index, html) =>
        set(
          (s) => {
            const target = s.blocks.find((b) => b.id === id);
            if (!target || target.type !== 'leadForm') return s;
            if (target.perks[index] === html) return s;
            const nextPerks = [...target.perks];
            nextPerks[index] = html;
            return commit(
              s,
              {
                blocks: patchBlock(s.blocks, id, (b) =>
                  b.type === 'leadForm' ? { ...b, perks: nextPerks } : b,
                ),
              },
              {},
              `perk:${id}:${index}`,
            );
          },
          undefined,
          { type: 'updateLeadFormPerk', id, index },
        ),

      updatePricingStat: (id, statId, patch, coalesceKey) =>
        set(
          (s) => {
            const target = s.blocks.find((b) => b.id === id);
            if (!target || target.type !== 'pricing') return s;
            const current = target.stats.find((st) => st.id === statId);
            if (!current) return s;
            if (
              (patch.label === undefined || patch.label === current.label) &&
              (patch.value === undefined || patch.value === current.value)
            ) {
              return s;
            }
            const nextStats = target.stats.map((st) =>
              st.id === statId ? { ...st, ...patch } : st,
            );
            return commit(
              s,
              {
                blocks: patchBlock(s.blocks, id, (b) =>
                  b.type === 'pricing' ? { ...b, stats: nextStats } : b,
                ),
              },
              {},
              coalesceKey,
            );
          },
          undefined,
          { type: 'updatePricingStat', id, statId, patch },
        ),

      updatePricingPackage: (id, pkgId, patch, coalesceKey) =>
        set(
          (s) => {
            const target = s.blocks.find((b) => b.id === id);
            if (!target || target.type !== 'pricing') return s;
            const current = target.packages.find((p) => p.id === pkgId);
            if (!current) return s;
            const changed = (Object.keys(patch) as (keyof typeof patch)[]).some(
              (k) => patch[k] !== current[k],
            );
            if (!changed) return s;
            const nextPackages = target.packages.map((p) =>
              p.id === pkgId ? { ...p, ...patch } : p,
            );
            return commit(
              s,
              {
                blocks: patchBlock(s.blocks, id, (b) =>
                  b.type === 'pricing' ? { ...b, packages: nextPackages } : b,
                ),
              },
              {},
              coalesceKey,
            );
          },
          undefined,
          { type: 'updatePricingPackage', id, pkgId, patch },
        ),

      updateCarouselCourse: (id, courseId, patch, coalesceKey) =>
        set(
          (s) => {
            const target = s.blocks.find((b) => b.id === id);
            if (!target || target.type !== 'carousel') return s;
            const current = target.courses.find((c) => c.id === courseId);
            if (!current) return s;
            const changed = (Object.keys(patch) as (keyof typeof patch)[]).some(
              (k) => patch[k] !== current[k],
            );
            if (!changed) return s;
            const nextCourses = target.courses.map((c) =>
              c.id === courseId ? { ...c, ...patch } : c,
            );
            return commit(
              s,
              {
                blocks: patchBlock(s.blocks, id, (b) =>
                  b.type === 'carousel' ? { ...b, courses: nextCourses } : b,
                ),
              },
              {},
              coalesceKey,
            );
          },
          undefined,
          { type: 'updateCarouselCourse', id, courseId, patch },
        ),

      updateCarouselCourseStat: (id, courseId, statId, patch, coalesceKey) =>
        set(
          (s) => {
            const target = s.blocks.find((b) => b.id === id);
            if (!target || target.type !== 'carousel') return s;
            const course = target.courses.find((c) => c.id === courseId);
            if (!course) return s;
            const current = course.stats.find((st) => st.id === statId);
            if (!current) return s;
            if (
              (patch.label === undefined || patch.label === current.label) &&
              (patch.value === undefined || patch.value === current.value)
            ) {
              return s;
            }
            const nextCourses = target.courses.map((c) =>
              c.id === courseId
                ? {
                    ...c,
                    stats: c.stats.map((st) =>
                      st.id === statId ? { ...st, ...patch } : st,
                    ),
                  }
                : c,
            );
            return commit(
              s,
              {
                blocks: patchBlock(s.blocks, id, (b) =>
                  b.type === 'carousel' ? { ...b, courses: nextCourses } : b,
                ),
              },
              {},
              coalesceKey,
            );
          },
          undefined,
          { type: 'updateCarouselCourseStat', id, courseId, statId, patch },
        ),

      updateCarouselCourseTariff: (id, courseId, tariffId, patch, coalesceKey) =>
        set(
          (s) => {
            const target = s.blocks.find((b) => b.id === id);
            if (!target || target.type !== 'carousel') return s;
            const course = target.courses.find((c) => c.id === courseId);
            if (!course) return s;
            const current = course.tariffs.find((t) => t.id === tariffId);
            if (!current) return s;
            const changed = (Object.keys(patch) as (keyof typeof patch)[]).some(
              (k) => patch[k] !== current[k],
            );
            if (!changed) return s;
            const nextCourses = target.courses.map((c) =>
              c.id === courseId
                ? {
                    ...c,
                    tariffs: c.tariffs.map((t) =>
                      t.id === tariffId ? { ...t, ...patch } : t,
                    ),
                  }
                : c,
            );
            return commit(
              s,
              {
                blocks: patchBlock(s.blocks, id, (b) =>
                  b.type === 'carousel' ? { ...b, courses: nextCourses } : b,
                ),
              },
              {},
              coalesceKey,
            );
          },
          undefined,
          { type: 'updateCarouselCourseTariff', id, courseId, tariffId, patch },
        ),

      updateCourseGridCard: (id, cardId, patch, coalesceKey) =>
        set(
          (s) => {
            const target = s.blocks.find((b) => b.id === id);
            if (!target || target.type !== 'grid') return s;
            const current = target.cards.find((c) => c.id === cardId);
            if (!current) return s;
            const changed = (Object.keys(patch) as (keyof typeof patch)[]).some(
              (k) => patch[k] !== current[k],
            );
            if (!changed) return s;
            const nextCards = target.cards.map((c) =>
              c.id === cardId ? { ...c, ...patch } : c,
            );
            return commit(
              s,
              {
                blocks: patchBlock(s.blocks, id, (b) =>
                  b.type === 'grid' ? { ...b, cards: nextCards } : b,
                ),
              },
              {},
              coalesceKey,
            );
          },
          undefined,
          { type: 'updateCourseGridCard', id, cardId, patch },
        ),

      updatePlatformScreen: (id, screenId, patch, coalesceKey) =>
        set(
          (s) => {
            const target = s.blocks.find((b) => b.id === id);
            if (!target || target.type !== 'platform') return s;
            const current = target.screens.find((sc) => sc.id === screenId);
            if (!current) return s;
            const changed = (Object.keys(patch) as (keyof typeof patch)[]).some(
              (k) => patch[k] !== current[k],
            );
            if (!changed) return s;
            const nextScreens = target.screens.map((sc) =>
              sc.id === screenId ? { ...sc, ...patch } : sc,
            );
            return commit(
              s,
              {
                blocks: patchBlock(s.blocks, id, (b) =>
                  b.type === 'platform' ? { ...b, screens: nextScreens } : b,
                ),
              },
              {},
              coalesceKey,
            );
          },
          undefined,
          { type: 'updatePlatformScreen', id, screenId, patch },
        ),

      updatePlatformBullet: (id, bulletId, patch, coalesceKey) =>
        set(
          (s) => {
            const target = s.blocks.find((b) => b.id === id);
            if (!target || target.type !== 'platform') return s;
            const current = target.bullets.find((bl) => bl.id === bulletId);
            if (!current) return s;
            const changed = (Object.keys(patch) as (keyof typeof patch)[]).some(
              (k) => patch[k] !== current[k],
            );
            if (!changed) return s;
            const nextBullets = target.bullets.map((bl) =>
              bl.id === bulletId ? { ...bl, ...patch } : bl,
            );
            return commit(
              s,
              {
                blocks: patchBlock(s.blocks, id, (b) =>
                  b.type === 'platform' ? { ...b, bullets: nextBullets } : b,
                ),
              },
              {},
              coalesceKey,
            );
          },
          undefined,
          { type: 'updatePlatformBullet', id, bulletId, patch },
        ),

      updateStatsMetric: (id, metricId, patch, coalesceKey) =>
        set(
          (s) => {
            const target = s.blocks.find((b) => b.id === id);
            if (!target || target.type !== 'stats') return s;
            const current = target.metrics.find((m) => m.id === metricId);
            if (!current) return s;
            const changed = (Object.keys(patch) as (keyof typeof patch)[]).some(
              (k) => patch[k] !== current[k],
            );
            if (!changed) return s;
            const nextMetrics = target.metrics.map((m) =>
              m.id === metricId ? { ...m, ...patch } : m,
            );
            return commit(
              s,
              {
                blocks: patchBlock(s.blocks, id, (b) =>
                  b.type === 'stats' ? { ...b, metrics: nextMetrics } : b,
                ),
              },
              {},
              coalesceKey,
            );
          },
          undefined,
          { type: 'updateStatsMetric', id, metricId, patch },
        ),

      updateMeritsItem: (id, itemId, patch, coalesceKey) =>
        set(
          (s) => {
            const target = s.blocks.find((b) => b.id === id);
            if (!target || target.type !== 'merits') return s;
            const current = target.items.find((it) => it.id === itemId);
            if (!current) return s;
            const changed = (Object.keys(patch) as (keyof typeof patch)[]).some(
              (k) => patch[k] !== current[k],
            );
            if (!changed) return s;
            const nextItems = target.items.map((it) =>
              it.id === itemId ? { ...it, ...patch } : it,
            );
            return commit(
              s,
              {
                blocks: patchBlock(s.blocks, id, (b) =>
                  b.type === 'merits' ? { ...b, items: nextItems } : b,
                ),
              },
              {},
              coalesceKey,
            );
          },
          undefined,
          { type: 'updateMeritsItem', id, itemId, patch },
        ),

      updateMeritsLogo: (id, logoId, patch, coalesceKey) =>
        set(
          (s) => {
            const target = s.blocks.find((b) => b.id === id);
            if (!target || target.type !== 'merits') return s;
            const current = target.logos.find((l) => l.id === logoId);
            if (!current) return s;
            const changed = (Object.keys(patch) as (keyof typeof patch)[]).some(
              (k) => patch[k] !== current[k],
            );
            if (!changed) return s;
            const nextLogos = target.logos.map((l) =>
              l.id === logoId ? { ...l, ...patch } : l,
            );
            return commit(
              s,
              {
                blocks: patchBlock(s.blocks, id, (b) =>
                  b.type === 'merits' ? { ...b, logos: nextLogos } : b,
                ),
              },
              {},
              coalesceKey,
            );
          },
          undefined,
          { type: 'updateMeritsLogo', id, logoId, patch },
        ),

      updateStepsItem: (id, itemId, patch, coalesceKey) =>
        set(
          (s) => {
            const target = s.blocks.find((b) => b.id === id);
            if (!target || target.type !== 'steps') return s;
            const current = target.items.find((it) => it.id === itemId);
            if (!current) return s;
            const changed = (Object.keys(patch) as (keyof typeof patch)[]).some(
              (k) => patch[k] !== current[k],
            );
            if (!changed) return s;
            const nextItems = target.items.map((it) =>
              it.id === itemId ? { ...it, ...patch } : it,
            );
            return commit(
              s,
              {
                blocks: patchBlock(s.blocks, id, (b) =>
                  b.type === 'steps' ? { ...b, items: nextItems } : b,
                ),
              },
              {},
              coalesceKey,
            );
          },
          undefined,
          { type: 'updateStepsItem', id, itemId, patch },
        ),

      updateTeachersItem: (id, itemId, patch, coalesceKey) =>
        set(
          (s) => {
            const target = s.blocks.find((b) => b.id === id);
            if (!target || target.type !== 'teachers') return s;
            const current = target.items.find((it) => it.id === itemId);
            if (!current) return s;
            const changed = (Object.keys(patch) as (keyof typeof patch)[]).some(
              (k) => patch[k] !== current[k],
            );
            if (!changed) return s;
            const nextItems = target.items.map((it) =>
              it.id === itemId ? { ...it, ...patch } : it,
            );
            return commit(
              s,
              {
                blocks: patchBlock(s.blocks, id, (b) =>
                  b.type === 'teachers' ? { ...b, items: nextItems } : b,
                ),
              },
              {},
              coalesceKey,
            );
          },
          undefined,
          { type: 'updateTeachersItem', id, itemId, patch },
        ),

      updateFeaturesItem: (id, itemId, patch, coalesceKey) =>
        set(
          (s) => {
            const target = s.blocks.find((b) => b.id === id);
            if (!target || target.type !== 'features') return s;
            const current = target.items.find((it) => it.id === itemId);
            if (!current) return s;
            const changed = (Object.keys(patch) as (keyof typeof patch)[]).some(
              (k) => patch[k] !== current[k],
            );
            if (!changed) return s;
            const nextItems = target.items.map((it) =>
              it.id === itemId ? { ...it, ...patch } : it,
            );
            return commit(
              s,
              {
                blocks: patchBlock(s.blocks, id, (b) =>
                  b.type === 'features' ? { ...b, items: nextItems } : b,
                ),
              },
              {},
              coalesceKey,
            );
          },
          undefined,
          { type: 'updateFeaturesItem', id, itemId, patch },
        ),

      updateCoursesItem: (id, itemId, patch, coalesceKey) =>
        set(
          (s) => {
            const target = s.blocks.find((b) => b.id === id);
            if (!target || target.type !== 'courses') return s;
            const current = target.items.find((it) => it.id === itemId);
            if (!current) return s;
            const changed = (Object.keys(patch) as (keyof typeof patch)[]).some(
              (k) => patch[k] !== current[k],
            );
            if (!changed) return s;
            const nextItems = target.items.map((it) =>
              it.id === itemId ? { ...it, ...patch } : it,
            );
            return commit(
              s,
              {
                blocks: patchBlock(s.blocks, id, (b) =>
                  b.type === 'courses' ? { ...b, items: nextItems } : b,
                ),
              },
              {},
              coalesceKey,
            );
          },
          undefined,
          { type: 'updateCoursesItem', id, itemId, patch },
        ),

      updateReviewsItem: (id, itemId, patch, coalesceKey) =>
        set(
          (s) => {
            const target = s.blocks.find((b) => b.id === id);
            if (!target || target.type !== 'reviews') return s;
            const current = target.items.find((it) => it.id === itemId);
            if (!current) return s;
            const changed = (Object.keys(patch) as (keyof typeof patch)[]).some(
              (k) => patch[k] !== current[k],
            );
            if (!changed) return s;
            const nextItems = target.items.map((it) =>
              it.id === itemId ? { ...it, ...patch } : it,
            );
            return commit(
              s,
              {
                blocks: patchBlock(s.blocks, id, (b) =>
                  b.type === 'reviews' ? { ...b, items: nextItems } : b,
                ),
              },
              {},
              coalesceKey,
            );
          },
          undefined,
          { type: 'updateReviewsItem', id, itemId, patch },
        ),

      updateLocationsItem: (id, itemId, patch, coalesceKey) =>
        set(
          (s) => {
            const target = s.blocks.find((b) => b.id === id);
            if (!target || target.type !== 'locations') return s;
            const current = target.items.find((it) => it.id === itemId);
            if (!current) return s;
            const changed = (Object.keys(patch) as (keyof typeof patch)[]).some(
              (k) => patch[k] !== current[k],
            );
            if (!changed) return s;
            const nextItems = target.items.map((it) =>
              it.id === itemId ? { ...it, ...patch } : it,
            );
            return commit(
              s,
              {
                blocks: patchBlock(s.blocks, id, (b) =>
                  b.type === 'locations' ? { ...b, items: nextItems } : b,
                ),
              },
              {},
              coalesceKey,
            );
          },
          undefined,
          { type: 'updateLocationsItem', id, itemId, patch },
        ),

      updateTextPhotoFact: (id, factId, patch, coalesceKey) =>
        set(
          (s) => {
            const target = s.blocks.find((b) => b.id === id);
            if (!target || target.type !== 'textPhoto') return s;
            const current = target.facts.find((f) => f.id === factId);
            if (!current) return s;
            const changed = (Object.keys(patch) as (keyof typeof patch)[]).some(
              (k) => patch[k] !== current[k],
            );
            if (!changed) return s;
            const nextFacts = target.facts.map((f) =>
              f.id === factId ? { ...f, ...patch } : f,
            );
            return commit(
              s,
              {
                blocks: patchBlock(s.blocks, id, (b) =>
                  b.type === 'textPhoto' ? { ...b, facts: nextFacts } : b,
                ),
              },
              {},
              coalesceKey,
            );
          },
          undefined,
          { type: 'updateTextPhotoFact', id, factId, patch },
        ),

      updateZigzagItem: (id, itemId, patch, coalesceKey) =>
        set(
          (s) => {
            const target = s.blocks.find((b) => b.id === id);
            if (!target || target.type !== 'zigzag') return s;
            const current = target.items.find((item) => item.id === itemId);
            if (!current) return s;
            const changed = (Object.keys(patch) as (keyof typeof patch)[]).some(
              (k) => patch[k] !== current[k],
            );
            if (!changed) return s;
            const nextItems = target.items.map((item) =>
              item.id === itemId ? { ...item, ...patch } : item,
            );
            return commit(
              s,
              {
                blocks: patchBlock(s.blocks, id, (b) =>
                  b.type === 'zigzag' ? { ...b, items: nextItems } : b,
                ),
              },
              {},
              coalesceKey,
            );
          },
          undefined,
          { type: 'updateZigzagItem', id, itemId, patch },
        ),

      updateCardsGridItem: (id, itemId, patch, coalesceKey) =>
        set(
          (s) => {
            const target = s.blocks.find((b) => b.id === id);
            if (!target || target.type !== 'cardsGrid') return s;
            const current = target.items.find((item) => item.id === itemId);
            if (!current) return s;
            const changed = (Object.keys(patch) as (keyof typeof patch)[]).some(
              (k) => patch[k] !== current[k],
            );
            if (!changed) return s;
            const nextItems = target.items.map((item) =>
              item.id === itemId ? { ...item, ...patch } : item,
            );
            return commit(
              s,
              {
                blocks: patchBlock(s.blocks, id, (b) =>
                  b.type === 'cardsGrid' ? { ...b, items: nextItems } : b,
                ),
              },
              {},
              coalesceKey,
            );
          },
          undefined,
          { type: 'updateCardsGridItem', id, itemId, patch },
        ),

      updateTabsItem: (id, itemId, patch, coalesceKey) =>
        set(
          (s) => {
            const target = s.blocks.find((b) => b.id === id);
            if (!target || target.type !== 'tabs') return s;
            const current = target.items.find((item) => item.id === itemId);
            if (!current) return s;
            const changed = (Object.keys(patch) as (keyof typeof patch)[]).some(
              (k) => patch[k] !== current[k],
            );
            if (!changed) return s;
            const nextItems = target.items.map((item) =>
              item.id === itemId ? { ...item, ...patch } : item,
            );
            return commit(
              s,
              {
                blocks: patchBlock(s.blocks, id, (b) =>
                  b.type === 'tabs' ? { ...b, items: nextItems } : b,
                ),
              },
              {},
              coalesceKey,
            );
          },
          undefined,
          { type: 'updateTabsItem', id, itemId, patch },
        ),

      updateChecklistItem: (id, itemId, patch, coalesceKey) =>
        set(
          (s) => {
            const target = s.blocks.find((b) => b.id === id);
            if (!target || target.type !== 'checklist') return s;
            const current = target.items.find((item) => item.id === itemId);
            if (!current) return s;
            const changed = (Object.keys(patch) as (keyof typeof patch)[]).some(
              (k) => patch[k] !== current[k],
            );
            if (!changed) return s;
            const nextItems = target.items.map((item) =>
              item.id === itemId ? { ...item, ...patch } : item,
            );
            return commit(
              s,
              {
                blocks: patchBlock(s.blocks, id, (b) =>
                  b.type === 'checklist' ? { ...b, items: nextItems } : b,
                ),
              },
              {},
              coalesceKey,
            );
          },
          undefined,
          { type: 'updateChecklistItem', id, itemId, patch },
        ),

      updateAudienceItem: (id, itemId, patch, coalesceKey) =>
        set(
          (s) => {
            const target = s.blocks.find((b) => b.id === id);
            if (!target || target.type !== 'audience') return s;
            const current = target.items.find((item) => item.id === itemId);
            if (!current) return s;
            const changed = (Object.keys(patch) as (keyof typeof patch)[]).some(
              (k) => patch[k] !== current[k],
            );
            if (!changed) return s;
            const nextItems = target.items.map((item) =>
              item.id === itemId ? { ...item, ...patch } : item,
            );
            return commit(
              s,
              {
                blocks: patchBlock(s.blocks, id, (b) =>
                  b.type === 'audience' ? { ...b, items: nextItems } : b,
                ),
              },
              {},
              coalesceKey,
            );
          },
          undefined,
          { type: 'updateAudienceItem', id, itemId, patch },
        ),

      updateAuthorAchievement: (id, itemId, patch, coalesceKey) =>
        set(
          (s) => {
            const target = s.blocks.find((b) => b.id === id);
            if (!target || target.type !== 'author') return s;
            const current = target.achievements.find((item) => item.id === itemId);
            if (!current) return s;
            const changed = (Object.keys(patch) as (keyof typeof patch)[]).some(
              (k) => patch[k] !== current[k],
            );
            if (!changed) return s;
            const nextAchievements = target.achievements.map((item) =>
              item.id === itemId ? { ...item, ...patch } : item,
            );
            return commit(
              s,
              {
                blocks: patchBlock(s.blocks, id, (b) =>
                  b.type === 'author' ? { ...b, achievements: nextAchievements } : b,
                ),
              },
              {},
              coalesceKey,
            );
          },
          undefined,
          { type: 'updateAuthorAchievement', id, itemId, patch },
        ),

      updateContactsItem: (id, itemId, patch, coalesceKey) =>
        set(
          (s) => {
            const target = s.blocks.find((b) => b.id === id);
            if (!target || target.type !== 'contacts') return s;
            const current = target.items.find((it) => it.id === itemId);
            if (!current) return s;
            const changed = (Object.keys(patch) as (keyof typeof patch)[]).some(
              (k) => patch[k] !== current[k],
            );
            if (!changed) return s;
            const nextItems = target.items.map((it) =>
              it.id === itemId ? { ...it, ...patch } : it,
            );
            return commit(
              s,
              {
                blocks: patchBlock(s.blocks, id, (b) =>
                  b.type === 'contacts' ? { ...b, items: nextItems } : b,
                ),
              },
              {},
              coalesceKey,
            );
          },
          undefined,
          { type: 'updateContactsItem', id, itemId, patch },
        ),

      updateFaqItem: (id, itemId, patch, coalesceKey) =>
        set(
          (s) => {
            const target = s.blocks.find((b) => b.id === id);
            if (!target || target.type !== 'faq') return s;
            const current = target.items.find((it) => it.id === itemId);
            if (!current) return s;
            const changed = (Object.keys(patch) as (keyof typeof patch)[]).some(
              (k) => patch[k] !== current[k],
            );
            if (!changed) return s;
            const nextItems = target.items.map((it) =>
              it.id === itemId ? { ...it, ...patch } : it,
            );
            return commit(
              s,
              {
                blocks: patchBlock(s.blocks, id, (b) =>
                  b.type === 'faq' ? { ...b, items: nextItems } : b,
                ),
              },
              {},
              coalesceKey,
            );
          },
          undefined,
          { type: 'updateFaqItem', id, itemId, patch },
        ),

      updateMenuItem: (id, itemId, patch, coalesceKey) =>
        set(
          (s) => {
            const target = s.blocks.find((b) => b.id === id);
            if (!target || target.type !== 'menu') return s;
            const current = target.items.find((it) => it.id === itemId);
            if (!current) return s;
            const changed = (Object.keys(patch) as (keyof typeof patch)[]).some(
              (k) => patch[k] !== current[k],
            );
            if (!changed) return s;
            const nextItems = target.items.map((it) =>
              it.id === itemId ? { ...it, ...patch } : it,
            );
            return commit(
              s,
              {
                blocks: patchBlock(s.blocks, id, (b) =>
                  b.type === 'menu' ? { ...b, items: nextItems } : b,
                ),
              },
              {},
              coalesceKey,
            );
          },
          undefined,
          { type: 'updateMenuItem', id, itemId, patch },
        ),

      updateAnchorMenuItem: (id, itemId, patch, coalesceKey) =>
        set(
          (s) => {
            const target = s.blocks.find((b) => b.id === id);
            if (!target || target.type !== 'anchorMenu') return s;
            const current = target.items.find((it) => it.id === itemId);
            if (!current) return s;
            const changed = (Object.keys(patch) as (keyof typeof patch)[]).some(
              (k) => patch[k] !== current[k],
            );
            if (!changed) return s;
            return commit(
              s,
              {
                blocks: patchBlock(s.blocks, id, (b) =>
                  b.type === 'anchorMenu'
                    ? {
                        ...b,
                        items: b.items.map((it) => (it.id === itemId ? { ...it, ...patch } : it)),
                      }
                    : b,
                ),
              },
              {},
              coalesceKey,
            );
          },
          undefined,
          { type: 'updateAnchorMenuItem', id, itemId, patch },
        ),

      updateTextColsItem: (id, itemId, patch, coalesceKey) =>
        set(
          (s) => {
            const target = s.blocks.find((b) => b.id === id);
            if (!target || target.type !== 'textCols') return s;
            const current = target.items.find((it) => it.id === itemId);
            if (!current) return s;
            const changed = (Object.keys(patch) as (keyof typeof patch)[]).some(
              (k) => patch[k] !== current[k],
            );
            if (!changed) return s;
            const nextItems = target.items.map((it) =>
              it.id === itemId ? { ...it, ...patch } : it,
            );
            return commit(
              s,
              {
                blocks: patchBlock(s.blocks, id, (b) =>
                  b.type === 'textCols' ? { ...b, items: nextItems } : b,
                ),
              },
              {},
              coalesceKey,
            );
          },
          undefined,
          { type: 'updateTextColsItem', id, itemId, patch },
        ),

      updateGalleryItem: (id, itemId, patch, coalesceKey) =>
        set(
          (s) => {
            const target = s.blocks.find((b) => b.id === id);
            if (!target || target.type !== 'gallery') return s;
            const current = target.items.find((it) => it.id === itemId);
            if (!current) return s;
            const changed = (Object.keys(patch) as (keyof typeof patch)[]).some(
              (k) => patch[k] !== current[k],
            );
            if (!changed) return s;
            const nextItems = target.items.map((it) =>
              it.id === itemId ? { ...it, ...patch } : it,
            );
            return commit(
              s,
              {
                blocks: patchBlock(s.blocks, id, (b) =>
                  b.type === 'gallery' ? { ...b, items: nextItems } : b,
                ),
              },
              {},
              coalesceKey,
            );
          },
          undefined,
          { type: 'updateGalleryItem', id, itemId, patch },
        ),

      updateMediaPhoto: (id, photoId, patch, coalesceKey) =>
        set(
          (s) => {
            const target = s.blocks.find((b) => b.id === id);
            if (!target || target.type !== 'media') return s;
            const current = target.photos.find((p) => p.id === photoId);
            if (!current) return s;
            const changed = (Object.keys(patch) as (keyof typeof patch)[]).some(
              (k) => patch[k] !== current[k],
            );
            if (!changed) return s;
            const nextPhotos = target.photos.map((p) =>
              p.id === photoId ? { ...p, ...patch } : p,
            );
            return commit(
              s,
              {
                blocks: patchBlock(s.blocks, id, (b) =>
                  b.type === 'media' ? { ...b, photos: nextPhotos } : b,
                ),
              },
              {},
              coalesceKey,
            );
          },
          undefined,
          { type: 'updateMediaPhoto', id, photoId, patch },
        ),

      updatePricingTablePlan: (id, planId, patch, coalesceKey) =>
        set(
          (s) => {
            const target = s.blocks.find((b) => b.id === id);
            if (!target || target.type !== 'pricingTable') return s;
            const current = target.plans.find((p) => p.id === planId);
            if (!current) return s;
            const changed = (Object.keys(patch) as (keyof typeof patch)[]).some(
              (k) => patch[k] !== current[k],
            );
            if (!changed) return s;
            const nextPlans = target.plans.map((p) =>
              p.id === planId ? { ...p, ...patch } : p,
            );
            return commit(
              s,
              {
                blocks: patchBlock(s.blocks, id, (b) =>
                  b.type === 'pricingTable' ? { ...b, plans: nextPlans } : b,
                ),
              },
              {},
              coalesceKey,
            );
          },
          undefined,
          { type: 'updatePricingTablePlan', id, planId, patch },
        ),

      updatePricingTableRow: (id, rowId, patch, coalesceKey) =>
        set(
          (s) => {
            const target = s.blocks.find((b) => b.id === id);
            if (!target || target.type !== 'pricingTable') return s;
            const current = target.rows.find((r) => r.id === rowId);
            if (!current) return s;
            const nextRows = target.rows.map((r) =>
              r.id === rowId ? { ...r, ...patch } : r,
            );
            return commit(
              s,
              {
                blocks: patchBlock(s.blocks, id, (b) =>
                  b.type === 'pricingTable' ? { ...b, rows: nextRows } : b,
                ),
              },
              {},
              coalesceKey,
            );
          },
          undefined,
          { type: 'updatePricingTableRow', id, rowId, patch },
        ),

      updateLogosItem: (id, itemId, patch, coalesceKey) =>
        set(
          (s) => {
            const target = s.blocks.find((b) => b.id === id);
            if (!target || target.type !== 'logos') return s;
            const current = target.items.find((it) => it.id === itemId);
            if (!current) return s;
            const nextItems = target.items.map((it) =>
              it.id === itemId ? { ...it, ...patch } : it,
            );
            return commit(
              s,
              {
                blocks: patchBlock(s.blocks, id, (b) =>
                  b.type === 'logos' ? { ...b, items: nextItems } : b,
                ),
              },
              {},
              coalesceKey,
            );
          },
          undefined,
          { type: 'updateLogosItem', id, itemId, patch },
        ),

      updateScheduleItem: (id, itemId, patch, coalesceKey) =>
        set(
          (s) => {
            const target = s.blocks.find((b) => b.id === id);
            if (!target || target.type !== 'schedule') return s;
            const current = target.items.find((it) => it.id === itemId);
            if (!current) return s;
            const changed = (Object.keys(patch) as (keyof typeof patch)[]).some(
              (k) => patch[k] !== current[k],
            );
            if (!changed) return s;
            const nextItems = target.items.map((it) =>
              it.id === itemId ? { ...it, ...patch } : it,
            );
            return commit(
              s,
              {
                blocks: patchBlock(s.blocks, id, (b) =>
                  b.type === 'schedule' ? { ...b, items: nextItems } : b,
                ),
              },
              {},
              coalesceKey,
            );
          },
          undefined,
          { type: 'updateScheduleItem', id, itemId, patch },
        ),

      updateBeforeAfterItem: (id, side, itemId, text, coalesceKey) =>
        set(
          (s) => {
            const target = s.blocks.find((b) => b.id === id);
            if (!target || target.type !== 'beforeAfter') return s;
            const list = side === 'left' ? target.leftItems : target.rightItems;
            const current = list.find((it) => it.id === itemId);
            if (!current || current.text === text) return s;
            const nextList = list.map((it) => (it.id === itemId ? { ...it, text } : it));
            return commit(
              s,
              {
                blocks: patchBlock(s.blocks, id, (b) =>
                  b.type === 'beforeAfter'
                    ? side === 'left'
                      ? { ...b, leftItems: nextList }
                      : { ...b, rightItems: nextList }
                    : b,
                ),
              },
              {},
              coalesceKey,
            );
          },
          undefined,
          { type: 'updateBeforeAfterItem', id, side, itemId, text },
        ),

      updateBonusItem: (id, itemId, patch, coalesceKey) =>
        set(
          (s) => {
            const target = s.blocks.find((b) => b.id === id);
            if (!target || target.type !== 'bonuses') return s;
            const current = target.items.find((it) => it.id === itemId);
            if (!current) return s;
            const changed = Object.entries(patch).some(
              ([key, val]) => current[key as keyof Omit<BonusItem, 'id'>] !== val,
            );
            if (!changed) return s;
            const nextItems = target.items.map((it) =>
              it.id === itemId ? { ...it, ...patch } : it,
            );
            return commit(
              s,
              {
                blocks: patchBlock(s.blocks, id, (b) =>
                  b.type === 'bonuses' ? { ...b, items: nextItems } : b,
                ),
              },
              {},
              coalesceKey,
            );
          },
          undefined,
          { type: 'updateBonusItem', id, itemId, patch },
        ),

      updateCertificatePoint: (id, pointId, text, coalesceKey) =>
        set(
          (s) => {
            const target = s.blocks.find((b) => b.id === id);
            if (!target || target.type !== 'certificate') return s;
            const current = target.points.find((pt) => pt.id === pointId);
            if (!current || current.text === text) return s;
            const nextPoints = target.points.map((pt) =>
              pt.id === pointId ? { ...pt, text } : pt,
            );
            return commit(
              s,
              {
                blocks: patchBlock(s.blocks, id, (b) =>
                  b.type === 'certificate' ? { ...b, points: nextPoints } : b,
                ),
              },
              {},
              coalesceKey,
            );
          },
          undefined,
          { type: 'updateCertificatePoint', id, pointId, text },
        ),

      updateMarqueeItem: (id, itemId, text, coalesceKey) =>
        set(
          (s) => {
            const target = s.blocks.find((b) => b.id === id);
            if (!target || target.type !== 'marquee') return s;
            const current = target.items.find((item) => item.id === itemId);
            if (!current || current.text === text) return s;
            const nextItems = target.items.map((item) =>
              item.id === itemId ? { ...item, text } : item,
            );
            return commit(
              s,
              {
                blocks: patchBlock(s.blocks, id, (b) =>
                  b.type === 'marquee' ? { ...b, items: nextItems } : b,
                ),
              },
              {},
              coalesceKey,
            );
          },
          undefined,
          { type: 'updateMarqueeItem', id, itemId, text },
        ),

      updateFilesItem: (id, itemId, patch, coalesceKey) =>
        set(
          (s) => {
            const target = s.blocks.find((b) => b.id === id);
            if (!target || target.type !== 'files') return s;
            const current = target.items.find((item) => item.id === itemId);
            if (!current) return s;
            const changed = (Object.keys(patch) as (keyof Omit<FilesItem, 'id'>)[]).some(
              (k) => patch[k] !== undefined && current[k] !== patch[k],
            );
            if (!changed) return s;
            const nextItems = target.items.map((item) =>
              item.id === itemId ? { ...item, ...patch } : item,
            );
            return commit(
              s,
              {
                blocks: patchBlock(s.blocks, id, (b) =>
                  b.type === 'files' ? { ...b, items: nextItems } : b,
                ),
              },
              {},
              coalesceKey,
            );
          },
          undefined,
          { type: 'updateFilesItem', id, itemId, patch },
        ),

      updateTableRow: (id, rowId, patch, coalesceKey) =>
        set(
          (s) => {
            const target = s.blocks.find((b) => b.id === id);
            if (!target || target.type !== 'table') return s;
            const current = target.rows.find((row) => row.id === rowId);
            if (!current) return s;
            const changed = (Object.keys(patch) as (keyof Omit<TableRow, 'id'>)[]).some(
              (k) => patch[k] !== undefined && current[k] !== patch[k],
            );
            if (!changed) return s;
            const nextRows = target.rows.map((row) =>
              row.id === rowId ? { ...row, ...patch } : row,
            );
            return commit(
              s,
              {
                blocks: patchBlock(s.blocks, id, (b) =>
                  b.type === 'table' ? { ...b, rows: nextRows } : b,
                ),
              },
              {},
              coalesceKey,
            );
          },
          undefined,
          { type: 'updateTableRow', id, rowId, patch },
        ),

      updateQuizQuestion: (id, questionId, patch, coalesceKey) =>
        set(
          (s) => {
            const target = s.blocks.find((b) => b.id === id);
            if (!target || target.type !== 'quiz') return s;
            const current = target.questions.find((q) => q.id === questionId);
            if (!current) return s;
            const changed = (Object.keys(patch) as (keyof Omit<QuizQuestion, 'id'>)[]).some(
              (k) => patch[k] !== undefined && current[k] !== patch[k],
            );
            if (!changed) return s;
            const nextQuestions = target.questions.map((q) =>
              q.id === questionId ? { ...q, ...patch } : q,
            );
            return commit(
              s,
              {
                blocks: patchBlock(s.blocks, id, (b) =>
                  b.type === 'quiz' ? { ...b, questions: nextQuestions } : b,
                ),
              },
              {},
              coalesceKey,
            );
          },
          undefined,
          { type: 'updateQuizQuestion', id, questionId, patch },
        ),

      updateQuizBullet: (id, bulletId, patch, coalesceKey) =>
        set(
          (s) => {
            const target = s.blocks.find((b) => b.id === id);
            if (!target || target.type !== 'quiz') return s;
            const current = target.bullets.find((bul) => bul.id === bulletId);
            if (!current) return s;
            const changed = (Object.keys(patch) as (keyof Omit<QuizBullet, 'id'>)[]).some(
              (k) => patch[k] !== undefined && current[k] !== patch[k],
            );
            if (!changed) return s;
            const nextBullets = target.bullets.map((bul) =>
              bul.id === bulletId ? { ...bul, ...patch } : bul,
            );
            return commit(
              s,
              {
                blocks: patchBlock(s.blocks, id, (b) =>
                  b.type === 'quiz' ? { ...b, bullets: nextBullets } : b,
                ),
              },
              {},
              coalesceKey,
            );
          },
          undefined,
          { type: 'updateQuizBullet', id, bulletId, patch },
        ),

      updateCalculatorDiscount: (id, discountId, patch, coalesceKey) =>
        set(
          (s) => {
            const target = s.blocks.find((b) => b.id === id);
            if (!target || target.type !== 'calculator') return s;
            const current = target.discounts.find((d) => d.id === discountId);
            if (!current) return s;
            const changed = (Object.keys(patch) as (keyof Omit<CalculatorDiscount, 'id'>)[]).some(
              (k) => patch[k] !== undefined && current[k] !== patch[k],
            );
            if (!changed) return s;
            const nextDiscounts = target.discounts.map((d) =>
              d.id === discountId ? { ...d, ...patch } : d,
            );
            return commit(
              s,
              {
                blocks: patchBlock(s.blocks, id, (b) =>
                  b.type === 'calculator' ? { ...b, discounts: nextDiscounts } : b,
                ),
              },
              {},
              coalesceKey,
            );
          },
          undefined,
          { type: 'updateCalculatorDiscount', id, discountId, patch },
        ),

      updateGroupItem: (id, groupId, patch, coalesceKey) =>
        set(
          (s) => {
            const target = s.blocks.find((b) => b.id === id);
            if (!target || target.type !== 'groups') return s;
            const current = target.groups.find((g) => g.id === groupId);
            if (!current) return s;
            const changed = (Object.keys(patch) as (keyof Omit<GroupItem, 'id'>)[]).some(
              (k) => patch[k] !== undefined && current[k] !== patch[k],
            );
            if (!changed) return s;
            const nextGroups = target.groups.map((g) =>
              g.id === groupId ? { ...g, ...patch } : g,
            );
            return commit(
              s,
              {
                blocks: patchBlock(s.blocks, id, (b) =>
                  b.type === 'groups' ? { ...b, groups: nextGroups } : b,
                ),
              },
              {},
              coalesceKey,
            );
          },
          undefined,
          { type: 'updateGroupItem', id, groupId, patch },
        ),

      updateVideoReviewItem: (id, itemId, patch, coalesceKey) =>
        set(
          (s) => {
            const target = s.blocks.find((b) => b.id === id);
            if (!target || target.type !== 'videoReviews') return s;
            const current = target.items.find((it) => it.id === itemId);
            if (!current) return s;
            const changed = (Object.keys(patch) as (keyof Omit<VideoReviewItem, 'id'>)[]).some(
              (k) => patch[k] !== undefined && current[k] !== patch[k],
            );
            if (!changed) return s;
            const nextItems = target.items.map((it) =>
              it.id === itemId ? { ...it, ...patch } : it,
            );
            return commit(
              s,
              {
                blocks: patchBlock(s.blocks, id, (b) =>
                  b.type === 'videoReviews' ? { ...b, items: nextItems } : b,
                ),
              },
              {},
              coalesceKey,
            );
          },
          undefined,
          { type: 'updateVideoReviewItem', id, itemId, patch },
        ),

      updateRatingItem: (id, itemId, patch, coalesceKey) =>
        set(
          (s) => {
            const target = s.blocks.find((b) => b.id === id);
            if (!target || target.type !== 'ratings') return s;
            const current = target.items.find((it) => it.id === itemId);
            if (!current) return s;
            const changed = (Object.keys(patch) as (keyof Omit<RatingItem, 'id'>)[]).some(
              (k) => patch[k] !== undefined && current[k] !== patch[k],
            );
            if (!changed) return s;
            const nextItems = target.items.map((it) =>
              it.id === itemId ? { ...it, ...patch } : it,
            );
            return commit(
              s,
              {
                blocks: patchBlock(s.blocks, id, (b) =>
                  b.type === 'ratings' ? { ...b, items: nextItems } : b,
                ),
              },
              {},
              coalesceKey,
            );
          },
          undefined,
          { type: 'updateRatingItem', id, itemId, patch },
        ),

      updateGuaranteeItem: (id, itemId, patch, coalesceKey) =>
        set(
          (s) => {
            const target = s.blocks.find((b) => b.id === id);
            if (!target || target.type !== 'guarantee') return s;
            const current = target.items.find((it) => it.id === itemId);
            if (!current) return s;
            const changed = (Object.keys(patch) as (keyof Omit<GuaranteeItem, 'id'>)[]).some(
              (k) => patch[k] !== undefined && current[k] !== patch[k],
            );
            if (!changed) return s;
            const nextItems = target.items.map((it) =>
              it.id === itemId ? { ...it, ...patch } : it,
            );
            return commit(
              s,
              {
                blocks: patchBlock(s.blocks, id, (b) =>
                  b.type === 'guarantee' ? { ...b, items: nextItems } : b,
                ),
              },
              {},
              coalesceKey,
            );
          },
          undefined,
          { type: 'updateGuaranteeItem', id, itemId, patch },
        ),

      updateSalariesItem: (id, itemId, patch, coalesceKey) =>
        set(
          (s) => {
            const target = s.blocks.find((b) => b.id === id);
            if (!target || target.type !== 'salaries') return s;
            const current = target.items.find((it) => it.id === itemId);
            if (!current) return s;
            const changed = (Object.keys(patch) as (keyof Omit<SalariesItem, 'id'>)[]).some(
              (k) => patch[k] !== undefined && current[k] !== patch[k],
            );
            if (!changed) return s;
            const nextItems = target.items.map((it) =>
              it.id === itemId ? { ...it, ...patch } : it,
            );
            return commit(
              s,
              {
                blocks: patchBlock(s.blocks, id, (b) =>
                  b.type === 'salaries' ? { ...b, items: nextItems } : b,
                ),
              },
              {},
              coalesceKey,
            );
          },
          undefined,
          { type: 'updateSalariesItem', id, itemId, patch },
        ),

      updateRoadmapItem: (id, itemId, patch, coalesceKey) =>
        set(
          (s) => {
            const target = s.blocks.find((b) => b.id === id);
            if (!target || target.type !== 'roadmap') return s;
            const current = target.items.find((it) => it.id === itemId);
            if (!current) return s;
            const changed = (Object.keys(patch) as (keyof Omit<RoadmapItem, 'id'>)[]).some(
              (k) => patch[k] !== undefined && current[k] !== patch[k],
            );
            if (!changed) return s;
            const nextItems = target.items.map((it) =>
              it.id === itemId ? { ...it, ...patch } : it,
            );
            return commit(
              s,
              {
                blocks: patchBlock(s.blocks, id, (b) =>
                  b.type === 'roadmap' ? { ...b, items: nextItems } : b,
                ),
              },
              {},
              coalesceKey,
            );
          },
          undefined,
          { type: 'updateRoadmapItem', id, itemId, patch },
        ),

      updateArticlesItem: (id, itemId, patch, coalesceKey) =>
        set(
          (s) => {
            const target = s.blocks.find((b) => b.id === id);
            if (!target || target.type !== 'articles') return s;
            const current = target.items.find((it) => it.id === itemId);
            if (!current) return s;
            const changed = (Object.keys(patch) as (keyof Omit<ArticlesItem, 'id'>)[]).some(
              (k) => patch[k] !== undefined && current[k] !== patch[k],
            );
            if (!changed) return s;
            const nextItems = target.items.map((it) =>
              it.id === itemId ? { ...it, ...patch } : it,
            );
            return commit(
              s,
              {
                blocks: patchBlock(s.blocks, id, (b) =>
                  b.type === 'articles' ? { ...b, items: nextItems } : b,
                ),
              },
              {},
              coalesceKey,
            );
          },
          undefined,
          { type: 'updateArticlesItem', id, itemId, patch },
        ),

      setElementBox: (id, el, box) =>
        set(
          (s) => {
            const block = s.blocks.find((b) => b.id === id);
            if (!block) return s;
            const current = getElementBoxForDevice(block, s.device, el);
            const offset = box.offset ?? current.offset;
            const size = box.size ?? current.size;
            // Жест без реальных изменений не должен попадать в историю
            if (sameOffset(current.offset, offset) && sameSize(current.size, size)) return s;
            return commit(s, {
              blocks: patchBlock(s.blocks, id, (b) =>
                setElementBoxForDevice(b, s.device, el, { offset, size }),
              ),
            });
          },
          undefined,
          { type: 'setElementBox', id, el, box },
        ),

      resetBlockBoxes: (id, targetDevice) =>
        set(
          (s) => {
            const block = s.blocks.find((b) => b.id === id);
            if (!block) return s;
            const device = targetDevice ?? s.device;
            if (!hasDeviceBoxOverrides(block, device)) return s;
            return commit(s, {
              blocks: patchBlock(s.blocks, id, (b) => resetDeviceBoxes(b, device)),
            });
          },
          undefined,
          { type: 'resetBlockBoxes', id, targetDevice },
        ),

      moveBlock: (id, dir) =>
        set(
          (s) => {
            const i = s.blocks.findIndex((b) => b.id === id);
            const j = i + dir;
            if (i < 0 || j < 0 || j >= s.blocks.length) return s;
            const next = [...s.blocks];
            [next[i], next[j]] = [next[j], next[i]];
            return commit(s, { blocks: next });
          },
          undefined,
          { type: 'moveBlock', id, dir },
        ),

      moveBlockTo: (id, to) =>
        set(
          (s) => {
            const from = s.blocks.findIndex((b) => b.id === id);
            if (from < 0) return s;
            const target = to > from ? to - 1 : to;
            if (target === from) return s;
            const next = [...s.blocks];
            const [item] = next.splice(from, 1);
            next.splice(target, 0, item);
            return commit(s, { blocks: next });
          },
          undefined,
          'moveBlockTo',
        ),

      duplicateBlock: (id) =>
        set(
          (s) => {
            const i = s.blocks.findIndex((b) => b.id === id);
            if (i < 0) return s;
            const copy: LandingBlock = { ...structuredClone(s.blocks[i]), id: crypto.randomUUID() };
            const next = [...s.blocks];
            next.splice(i + 1, 0, copy);
            return commit(s, { blocks: next }, { selectedBlockId: copy.id });
          },
          undefined,
          { type: 'duplicateBlock', id },
        ),

      removeBlock: (id) =>
        set(
          (s) => {
            const blocks = s.blocks.filter((b) => b.id !== id);
            const selectedBlockId =
              s.selectedBlockId === id ? (blocks[0]?.id ?? null) : s.selectedBlockId;
            return commit(s, { blocks }, { selectedBlockId });
          },
          undefined,
          { type: 'removeBlock', id },
        ),

      toggleBlockHidden: (id) =>
        set(
          (s) => {
            if (!s.blocks.some((b) => b.id === id)) return s;
            return commit(s, {
              blocks: patchBlock(s.blocks, id, (b) => ({ ...b, hidden: !b.hidden })),
            });
          },
          undefined,
          { type: 'toggleBlockHidden', id },
        ),
    }),
    {
      name: 'LandingBuilder',
      enabled: import.meta.env.DEV,
    },
  ),
);
