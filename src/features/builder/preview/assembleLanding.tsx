import { renderToStaticMarkup } from 'react-dom/server';
import { CarouselSection } from '../../../../core/CarouselSection';
import { ContactsSection } from '../../../../core/ContactsSection';
import { CourseGridSection } from '../../../../core/CourseGridSection';
import { CoursesSection } from '../../../../core/CoursesSection';
import { CoverSection } from '../../../../core/CoverSection';
import { CtaSection } from '../../../../core/CtaSection';
import { DividerSection } from '../../../../core/DividerSection';
import { FaqSection } from '../../../../core/FaqSection';
import { FeaturesSection } from '../../../../core/FeaturesSection';
import { GallerySection } from '../../../../core/GallerySection';
import { HeadingSection } from '../../../../core/HeadingSection';
import { LeadFormSection } from '../../../../core/LeadFormSection';
import { LocationsSection } from '../../../../core/LocationsSection';
import { LogosSection } from '../../../../core/LogosSection';
import { MapSection } from '../../../../core/MapSection';
import { MenuSection } from '../../../../core/MenuSection';
import { MeritsSection } from '../../../../core/MeritsSection';
import { PlatformSection } from '../../../../core/PlatformSection';
import { PopupSection } from '../../../../core/PopupSection';
import { PricingSection } from '../../../../core/PricingSection';
import { PricingTableSection } from '../../../../core/PricingTableSection';
import { ReviewsSection } from '../../../../core/ReviewsSection';
import { StatsSection } from '../../../../core/StatsSection';
import { StepsSection } from '../../../../core/StepsSection';
import { TeachersSection } from '../../../../core/TeachersSection';
import { TextColsSection } from '../../../../core/TextColsSection';
import { TextPhotoSection } from '../../../../core/TextPhotoSection';
import { TimerSection } from '../../../../core/TimerSection';
import { ZigzagSection } from '../../../../core/ZigzagSection';
import { CardsGridSection } from '../../../../core/CardsGridSection';
import { TabsSection } from '../../../../core/TabsSection';
import { ChecklistSection } from '../../../../core/ChecklistSection';
import { AudienceSection } from '../../../../core/AudienceSection';
import { AuthorSection } from '../../../../core/AuthorSection';
import { ScheduleSection } from '../../../../core/ScheduleSection';
import { BeforeAfterSection } from '../../../../core/BeforeAfterSection';
import { BonusesSection } from '../../../../core/BonusesSection';
import { CertificateSection } from '../../../../core/CertificateSection';
import { SubscribeSection } from '../../../../core/SubscribeSection';
import { MarqueeSection } from '../../../../core/MarqueeSection';
import { FilesSection } from '../../../../core/FilesSection';
import { TableSection } from '../../../../core/TableSection';
import { HtmlSection } from '../../../../core/HtmlSection';
import { QuizSection } from '../../../../core/QuizSection';
import { CalculatorSection } from '../../../../core/CalculatorSection';
import { GroupsSection } from '../../../../core/GroupsSection';
import { VideoReviewsSection } from '../../../../core/VideoReviewsSection';
import { RatingsSection } from '../../../../core/RatingsSection';
import { GuaranteeSection } from '../../../../core/GuaranteeSection';
import { PromoSection } from '../../../../core/PromoSection';
import { SalariesSection } from '../../../../core/SalariesSection';
import { RoadmapSection } from '../../../../core/RoadmapSection';
import { ArticlesSection } from '../../../../core/ArticlesSection';
import { PromoBarSection } from '../../../../core/PromoBarSection';
import { AnchorMenuSection } from '../../../../core/AnchorMenuSection';
import { FloatingButtonSection } from '../../../../core/FloatingButtonSection';
import { FooterSection } from '../../../../core/FooterSection';
import { FullImageSection } from '../../../../core/FullImageSection';
import { MediaSection } from '../../../../core/MediaSection';
import { ImageSection } from '../../../../core/ImageSection';
import { VideoSection } from '../../../../core/VideoSection';
import carouselCss from '../../../../core/carousel.css?inline';
import { CAROUSEL_INLINE_SCRIPT } from '../../../../core/carouselRuntime';
import courseGridCss from '../../../../core/courseGrid.css?inline';
import { COURSE_GRID_INLINE_SCRIPT } from '../../../../core/courseGridRuntime';
import coverCss from '../../../../core/cover.css?inline';
import ctaCss from '../../../../core/cta.css?inline';
import { CTA_INLINE_SCRIPT } from '../../../../core/ctaRuntime';
import { DEVICE_WIDTHS, normalizeBlockResponsive } from '../../../../core/responsive';
import leadFormCss from '../../../../core/leadForm.css?inline';
import { LEAD_FORM_INLINE_SCRIPT } from '../../../../core/leadFormRuntime';
import platformCss from '../../../../core/platform.css?inline';
import { PLATFORM_INLINE_SCRIPT } from '../../../../core/platformRuntime';
import pricingCss from '../../../../core/pricing.css?inline';
import { PRICING_INLINE_SCRIPT } from '../../../../core/pricingRuntime';
import pricingTableCss from '../../../../core/pricingTable.css?inline';
import { PRICING_TABLE_INLINE_SCRIPT } from '../../../../core/pricingTableRuntime';
import logosCss from '../../../../core/logos.css?inline';
import mapCss from '../../../../core/map.css?inline';
import dividerCss from '../../../../core/divider.css?inline';
import popupCss from '../../../../core/popup.css?inline';
import { POPUP_INLINE_SCRIPT } from '../../../../core/popupRuntime';
import statsCss from '../../../../core/stats.css?inline';
import meritsCss from '../../../../core/merits.css?inline';
import stepsCss from '../../../../core/steps.css?inline';
import teachersCss from '../../../../core/teachers.css?inline';
import headingCss from '../../../../core/heading.css?inline';
import featuresCss from '../../../../core/features.css?inline';
import coursesCss from '../../../../core/courses.css?inline';
import reviewsCss from '../../../../core/reviews.css?inline';
import locationsCss from '../../../../core/locations.css?inline';
import contactsCss from '../../../../core/contacts.css?inline';
import faqCss from '../../../../core/faq.css?inline';
import { FAQ_INLINE_SCRIPT } from '../../../../core/faqRuntime';
import menuCss from '../../../../core/menu.css?inline';
import { MENU_INLINE_SCRIPT } from '../../../../core/menuRuntime';
import textColsCss from '../../../../core/textCols.css?inline';
import textPhotoCss from '../../../../core/textPhoto.css?inline';
import zigzagCss from '../../../../core/zigzag.css?inline';
import cardsGridCss from '../../../../core/cardsGrid.css?inline';
import tabsCss from '../../../../core/tabs.css?inline';
import { TABS_INLINE_SCRIPT } from '../../../../core/tabsRuntime';
import checklistCss from '../../../../core/checklist.css?inline';
import audienceCss from '../../../../core/audience.css?inline';
import authorCss from '../../../../core/author.css?inline';
import scheduleCss from '../../../../core/schedule.css?inline';
import beforeAfterCss from '../../../../core/beforeAfter.css?inline';
import bonusesCss from '../../../../core/bonuses.css?inline';
import certificateCss from '../../../../core/certificate.css?inline';
import subscribeCss from '../../../../core/subscribe.css?inline';
import { SUBSCRIBE_INLINE_SCRIPT } from '../../../../core/subscribeRuntime';
import marqueeCss from '../../../../core/marquee.css?inline';
import filesCss from '../../../../core/files.css?inline';
import tableCss from '../../../../core/table.css?inline';
import htmlCss from '../../../../core/html.css?inline';
import quizCss from '../../../../core/quiz.css?inline';
import { QUIZ_INLINE_SCRIPT } from '../../../../core/quizRuntime';
import calculatorCss from '../../../../core/calculator.css?inline';
import { CALCULATOR_INLINE_SCRIPT } from '../../../../core/calculatorRuntime';
import groupsCss from '../../../../core/groups.css?inline';
import { GROUPS_INLINE_SCRIPT } from '../../../../core/groupsRuntime';
import videoReviewsCss from '../../../../core/videoReviews.css?inline';
import { VIDEO_REVIEWS_INLINE_SCRIPT } from '../../../../core/videoReviewsRuntime';
import ratingsCss from '../../../../core/ratings.css?inline';
import guaranteeCss from '../../../../core/guarantee.css?inline';
import promoCss from '../../../../core/promo.css?inline';
import { PROMO_INLINE_SCRIPT } from '../../../../core/promoRuntime';
import salariesCss from '../../../../core/salaries.css?inline';
import roadmapCss from '../../../../core/roadmap.css?inline';
import articlesCss from '../../../../core/articles.css?inline';
import promoBarCss from '../../../../core/promoBar.css?inline';
import { PROMO_BAR_INLINE_SCRIPT } from '../../../../core/promoBarRuntime';
import anchorMenuCss from '../../../../core/anchorMenu.css?inline';
import { ANCHOR_MENU_INLINE_SCRIPT } from '../../../../core/anchorMenuRuntime';
import floatingButtonCss from '../../../../core/floatingButton.css?inline';
import footerCss from '../../../../core/footer.css?inline';
import fullImageCss from '../../../../core/fullImage.css?inline';
import mediaCss from '../../../../core/media.css?inline';
import imageCss from '../../../../core/image.css?inline';
import videoCss from '../../../../core/video.css?inline';
import { MEDIA_INLINE_SCRIPT } from '../../../../core/mediaRuntime';
import { VIDEO_INLINE_SCRIPT } from '../../../../core/videoRuntime';
import galleryCss from '../../../../core/gallery.css?inline';
import { GALLERY_INLINE_SCRIPT } from '../../../../core/galleryRuntime';
import timerCss from '../../../../core/timer.css?inline';
import { TIMER_INLINE_SCRIPT } from '../../../../core/timerRuntime';
import { LOCATIONS_INLINE_SCRIPT } from '../../../../core/locationsRuntime';
import { STEPS_INLINE_SCRIPT } from '../../../../core/stepsRuntime';
import { buildSiteStyleVars, sanitizeSiteStyle } from '../../../../core/siteStyle';
import type { LandingBlock, SiteStyle } from '../../../../core/types';

