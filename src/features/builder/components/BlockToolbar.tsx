import {
  ArrowDown,
  ArrowLeftRight,
  ArrowUp,
  Copy,
  Eye,
  EyeOff,
  Trash2,
} from 'lucide-react';
import type { LandingBlock } from '../../../../core/types';
import {
  buildCarouselPresetPatch,
  CAROUSEL_PRESETS,
  findCarouselPreset,
} from '../blocks/carousel/presets';
import {
  buildCourseGridPresetPatch,
  COURSE_GRID_PRESETS,
  findCourseGridPreset,
} from '../blocks/courseGrid/presets';
import { COVER_PRESETS, findPreset, getCoverPresetLabel } from '../blocks/cover/presets';
import {
  buildCtaPresetPatch,
  CTA_PRESETS,
  findCtaPreset,
  getCtaPresetLabel,
} from '../blocks/cta/presets';
import {
  buildLeadFormPresetPatch,
  findLeadFormPreset,
  getLeadFormPresetLabel,
  LEAD_FORM_PRESETS,
} from '../blocks/leadForm/presets';
import {
  buildPlatformPresetPatch,
  findPlatformPreset,
  getPlatformPresetLabel,
  PLATFORM_PRESETS,
} from '../blocks/platform/presets';
import {
  buildPricingPresetPatch,
  findPricingPreset,
  getPricingPresetLabel,
  PRICING_PRESETS,
} from '../blocks/pricing/presets';
import {
  buildStatsPresetPatch,
  findStatsPreset,
  getStatsPresetLabel,
  STATS_PRESETS,
} from '../blocks/stats/presets';
import {
  buildMeritsPresetPatch,
  findMeritsPreset,
  MERITS_PRESETS,
} from '../blocks/merits/presets';
import {
  buildStepsPresetPatch,
  findStepsPreset,
  STEPS_PRESETS,
} from '../blocks/steps/presets';
import {
  buildTeachersPresetPatch,
  findTeachersPreset,
  TEACHERS_PRESETS,
} from '../blocks/teachers/presets';
import {
  buildHeadingPresetPatch,
  findHeadingPreset,
  HEADING_PRESETS,
} from '../blocks/heading/presets';
import {
  buildFeaturesPresetPatch,
  findFeaturesPreset,
  getFeaturesPresetLabel,
  FEATURES_PRESETS,
} from '../blocks/features/presets';
import {
  buildCoursesPresetPatch,
  findCoursesPreset,
  getCoursesPresetLabel,
  COURSES_PRESETS,
} from '../blocks/courses/presets';
import {
  buildReviewsPresetPatch,
  findReviewsPreset,
  getReviewsPresetLabel,
  REVIEWS_PRESETS,
} from '../blocks/reviews/presets';
import {
  buildLocationsPresetPatch,
  findLocationsPreset,
  getLocationsPresetLabel,
  LOCATIONS_PRESETS,
} from '../blocks/locations/presets';
import {
  buildContactsPresetPatch,
  findContactsPreset,
  getContactsPresetLabel,
  CONTACTS_PRESETS,
} from '../blocks/contacts/presets';
import {
  buildFaqPresetPatch,
  findFaqPreset,
  getFaqPresetLabel,
  FAQ_PRESETS,
} from '../blocks/faq/presets';
import {
  buildMenuPresetPatch,
  findMenuPreset,
  getMenuPresetLabel,
  MENU_PRESETS,
} from '../blocks/menu/presets';
import {
  buildTextColsPresetPatch,
  findTextColsPreset,
  getTextColsPresetLabel,
  TEXT_COLS_PRESETS,
} from '../blocks/textCols/presets';
import {
  buildGalleryPresetPatch,
  findGalleryPreset,
  getGalleryPresetLabel,
  GALLERY_PRESETS,
} from '../blocks/gallery/presets';
import {
  buildTimerPresetPatch,
  findTimerPreset,
  getTimerPresetLabel,
  TIMER_PRESETS,
} from '../blocks/timer/presets';
import {
  buildPricingTablePresetPatch,
  findPricingTablePreset,
  getPricingTablePresetLabel,
  PRICING_TABLE_PRESETS,
} from '../blocks/pricingTable/presets';
import {
  buildLogosPresetPatch,
  findLogosPreset,
  getLogosPresetLabel,
  LOGOS_PRESETS,
} from '../blocks/logos/presets';
import {
  buildMapPresetPatch,
  findMapPreset,
  getMapPresetLabel,
  MAP_PRESETS,
} from '../blocks/map/presets';
import {
  buildDividerPresetPatch,
  DIVIDER_PRESETS,
  findDividerPreset,
  getDividerPresetLabel,
} from '../blocks/divider/presets';
import {
  buildPopupPresetPatch,
  findPopupPreset,
  getPopupPresetLabel,
  POPUP_PRESETS,
} from '../blocks/popup/presets';
import {
  buildTextPhotoPresetPatch,
  findTextPhotoPreset,
  getTextPhotoPresetLabel,
  TEXT_PHOTO_PRESETS,
} from '../blocks/textPhoto/presets';
import {
  buildZigzagPresetPatch,
  findZigzagPreset,
  getZigzagPresetLabel,
  ZIGZAG_PRESETS,
} from '../blocks/zigzag/presets';
import {
  buildCardsGridPresetPatch,
  CARDS_GRID_PRESETS,
  findCardsGridPreset,
  getCardsGridPresetLabel,
} from '../blocks/cardsGrid/presets';
import {
  buildTabsPresetPatch,
  findTabsPreset,
  getTabsPresetLabel,
  TABS_PRESETS,
} from '../blocks/tabs/presets';
import {
  buildChecklistPresetPatch,
  CHECKLIST_PRESETS,
  findChecklistPreset,
  getChecklistPresetLabel,
} from '../blocks/checklist/presets';
import {
  AUDIENCE_PRESETS,
  buildAudiencePresetPatch,
  findAudiencePreset,
  getAudiencePresetLabel,
} from '../blocks/audience/presets';
import {
  AUTHOR_PRESETS,
  buildAuthorPresetPatch,
  findAuthorPreset,
  getAuthorPresetLabel,
} from '../blocks/author/presets';
import {
  SCHEDULE_PRESETS,
  buildSchedulePresetPatch,
  findSchedulePreset,
  getSchedulePresetLabel,
} from '../blocks/schedule/presets';
import {
  BEFORE_AFTER_PRESETS,
  buildBeforeAfterPresetPatch,
  findBeforeAfterPreset,
  getBeforeAfterPresetLabel,
} from '../blocks/beforeAfter/presets';
import {
  BONUSES_PRESETS,
  buildBonusesPresetPatch,
  findBonusesPreset,
  getBonusesPresetLabel,
} from '../blocks/bonuses/presets';
import {
  CERTIFICATE_PRESETS,
  buildCertificatePresetPatch,
  findCertificatePreset,
  getCertificatePresetLabel,
} from '../blocks/certificate/presets';
import {
  SUBSCRIBE_PRESETS,
  buildSubscribePresetPatch,
  findSubscribePreset,
  getSubscribePresetLabel,
} from '../blocks/subscribe/presets';
import {
  MARQUEE_PRESETS,
  buildMarqueePresetPatch,
  findMarqueePreset,
  getMarqueePresetLabel,
} from '../blocks/marquee/presets';
import {
  FILES_PRESETS,
  buildFilesPresetPatch,
  findFilesPreset,
  getFilesPresetLabel,
} from '../blocks/files/presets';
import {
  TABLE_PRESETS,
  buildTablePresetPatch,
  findTablePreset,
  getTablePresetLabel,
} from '../blocks/table/presets';
import {
  HTML_PRESETS,
  buildHtmlPresetPatch,
  findHtmlPreset,
  getHtmlPresetLabel,
} from '../blocks/html/presets';
import {
  QUIZ_PRESETS,
  buildQuizPresetPatch,
  findQuizPreset,
  getQuizPresetLabel,
} from '../blocks/quiz/presets';
import {
  CALCULATOR_PRESETS,
  buildCalculatorPresetPatch,
  findCalculatorPreset,
  getCalculatorPresetLabel,
} from '../blocks/calculator/presets';
import {
  GROUPS_PRESETS,
  buildGroupsPresetPatch,
  findGroupsPreset,
  getGroupsPresetLabel,
} from '../blocks/groups/presets';
import {
  VIDEO_REVIEWS_PRESETS,
  buildVideoReviewsPresetPatch,
  findVideoReviewsPreset,
  getVideoReviewsPresetLabel,
} from '../blocks/videoReviews/presets';
import {
  RATINGS_PRESETS,
  buildRatingsPresetPatch,
  findRatingsPreset,
  getRatingsPresetLabel,
} from '../blocks/ratings/presets';
import {
  GUARANTEE_PRESETS,
  buildGuaranteePresetPatch,
  findGuaranteePreset,
  getGuaranteePresetLabel,
} from '../blocks/guarantee/presets';
import {
  PROMO_PRESETS,
  buildPromoPresetPatch,
  findPromoPreset,
  getPromoPresetLabel,
} from '../blocks/promo/presets';
import {
  SALARIES_PRESETS,
  buildSalariesPresetPatch,
  findSalariesPreset,
  getSalariesPresetLabel,
} from '../blocks/salaries/presets';
import {
  ROADMAP_PRESETS,
  buildRoadmapPresetPatch,
  findRoadmapPreset,
  getRoadmapPresetLabel,
} from '../blocks/roadmap/presets';
import {
  ARTICLES_PRESETS,
  buildArticlesPresetPatch,
  findArticlesPreset,
  getArticlesPresetLabel,
} from '../blocks/articles/presets';
import {
  PROMO_BAR_PRESETS,
  buildPromoBarPresetPatch,
  findPromoBarPreset,
  getPromoBarPresetLabel,
} from '../blocks/promoBar/presets';
import {
  ANCHOR_MENU_PRESETS,
  buildAnchorMenuPresetPatch,
  findAnchorMenuPreset,
  getAnchorMenuPresetLabel,
} from '../blocks/anchorMenu/presets';
import {
  buildFloatingButtonPresetPatch,
  findFloatingButtonPreset,
  FLOATING_BUTTON_PRESETS,
  getFloatingButtonPresetLabel,
} from '../blocks/floatingButton/presets';
import {
  buildFooterPresetPatch,
  findFooterPreset,
  FOOTER_PRESETS,
  getFooterPresetLabel,
} from '../blocks/footer/presets';
import {
  buildFullImagePresetPatch,
  findFullImagePreset,
  FULL_IMAGE_PRESETS,
  getFullImagePresetLabel,
} from '../blocks/fullImage/presets';
import {
  buildMediaPresetPatch,
  findMediaPreset,
  MEDIA_PRESETS,
  getMediaPresetLabel,
} from '../blocks/media/presets';
import {
  buildImagePresetPatch,
  findImagePreset,
  IMAGE_PRESETS,
  getImagePresetLabel,
} from '../blocks/image/presets';
import {
  buildVideoPresetPatch,
  findVideoPreset,
  VIDEO_PRESETS,
  getVideoPresetLabel,
} from '../blocks/video/presets';
import { CATALOG_BY_TYPE } from '../leftSidebar/catalog';
import { useBuilderStore } from '../store/builderStore';
import styles from './BlockToolbar.module.css';