export interface LandingBuildPayload {
  title: string;
  blocks: LandingBlock[];
  siteStyle: SiteStyle;
}

export interface LandingBuildResult {
  html: string;
  builtAt: number;
  visibleBlocksCount: number;
}

const GOOGLE_FONTS_HREF =
  'https://fonts.googleapis.com/css2?family=Golos+Text:wght@400;500;600;700;800&family=Inter:wght@400;500;600;700;800&family=Manrope:wght@400;500;600;700;800&family=Montserrat:wght@400;500;600;700;800&family=Onest:wght@400;500;600;700;800&family=PT+Sans:wght@400;700&family=Playfair+Display:wght@500;600;700;800&family=Unbounded:wght@500;600;700;800&display=swap';

const SIMULATED_BUILD_DELAY_MS = 320;

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

/**
 * Собирает полноценный автономный HTML-документ лендинга из сериализованного JSON-состояния,
 * используя только рантайм-ядро (`core/`) без редакторских обёрток (Tiptap, react-rnd, тулбаров).
 */
export function assembleLandingHtml(rawPayload: LandingBuildPayload): LandingBuildResult {
  const payload = JSON.parse(JSON.stringify(rawPayload)) as LandingBuildPayload;
  const safeStyle = sanitizeSiteStyle(payload.siteStyle);
  const visibleBlocks = payload.blocks
    .filter((block) => !block.hidden)
    .map(normalizeBlockResponsive);
  const pageTitle = payload.title.trim() || 'Лендинг';

  const styleVars = buildSiteStyleVars(safeStyle) as Record<string, string | number>;
  const rootVarsCss = Object.entries(styleVars)
    .map(([prop, val]) => `  ${prop}: ${String(val)};`)
    .join('\n');

  const bodyMarkup =
    visibleBlocks.length > 0
      ? renderToStaticMarkup(
          <main className="lp-site">
            {visibleBlocks.map((block) =>
              block.type === 'leadForm' ? (
                <LeadFormSection key={block.id} block={block} />
              ) : block.type === 'pricing' ? (
                <PricingSection key={block.id} block={block} />
              ) : block.type === 'cta' ? (
                <CtaSection key={block.id} block={block} />
              ) : block.type === 'carousel' ? (
                <CarouselSection key={block.id} block={block} />
              ) : block.type === 'grid' ? (
                <CourseGridSection key={block.id} block={block} />
              ) : block.type === 'platform' ? (
                <PlatformSection key={block.id} block={block} />
              ) : block.type === 'stats' ? (
                <StatsSection key={block.id} block={block} />
              ) : block.type === 'merits' ? (
                <MeritsSection key={block.id} block={block} />
              ) : block.type === 'steps' ? (
                <StepsSection key={block.id} block={block} />
              ) : block.type === 'teachers' ? (
                <TeachersSection key={block.id} block={block} />
              ) : block.type === 'heading' ? (
                <HeadingSection key={block.id} block={block} />
              ) : block.type === 'features' ? (
                <FeaturesSection key={block.id} block={block} />
              ) : block.type === 'courses' ? (
                <CoursesSection key={block.id} block={block} />
              ) : block.type === 'reviews' ? (
                <ReviewsSection key={block.id} block={block} />
              ) : block.type === 'locations' ? (
                <LocationsSection key={block.id} block={block} />
              ) : block.type === 'contacts' ? (
                <ContactsSection key={block.id} block={block} />
              ) : block.type === 'faq' ? (
                <FaqSection key={block.id} block={block} />
              ) : block.type === 'menu' ? (
                <MenuSection key={block.id} block={block} />
              ) : block.type === 'textCols' ? (
                <TextColsSection key={block.id} block={block} />
              ) : block.type === 'gallery' ? (
                <GallerySection key={block.id} block={block} />
              ) : block.type === 'timer' ? (
                <TimerSection key={block.id} block={block} />
              ) : block.type === 'pricingTable' ? (
                <PricingTableSection key={block.id} block={block} />
              ) : block.type === 'logos' ? (
                <LogosSection key={block.id} block={block} />
              ) : block.type === 'map' ? (
                <MapSection key={block.id} block={block} />
              ) : block.type === 'divider' ? (
                <DividerSection key={block.id} block={block} />
              ) : block.type === 'popup' ? (
                <PopupSection key={block.id} block={block} />
              ) : block.type === 'textPhoto' ? (
                <TextPhotoSection key={block.id} block={block} />
              ) : block.type === 'zigzag' ? (
                <ZigzagSection key={block.id} block={block} />
              ) : block.type === 'cardsGrid' ? (
                <CardsGridSection key={block.id} block={block} />
              ) : block.type === 'tabs' ? (
                <TabsSection key={block.id} block={block} />
              ) : block.type === 'checklist' ? (
                <ChecklistSection key={block.id} block={block} />
              ) : block.type === 'audience' ? (
                <AudienceSection key={block.id} block={block} />
              ) : block.type === 'author' ? (
                <AuthorSection key={block.id} block={block} />
              ) : block.type === 'schedule' ? (
                <ScheduleSection key={block.id} block={block} />
              ) : block.type === 'beforeAfter' ? (
                <BeforeAfterSection key={block.id} block={block} />
              ) : block.type === 'bonuses' ? (
                <BonusesSection key={block.id} block={block} />
              ) : block.type === 'certificate' ? (
                <CertificateSection key={block.id} block={block} />
              ) : block.type === 'subscribe' ? (
                <SubscribeSection key={block.id} block={block} />
              ) : block.type === 'marquee' ? (
                <MarqueeSection key={block.id} block={block} />
              ) : block.type === 'files' ? (
                <FilesSection key={block.id} block={block} />
              ) : block.type === 'table' ? (
                <TableSection key={block.id} block={block} />
              ) : block.type === 'html' ? (
                <HtmlSection key={block.id} block={block} showEmptyPlaceholder={false} />
              ) : block.type === 'quiz' ? (
                <QuizSection key={block.id} block={block} />
              ) : block.type === 'calculator' ? (
                <CalculatorSection key={block.id} block={block} />
              ) : block.type === 'groups' ? (
                <GroupsSection key={block.id} block={block} />
              ) : block.type === 'videoReviews' ? (
                <VideoReviewsSection key={block.id} block={block} />
              ) : block.type === 'ratings' ? (
                <RatingsSection key={block.id} block={block} />
              ) : block.type === 'guarantee' ? (
                <GuaranteeSection key={block.id} block={block} />
              ) : block.type === 'promo' ? (
                <PromoSection key={block.id} block={block} />
              ) : block.type === 'salaries' ? (
                <SalariesSection key={block.id} block={block} />
              ) : block.type === 'roadmap' ? (
                <RoadmapSection key={block.id} block={block} />
              ) : block.type === 'articles' ? (
                <ArticlesSection key={block.id} block={block} />
              ) : block.type === 'promoBar' ? (
                <PromoBarSection key={block.id} block={block} />
              ) : block.type === 'anchorMenu' ? (
                <AnchorMenuSection key={block.id} block={block} />
              ) : block.type === 'floatingButton' ? (
                <FloatingButtonSection key={block.id} block={block} />
              ) : block.type === 'footer' ? (
                <FooterSection key={block.id} block={block} />
              ) : block.type === 'fullImage' ? (
                <FullImageSection key={block.id} block={block} />
              ) : block.type === 'media' ? (
                <MediaSection key={block.id} block={block} />
              ) : block.type === 'image' ? (
                <ImageSection key={block.id} block={block} />
              ) : block.type === 'video' ? (
                <VideoSection key={block.id} block={block} />
              ) : (
                <CoverSection key={block.id} block={block} />
              ),
            )}
          </main>,
        )
      : renderToStaticMarkup(
          <main className="lp-site lp-site-empty">
            <div className="lp-empty-state">
              На странице пока нет видимых блоков для отображения
            </div>
          </main>,
        );

  const html = `<!doctype html>
<html lang="ru">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${escapeHtml(pageTitle)}</title>
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link href="${GOOGLE_FONTS_HREF}" rel="stylesheet" />
    <style>
:root {
${rootVarsCss}
}
*, *::before, *::after {
  box-sizing: border-box;
}
html, body {
  margin: 0;
  padding: 0;
  min-height: 100%;
  overflow-x: hidden;
  background: var(--site-bg, #ffffff);
  color: var(--site-page-fg, #141418);
  font-family: var(--site-font-body, 'Golos Text', 'Onest', 'Manrope', system-ui, sans-serif);
  -webkit-font-smoothing: antialiased;
  scroll-behavior: smooth;
}
*::-webkit-scrollbar {
  width: 6px;
  height: 6px;
}
*::-webkit-scrollbar-track {
  background: transparent;
}
*::-webkit-scrollbar-thumb {
  background: rgba(120, 118, 140, 0.35);
  border-radius: 999px;
}
.lp-site {
  container-type: inline-size;
  width: 100%;
}
.lp-site :where(h1, h2, h3, h4, h5, h6, [data-site-heading]) {
  font-family: var(--site-font-heading, 'Onest', 'Manrope', system-ui, sans-serif);
}
.lp-site :where([data-site-rect]) {
  border-radius: var(--site-radius, 14px);
}
.lp-site .cv-btn {
  cursor: pointer;
  user-select: none;
  transition: transform 0.16s ease, filter 0.16s ease, box-shadow 0.16s ease;
}
.lp-site .cv-btn:hover {
  transform: translateY(-1px);
  filter: brightness(1.05);
}
.lp-site .cv-btn:active {
  transform: translateY(0);
}
.lp-site-empty {
  display: grid;
  place-items: center;
  min-height: 100dvh;
  padding: 32px;
}
.lp-empty-state {
  padding: 20px 28px;
  border-radius: var(--site-radius, 14px);
  border: 1px solid rgba(120, 118, 140, 0.24);
  font-size: 15px;
  font-weight: 600;
  opacity: 0.72;
}
${coverCss}
${leadFormCss}
${pricingCss}
${ctaCss}
${carouselCss}
${courseGridCss}
${platformCss}
${statsCss}
${meritsCss}
${stepsCss}
${teachersCss}
${headingCss}
${featuresCss}
${coursesCss}
${reviewsCss}
${locationsCss}
${contactsCss}
${faqCss}
${menuCss}
${textColsCss}
${galleryCss}
${timerCss}
${pricingTableCss}
${logosCss}
${mapCss}
${dividerCss}
${popupCss}
${textPhotoCss}
${zigzagCss}
${cardsGridCss}
${tabsCss}
${checklistCss}
${audienceCss}
${authorCss}
${scheduleCss}
${beforeAfterCss}
${bonusesCss}
${certificateCss}
${subscribeCss}
${marqueeCss}
${filesCss}
${tableCss}
${htmlCss}
${quizCss}
${calculatorCss}
${groupsCss}
${videoReviewsCss}
${ratingsCss}
${guaranteeCss}
${promoCss}
${salariesCss}
${roadmapCss}
${articlesCss}
${promoBarCss}
${anchorMenuCss}
${floatingButtonCss}
${footerCss}
${fullImageCss}
${mediaCss}
${imageCss}
${videoCss}
    </style>
  </head>
  <body>
    ${bodyMarkup}
    <script>
      (function () {
        var DESKTOP_BASE_WIDTH = ${DEVICE_WIDTHS.desktop};
        var TABLET_BREAKPOINT = 900;
        var site = document.querySelector('.lp-site');
        var supportsZoom =
          typeof CSS !== 'undefined' &&
          typeof CSS.supports === 'function' &&
          CSS.supports('zoom', '1');

        function syncViewportScale() {
          if (!site || site.classList.contains('lp-site-empty')) return;
          var w1 = document.documentElement.clientWidth || window.innerWidth;
          if (w1 > TABLET_BREAKPOINT && supportsZoom) {
            site.style.width = DESKTOP_BASE_WIDTH + 'px';
            site.style.zoom = String(w1 / DESKTOP_BASE_WIDTH);
            var w2 = document.documentElement.clientWidth;
            if (w2 > 0 && w2 < w1) {
              site.style.zoom = String(w2 / DESKTOP_BASE_WIDTH);
            }
          } else {
            site.style.width = '100%';
            site.style.zoom = '';
          }
        }

        syncViewportScale();
        window.addEventListener('resize', syncViewportScale);

        window.addEventListener('message', function (e) {
          var data = e.data;
          if (!data || data.type !== 'lb:html-resize' || typeof data.id !== 'string') return;
          var h = Number(data.height);
          if (!isFinite(h)) return;
          var clamped = Math.round(Math.min(20000, Math.max(40, h)));
          var frames = document.querySelectorAll('iframe.ht-iframe');
          for (var i = 0; i < frames.length; i++) {
            var frame = frames[i];
            if (frame.contentWindow === e.source && frame.getAttribute('data-ht-id') === data.id) {
              frame.style.height = clamped + 'px';
              break;
            }
          }
        });

        window.addEventListener('keydown', function (e) {
          if (e.defaultPrevented) return;
          if (
            e.key === 'Escape' &&
            document.querySelector('[data-cr-modal][data-open="true"], [data-pp-modal][data-open="true"]')
          ) {
            return;
          }
          if (e.key === 'Escape' && window.parent && window.parent !== window) {
            window.parent.postMessage({ type: 'lb:exit-preview' }, '*');
          }
        });
      })();
      ${LEAD_FORM_INLINE_SCRIPT}
      ${PRICING_INLINE_SCRIPT}
      ${CTA_INLINE_SCRIPT}
      ${CAROUSEL_INLINE_SCRIPT}
      ${COURSE_GRID_INLINE_SCRIPT}
      ${PLATFORM_INLINE_SCRIPT}
      ${STEPS_INLINE_SCRIPT}
      ${LOCATIONS_INLINE_SCRIPT}
      ${FAQ_INLINE_SCRIPT}
      ${MENU_INLINE_SCRIPT}
      ${GALLERY_INLINE_SCRIPT}
      ${TIMER_INLINE_SCRIPT}
      ${PRICING_TABLE_INLINE_SCRIPT}
      ${POPUP_INLINE_SCRIPT}
      ${TABS_INLINE_SCRIPT}
      ${SUBSCRIBE_INLINE_SCRIPT}
      ${QUIZ_INLINE_SCRIPT}
      ${CALCULATOR_INLINE_SCRIPT}
      ${GROUPS_INLINE_SCRIPT}
      ${VIDEO_REVIEWS_INLINE_SCRIPT}
      ${PROMO_INLINE_SCRIPT}
      ${PROMO_BAR_INLINE_SCRIPT}
      ${ANCHOR_MENU_INLINE_SCRIPT}
      ${MEDIA_INLINE_SCRIPT}
      ${VIDEO_INLINE_SCRIPT}
    </script>
  </body>
</html>`;

  return {
    html,
    builtAt: Date.now(),
    visibleBlocksCount: visibleBlocks.length,
  };
}

/**
 * Имитация асинхронного запроса к бэкенду на сборку лендинга перед открытием превью.
 */
export function simulateBackendLandingBuild(
  payload: LandingBuildPayload,
  signal?: AbortSignal,
): Promise<LandingBuildResult> {
  return new Promise((resolve, reject) => {
    if (signal?.aborted) {
      reject(new DOMException('Aborted', 'AbortError'));
      return;
    }

    const timer = window.setTimeout(() => {
      cleanup();
      try {
        resolve(assembleLandingHtml(payload));
      } catch (err) {
        reject(err);
      }
    }, SIMULATED_BUILD_DELAY_MS);

    const onAbort = () => {
      window.clearTimeout(timer);
      cleanup();
      reject(new DOMException('Aborted', 'AbortError'));
    };

    const cleanup = () => {
      signal?.removeEventListener('abort', onAbort);
    };

    signal?.addEventListener('abort', onAbort);
  });
}