interface Props {
  block: LandingBlock;
  index: number;
  total: number;
}

export function BlockToolbar({ block, index, total }: Props) {
  const { updateBlock, moveBlock, duplicateBlock, toggleBlockHidden, removeBlock } =
    useBuilderStore.getState();

  const meta = CATALOG_BY_TYPE[block.type];
  const Icon = meta.icon;

  const currentLabel =
    block.type === 'leadForm'
      ? getLeadFormPresetLabel(block)
      : block.type === 'pricing'
        ? getPricingPresetLabel(block)
        : block.type === 'cta'
          ? getCtaPresetLabel(block)
          : block.type === 'carousel'
            ? findCarouselPreset(block).label
            : block.type === 'grid'
              ? findCourseGridPreset(block).label
              : block.type === 'platform'
                ? getPlatformPresetLabel(block)
                : block.type === 'stats'
                  ? getStatsPresetLabel(block)
                  : block.type === 'merits'
                    ? findMeritsPreset(block).label
                    : block.type === 'steps'
                      ? findStepsPreset(block).label
                      : block.type === 'teachers'
                        ? findTeachersPreset(block).label
                        : block.type === 'heading'
                          ? findHeadingPreset(block).label
                          : block.type === 'features'
                            ? getFeaturesPresetLabel(block)
                            : block.type === 'courses'
                              ? getCoursesPresetLabel(block)
                              : block.type === 'reviews'
                                ? getReviewsPresetLabel(block)
                                : block.type === 'locations'
                                  ? getLocationsPresetLabel(block)
                                  : block.type === 'contacts'
                                    ? getContactsPresetLabel(block)
                                    : block.type === 'faq'
                                      ? getFaqPresetLabel(block)
                                      : block.type === 'menu'
                                        ? getMenuPresetLabel(block)
                                        : block.type === 'textCols'
                                          ? getTextColsPresetLabel(block)
                                          : block.type === 'gallery'
                                            ? getGalleryPresetLabel(block)
                                            : block.type === 'timer'
                                              ? getTimerPresetLabel(block)
                                              : block.type === 'pricingTable'
                                                ? getPricingTablePresetLabel(block)
                                                : block.type === 'logos'
                                                  ? getLogosPresetLabel(block)
                                                  : block.type === 'map'
                                                    ? getMapPresetLabel(block)
                                                    : block.type === 'divider'
                                                      ? getDividerPresetLabel(block)
                                                      : block.type === 'popup'
                                                        ? getPopupPresetLabel(block)
                                                        : block.type === 'textPhoto'
                                                          ? getTextPhotoPresetLabel(block)
                                                          : block.type === 'zigzag'
                                                            ? getZigzagPresetLabel(block)
                                                            : block.type === 'cardsGrid'
                                                              ? getCardsGridPresetLabel(block)
                                                              : block.type === 'tabs'
                                                                ? getTabsPresetLabel(block)
                                                                : block.type === 'checklist'
                                                                  ? getChecklistPresetLabel(block)
                                                                  : block.type === 'audience'
                                                                    ? getAudiencePresetLabel(block)
                                                                    : block.type === 'author'
                                                                      ? getAuthorPresetLabel(block)
                                                                      : block.type === 'schedule'
                                                                        ? getSchedulePresetLabel(block)
                                                                        : block.type === 'beforeAfter'
                                                                          ? getBeforeAfterPresetLabel(block)
                                                                          : block.type === 'bonuses'
                                                                            ? getBonusesPresetLabel(block)
                                                                            : block.type === 'certificate'
                                                                              ? getCertificatePresetLabel(block)
                                                                              : block.type === 'subscribe'
                                                                                ? getSubscribePresetLabel(block)
                                                                                : block.type === 'marquee'
                                                                                  ? getMarqueePresetLabel(block)
                                                                                  : block.type === 'files'
                                                                                    ? getFilesPresetLabel(block)
                                                                                    : block.type === 'table'
                                                                                      ? getTablePresetLabel(block)
                                                                                      : block.type === 'html'
                                                                                        ? getHtmlPresetLabel(block)
                                                                                        : block.type === 'quiz'
                                                                                          ? getQuizPresetLabel(block)
                                                                                          : block.type === 'calculator'
                                                                                            ? getCalculatorPresetLabel(block)
                                                                                            : block.type === 'groups'
                                                                                              ? getGroupsPresetLabel(block)
                                                                                              : block.type === 'videoReviews'
                                                                                                ? getVideoReviewsPresetLabel(block)
                                                                                                : block.type === 'ratings'
                                                                                                  ? getRatingsPresetLabel(block)
                                                                                                  : block.type === 'guarantee'
                                                                                                    ? getGuaranteePresetLabel(block)
                                                                                                    : block.type === 'promo'
                                                                                                      ? getPromoPresetLabel(block)
                                                                                                      : block.type === 'salaries'
                                                                                                        ? getSalariesPresetLabel(block)
                                                                                                        : block.type === 'roadmap'
                                                                                                          ? getRoadmapPresetLabel(block)
                                                                                                          : block.type === 'articles'
                                                                                                            ? getArticlesPresetLabel(block)
                                                                                                            : block.type === 'promoBar'
                                                                                                              ? getPromoBarPresetLabel(block)
                                                                                                              : block.type === 'anchorMenu'
                                                                                                                ? getAnchorMenuPresetLabel(block)
                                                                                                                : block.type === 'floatingButton'
                                                                                                                  ? getFloatingButtonPresetLabel(block)
                                                                                                                  : block.type === 'footer'
                                                                                                                    ? getFooterPresetLabel(block)
                                                                                                                    : block.type === 'fullImage'
                                                                                                                      ? getFullImagePresetLabel(block)
                                                                                                                      : block.type === 'media'
                                                                                                                        ? getMediaPresetLabel(block)
                                                                                                                        : block.type === 'image'
                                                                                                                          ? getImagePresetLabel(block)
                                                                                                                          : block.type === 'video'
                                                                                                                            ? getVideoPresetLabel(block)
                                                                                                                            : getCoverPresetLabel(block);

  const cyclePreset = () => {
    if (block.type === 'leadForm') {
      const current = findLeadFormPreset(block);
      const currentIdx = LEAD_FORM_PRESETS.indexOf(current);
      const next = LEAD_FORM_PRESETS[(currentIdx + 1) % LEAD_FORM_PRESETS.length];
      updateBlock(block.id, buildLeadFormPresetPatch(block, next));
    } else if (block.type === 'pricing') {
      const current = findPricingPreset(block);
      const currentIdx = current ? PRICING_PRESETS.indexOf(current) : -1;
      const next = PRICING_PRESETS[(currentIdx + 1) % PRICING_PRESETS.length];
      updateBlock(block.id, buildPricingPresetPatch(next));
    } else if (block.type === 'cta') {
      const current = findCtaPreset(block);
      const currentIdx = current ? CTA_PRESETS.indexOf(current) : -1;
      const next = CTA_PRESETS[(currentIdx + 1) % CTA_PRESETS.length];
      updateBlock(block.id, buildCtaPresetPatch(next));
    } else if (block.type === 'carousel') {
      const current = findCarouselPreset(block);
      const next =
        CAROUSEL_PRESETS[(CAROUSEL_PRESETS.indexOf(current) + 1) % CAROUSEL_PRESETS.length];
      updateBlock(block.id, buildCarouselPresetPatch(next));
    } else if (block.type === 'grid') {
      const current = findCourseGridPreset(block);
      const next =
        COURSE_GRID_PRESETS[
          (COURSE_GRID_PRESETS.indexOf(current) + 1) % COURSE_GRID_PRESETS.length
        ];
      updateBlock(block.id, buildCourseGridPresetPatch(next));
    } else if (block.type === 'platform') {
      const current = findPlatformPreset(block);
      const currentIdx = current ? PLATFORM_PRESETS.indexOf(current) : -1;
      const next = PLATFORM_PRESETS[(currentIdx + 1) % PLATFORM_PRESETS.length];
      updateBlock(block.id, buildPlatformPresetPatch(next));
    } else if (block.type === 'stats') {
      const current = findStatsPreset(block);
      const currentIdx = current ? STATS_PRESETS.indexOf(current) : -1;
      const next = STATS_PRESETS[(currentIdx + 1) % STATS_PRESETS.length];
      updateBlock(block.id, buildStatsPresetPatch(next));
    } else if (block.type === 'merits') {
      const current = findMeritsPreset(block);
      const next = MERITS_PRESETS[(MERITS_PRESETS.indexOf(current) + 1) % MERITS_PRESETS.length];
      updateBlock(block.id, buildMeritsPresetPatch(next));
    } else if (block.type === 'steps') {
      const current = findStepsPreset(block);
      const next = STEPS_PRESETS[(STEPS_PRESETS.indexOf(current) + 1) % STEPS_PRESETS.length];
      updateBlock(block.id, buildStepsPresetPatch(next));
    } else if (block.type === 'teachers') {
      const current = findTeachersPreset(block);
      const next =
        TEACHERS_PRESETS[(TEACHERS_PRESETS.indexOf(current) + 1) % TEACHERS_PRESETS.length];
      updateBlock(block.id, buildTeachersPresetPatch(next));
    } else if (block.type === 'heading') {
      const current = findHeadingPreset(block);
      const next =
        HEADING_PRESETS[(HEADING_PRESETS.indexOf(current) + 1) % HEADING_PRESETS.length];
      updateBlock(block.id, buildHeadingPresetPatch(next));
    } else if (block.type === 'features') {
      const current = findFeaturesPreset(block);
      const currentIdx = current ? FEATURES_PRESETS.indexOf(current) : -1;
      const next = FEATURES_PRESETS[(currentIdx + 1) % FEATURES_PRESETS.length];
      updateBlock(block.id, buildFeaturesPresetPatch(next));
    } else if (block.type === 'courses') {
      const current = findCoursesPreset(block);
      const currentIdx = current ? COURSES_PRESETS.indexOf(current) : -1;
      const next = COURSES_PRESETS[(currentIdx + 1) % COURSES_PRESETS.length];
      updateBlock(block.id, buildCoursesPresetPatch(next));
    } else if (block.type === 'reviews') {
      const current = findReviewsPreset(block);
      const currentIdx = current ? REVIEWS_PRESETS.indexOf(current) : -1;
      const next = REVIEWS_PRESETS[(currentIdx + 1) % REVIEWS_PRESETS.length];
      updateBlock(block.id, buildReviewsPresetPatch(next));
    } else if (block.type === 'locations') {
      const current = findLocationsPreset(block);
      const currentIdx = current ? LOCATIONS_PRESETS.indexOf(current) : -1;
      const next = LOCATIONS_PRESETS[(currentIdx + 1) % LOCATIONS_PRESETS.length];
      updateBlock(block.id, buildLocationsPresetPatch(next));
    } else if (block.type === 'contacts') {
      const current = findContactsPreset(block);
      const currentIdx = current ? CONTACTS_PRESETS.indexOf(current) : -1;
      const next = CONTACTS_PRESETS[(currentIdx + 1) % CONTACTS_PRESETS.length];
      updateBlock(block.id, buildContactsPresetPatch(next));
    } else if (block.type === 'faq') {
      const current = findFaqPreset(block);
      const next = FAQ_PRESETS[(FAQ_PRESETS.indexOf(current) + 1) % FAQ_PRESETS.length];
      updateBlock(block.id, buildFaqPresetPatch(next));
    } else if (block.type === 'menu') {
      const current = findMenuPreset(block);
      const currentIdx = current ? MENU_PRESETS.indexOf(current) : -1;
      const next = MENU_PRESETS[(currentIdx + 1) % MENU_PRESETS.length];
      updateBlock(block.id, buildMenuPresetPatch(next));
    } else if (block.type === 'textCols') {
      const current = findTextColsPreset(block);
      const next =
        TEXT_COLS_PRESETS[
          (TEXT_COLS_PRESETS.indexOf(current) + 1) % TEXT_COLS_PRESETS.length
        ];
      updateBlock(block.id, buildTextColsPresetPatch(next));
    } else if (block.type === 'gallery') {
      const current = findGalleryPreset(block);
      const next =
        GALLERY_PRESETS[
          (GALLERY_PRESETS.indexOf(current) + 1) % GALLERY_PRESETS.length
        ];
      updateBlock(block.id, buildGalleryPresetPatch(next));
    } else if (block.type === 'timer') {
      const current = findTimerPreset(block);
      const currentIdx = current ? TIMER_PRESETS.indexOf(current) : -1;
      const next = TIMER_PRESETS[(currentIdx + 1) % TIMER_PRESETS.length];
      updateBlock(block.id, buildTimerPresetPatch(next));
    } else if (block.type === 'pricingTable') {
      const current = findPricingTablePreset(block);
      const next =
        PRICING_TABLE_PRESETS[
          (PRICING_TABLE_PRESETS.indexOf(current) + 1) % PRICING_TABLE_PRESETS.length
        ];
      updateBlock(block.id, buildPricingTablePresetPatch(next));
    } else if (block.type === 'logos') {
      const current = findLogosPreset(block);
      const next =
        LOGOS_PRESETS[
          (LOGOS_PRESETS.indexOf(current) + 1) % LOGOS_PRESETS.length
        ];
      updateBlock(block.id, buildLogosPresetPatch(next));
    } else if (block.type === 'map') {
      const current = findMapPreset(block);
      const currentIdx = current ? MAP_PRESETS.indexOf(current) : -1;
      const next = MAP_PRESETS[(currentIdx + 1) % MAP_PRESETS.length];
      updateBlock(block.id, buildMapPresetPatch(next));
    } else if (block.type === 'divider') {
      const current = findDividerPreset(block);
      const next =
        DIVIDER_PRESETS[(DIVIDER_PRESETS.indexOf(current) + 1) % DIVIDER_PRESETS.length];
      updateBlock(block.id, buildDividerPresetPatch(next));
    } else if (block.type === 'popup') {
      const current = findPopupPreset(block);
      const next =
        POPUP_PRESETS[(POPUP_PRESETS.indexOf(current) + 1) % POPUP_PRESETS.length];
      updateBlock(block.id, buildPopupPresetPatch(next));
    } else if (block.type === 'textPhoto') {
      const current = findTextPhotoPreset(block);
      const currentIdx = current ? TEXT_PHOTO_PRESETS.indexOf(current) : -1;
      const next = TEXT_PHOTO_PRESETS[(currentIdx + 1) % TEXT_PHOTO_PRESETS.length];
      updateBlock(block.id, buildTextPhotoPresetPatch(next));
    } else if (block.type === 'zigzag') {
      const current = findZigzagPreset(block);
      const currentIdx = current ? ZIGZAG_PRESETS.indexOf(current) : -1;
      const next = ZIGZAG_PRESETS[(currentIdx + 1) % ZIGZAG_PRESETS.length];
      updateBlock(block.id, buildZigzagPresetPatch(next));
    } else if (block.type === 'cardsGrid') {
      const current = findCardsGridPreset(block);
      const currentIdx = current ? CARDS_GRID_PRESETS.indexOf(current) : -1;
      const next = CARDS_GRID_PRESETS[(currentIdx + 1) % CARDS_GRID_PRESETS.length];
      updateBlock(block.id, buildCardsGridPresetPatch(next));
    } else if (block.type === 'tabs') {
      const current = findTabsPreset(block);
      const currentIdx = current ? TABS_PRESETS.indexOf(current) : -1;
      const next = TABS_PRESETS[(currentIdx + 1) % TABS_PRESETS.length];
      updateBlock(block.id, buildTabsPresetPatch(next));
    } else if (block.type === 'checklist') {
      const current = findChecklistPreset(block);
      const currentIdx = current ? CHECKLIST_PRESETS.indexOf(current) : -1;
      const next = CHECKLIST_PRESETS[(currentIdx + 1) % CHECKLIST_PRESETS.length];
      updateBlock(block.id, buildChecklistPresetPatch(next));
    } else if (block.type === 'audience') {
      const current = findAudiencePreset(block);
      const currentIdx = current ? AUDIENCE_PRESETS.indexOf(current) : -1;
      const next = AUDIENCE_PRESETS[(currentIdx + 1) % AUDIENCE_PRESETS.length];
      updateBlock(block.id, buildAudiencePresetPatch(next));
    } else if (block.type === 'author') {
      const current = findAuthorPreset(block);
      const currentIdx = current ? AUTHOR_PRESETS.indexOf(current) : -1;
      const next = AUTHOR_PRESETS[(currentIdx + 1) % AUTHOR_PRESETS.length];
      updateBlock(block.id, buildAuthorPresetPatch(next));
    } else if (block.type === 'schedule') {
      const current = findSchedulePreset(block);
      const currentIdx = current ? SCHEDULE_PRESETS.indexOf(current) : -1;
      const next = SCHEDULE_PRESETS[(currentIdx + 1) % SCHEDULE_PRESETS.length];
      updateBlock(block.id, buildSchedulePresetPatch(next));
    } else if (block.type === 'beforeAfter') {
      const current = findBeforeAfterPreset(block);
      const currentIdx = current ? BEFORE_AFTER_PRESETS.indexOf(current) : -1;
      const next = BEFORE_AFTER_PRESETS[(currentIdx + 1) % BEFORE_AFTER_PRESETS.length];
      updateBlock(block.id, buildBeforeAfterPresetPatch(next));
    } else if (block.type === 'bonuses') {
      const current = findBonusesPreset(block);
      const currentIdx = current ? BONUSES_PRESETS.indexOf(current) : -1;
      const next = BONUSES_PRESETS[(currentIdx + 1) % BONUSES_PRESETS.length];
      updateBlock(block.id, buildBonusesPresetPatch(next));
    } else if (block.type === 'certificate') {
      const current = findCertificatePreset(block);
      const currentIdx = current ? CERTIFICATE_PRESETS.indexOf(current) : -1;
      const next = CERTIFICATE_PRESETS[(currentIdx + 1) % CERTIFICATE_PRESETS.length];
      updateBlock(block.id, buildCertificatePresetPatch(next));
    } else if (block.type === 'subscribe') {
      const current = findSubscribePreset(block);
      const currentIdx = current ? SUBSCRIBE_PRESETS.indexOf(current) : -1;
      const next = SUBSCRIBE_PRESETS[(currentIdx + 1) % SUBSCRIBE_PRESETS.length];
      updateBlock(block.id, buildSubscribePresetPatch(next));
    } else if (block.type === 'marquee') {
      const current = findMarqueePreset(block);
      const currentIdx = current ? MARQUEE_PRESETS.indexOf(current) : -1;
      const next = MARQUEE_PRESETS[(currentIdx + 1) % MARQUEE_PRESETS.length];
      updateBlock(block.id, buildMarqueePresetPatch(next));
    } else if (block.type === 'files') {
      const current = findFilesPreset(block);
      const currentIdx = current ? FILES_PRESETS.indexOf(current) : -1;
      const next = FILES_PRESETS[(currentIdx + 1) % FILES_PRESETS.length];
      updateBlock(block.id, buildFilesPresetPatch(next));
    } else if (block.type === 'table') {
      const current = findTablePreset(block);
      const currentIdx = current ? TABLE_PRESETS.indexOf(current) : -1;
      const next = TABLE_PRESETS[(currentIdx + 1) % TABLE_PRESETS.length];
      updateBlock(block.id, buildTablePresetPatch(next));
    } else if (block.type === 'html') {
      const current = findHtmlPreset(block);
      const currentIdx = HTML_PRESETS.indexOf(current);
      const next = HTML_PRESETS[(currentIdx + 1) % HTML_PRESETS.length];
      updateBlock(block.id, buildHtmlPresetPatch(next));
    } else if (block.type === 'quiz') {
      const current = findQuizPreset(block);
      const currentIdx = current ? QUIZ_PRESETS.indexOf(current) : -1;
      const next = QUIZ_PRESETS[(currentIdx + 1) % QUIZ_PRESETS.length];
      updateBlock(block.id, buildQuizPresetPatch(next));
    } else if (block.type === 'calculator') {
      const current = findCalculatorPreset(block);
      const currentIdx = current ? CALCULATOR_PRESETS.indexOf(current) : -1;
      const next = CALCULATOR_PRESETS[(currentIdx + 1) % CALCULATOR_PRESETS.length];
      updateBlock(block.id, buildCalculatorPresetPatch(next));
    } else if (block.type === 'groups') {
      const current = findGroupsPreset(block);
      const currentIdx = current ? GROUPS_PRESETS.indexOf(current) : -1;
      const next = GROUPS_PRESETS[(currentIdx + 1) % GROUPS_PRESETS.length];
      updateBlock(block.id, buildGroupsPresetPatch(next));
    } else if (block.type === 'videoReviews') {
      const current = findVideoReviewsPreset(block);
      const currentIdx = current ? VIDEO_REVIEWS_PRESETS.indexOf(current) : -1;
      const next = VIDEO_REVIEWS_PRESETS[(currentIdx + 1) % VIDEO_REVIEWS_PRESETS.length];
      updateBlock(block.id, buildVideoReviewsPresetPatch(next));
    } else if (block.type === 'ratings') {
      const current = findRatingsPreset(block);
      const currentIdx = current ? RATINGS_PRESETS.indexOf(current) : -1;
      const next = RATINGS_PRESETS[(currentIdx + 1) % RATINGS_PRESETS.length];
      updateBlock(block.id, buildRatingsPresetPatch(next));
    } else if (block.type === 'guarantee') {
      const current = findGuaranteePreset(block);
      const currentIdx = current ? GUARANTEE_PRESETS.indexOf(current) : -1;
      const next = GUARANTEE_PRESETS[(currentIdx + 1) % GUARANTEE_PRESETS.length];
      updateBlock(block.id, buildGuaranteePresetPatch(next));
    } else if (block.type === 'promo') {
      const current = findPromoPreset(block);
      const currentIdx = current ? PROMO_PRESETS.indexOf(current) : -1;
      const next = PROMO_PRESETS[(currentIdx + 1) % PROMO_PRESETS.length];
      updateBlock(block.id, buildPromoPresetPatch(next));
    } else if (block.type === 'salaries') {
      const current = findSalariesPreset(block);
      const currentIdx = current ? SALARIES_PRESETS.indexOf(current) : -1;
      const next = SALARIES_PRESETS[(currentIdx + 1) % SALARIES_PRESETS.length];
      updateBlock(block.id, buildSalariesPresetPatch(next));
    } else if (block.type === 'roadmap') {
      const current = findRoadmapPreset(block);
      const currentIdx = current ? ROADMAP_PRESETS.indexOf(current) : -1;
      const next = ROADMAP_PRESETS[(currentIdx + 1) % ROADMAP_PRESETS.length];
      updateBlock(block.id, buildRoadmapPresetPatch(next));
    } else if (block.type === 'articles') {
      const current = findArticlesPreset(block);
      const currentIdx = current ? ARTICLES_PRESETS.indexOf(current) : -1;
      const next = ARTICLES_PRESETS[(currentIdx + 1) % ARTICLES_PRESETS.length];
      updateBlock(block.id, buildArticlesPresetPatch(next));
    } else if (block.type === 'promoBar') {
      const current = findPromoBarPreset(block);
      const currentIdx = current ? PROMO_BAR_PRESETS.indexOf(current) : -1;
      const next = PROMO_BAR_PRESETS[(currentIdx + 1) % PROMO_BAR_PRESETS.length];
      updateBlock(block.id, buildPromoBarPresetPatch(next));
    } else if (block.type === 'anchorMenu') {
      const current = findAnchorMenuPreset(block);
      const currentIdx = current ? ANCHOR_MENU_PRESETS.indexOf(current) : -1;
      const next = ANCHOR_MENU_PRESETS[(currentIdx + 1) % ANCHOR_MENU_PRESETS.length];
      updateBlock(block.id, buildAnchorMenuPresetPatch(next));
    } else if (block.type === 'floatingButton') {
      const current = findFloatingButtonPreset(block);
      const currentIdx = current ? FLOATING_BUTTON_PRESETS.indexOf(current) : -1;
      const next = FLOATING_BUTTON_PRESETS[(currentIdx + 1) % FLOATING_BUTTON_PRESETS.length];
      updateBlock(block.id, buildFloatingButtonPresetPatch(next));
    } else if (block.type === 'footer') {
      const current = findFooterPreset(block);
      const currentIdx = current ? FOOTER_PRESETS.indexOf(current) : -1;
      const next = FOOTER_PRESETS[(currentIdx + 1) % FOOTER_PRESETS.length];
      updateBlock(block.id, buildFooterPresetPatch(next));
    } else if (block.type === 'fullImage') {
      const current = findFullImagePreset(block);
      const currentIdx = current ? FULL_IMAGE_PRESETS.indexOf(current) : -1;
      const next = FULL_IMAGE_PRESETS[(currentIdx + 1) % FULL_IMAGE_PRESETS.length];
      updateBlock(block.id, buildFullImagePresetPatch(next));
    } else if (block.type === 'media') {
      const current = findMediaPreset(block);
      const currentIdx = current ? MEDIA_PRESETS.indexOf(current) : -1;
      const next = MEDIA_PRESETS[(currentIdx + 1) % MEDIA_PRESETS.length];
      updateBlock(block.id, buildMediaPresetPatch(next));
    } else if (block.type === 'image') {
      const current = findImagePreset(block);
      const currentIdx = current ? IMAGE_PRESETS.indexOf(current) : -1;
      const next = IMAGE_PRESETS[(currentIdx + 1) % IMAGE_PRESETS.length];
      updateBlock(block.id, buildImagePresetPatch(next));
    } else if (block.type === 'video') {
      const current = findVideoPreset(block);
      const currentIdx = current ? VIDEO_PRESETS.indexOf(current) : -1;
      const next = VIDEO_PRESETS[(currentIdx + 1) % VIDEO_PRESETS.length];
      updateBlock(block.id, buildVideoPresetPatch(next));
    } else {
      const current = findPreset(block);
      const currentIdx = COVER_PRESETS.indexOf(current);
      const next = COVER_PRESETS[(currentIdx + 1) % COVER_PRESETS.length];
      updateBlock(block.id, { layout: next.layout });
    }
  };

  return (
    <div
      className={styles.toolbar}
      onPointerDown={(e) => e.stopPropagation()}
      onMouseDown={(e) => e.preventDefault()}
    >
      <span className={styles.title}>
        <Icon size={14} /> {meta.title}
      </span>
      <i className={styles.sep} />
      <button title="Выше" disabled={index === 0} onClick={() => moveBlock(block.id, -1)}>
        <ArrowUp size={15} />
      </button>
      <button
        title="Ниже"
        disabled={index === total - 1}
        onClick={() => moveBlock(block.id, 1)}
      >
        <ArrowDown size={15} />
      </button>
      <button className={styles.variant} title="Следующая вариация" onClick={cyclePreset}>
        <ArrowLeftRight size={15} /> {currentLabel}
      </button>
      <button title="Дублировать" onClick={() => duplicateBlock(block.id)}>
        <Copy size={15} />
      </button>
      <button
        title={block.hidden ? 'Показать' : 'Скрыть'}
        data-active={block.hidden ? 'true' : undefined}
        onClick={() => toggleBlockHidden(block.id)}
      >
        {block.hidden ? <EyeOff size={15} /> : <Eye size={15} />}
      </button>
      <button title="Удалить" onClick={() => removeBlock(block.id)}>
        <Trash2 size={15} />
      </button>
    </div>
  );
}
