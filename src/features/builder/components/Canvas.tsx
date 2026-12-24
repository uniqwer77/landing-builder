import { Fragment, memo, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { cx } from '../../../../core/cx';
import { buildSiteStyleVars } from '../../../../core/siteStyle';
import type { LandingBlock } from '../../../../core/types';
import { CarouselBlockView } from '../blocks/carousel/CarouselBlockView';
import { ContactsBlockView } from '../blocks/contacts/ContactsBlockView';
import { CourseGridBlockView } from '../blocks/courseGrid/CourseGridBlockView';
import { CoursesBlockView } from '../blocks/courses/CoursesBlockView';
import { CoverBlockView } from '../blocks/cover/CoverBlockView';
import { CtaBlockView } from '../blocks/cta/CtaBlockView';
import { DividerBlockView } from '../blocks/divider/DividerBlockView';
import { FaqBlockView } from '../blocks/faq/FaqBlockView';
import { FeaturesBlockView } from '../blocks/features/FeaturesBlockView';
import { GalleryBlockView } from '../blocks/gallery/GalleryBlockView';
import { HeadingBlockView } from '../blocks/heading/HeadingBlockView';
import { LeadFormBlockView } from '../blocks/leadForm/LeadFormBlockView';
import { LocationsBlockView } from '../blocks/locations/LocationsBlockView';
import { LogosBlockView } from '../blocks/logos/LogosBlockView';
import { MapBlockView } from '../blocks/map/MapBlockView';
import { MenuBlockView } from '../blocks/menu/MenuBlockView';
import { MeritsBlockView } from '../blocks/merits/MeritsBlockView';
import { PlatformBlockView } from '../blocks/platform/PlatformBlockView';
import { PopupBlockView } from '../blocks/popup/PopupBlockView';
import { PricingBlockView } from '../blocks/pricing/PricingBlockView';
import { PricingTableBlockView } from '../blocks/pricingTable/PricingTableBlockView';
import { ReviewsBlockView } from '../blocks/reviews/ReviewsBlockView';
import { StatsBlockView } from '../blocks/stats/StatsBlockView';
import { StepsBlockView } from '../blocks/steps/StepsBlockView';
import { TeachersBlockView } from '../blocks/teachers/TeachersBlockView';
import { TextColsBlockView } from '../blocks/textCols/TextColsBlockView';
import { TextPhotoBlockView } from '../blocks/textPhoto/TextPhotoBlockView';
import { TimerBlockView } from '../blocks/timer/TimerBlockView';
import { ZigzagBlockView } from '../blocks/zigzag/ZigzagBlockView';
import { CardsGridBlockView } from '../blocks/cardsGrid/CardsGridBlockView';
import { TabsBlockView } from '../blocks/tabs/TabsBlockView';
import { ChecklistBlockView } from '../blocks/checklist/ChecklistBlockView';
import { AudienceBlockView } from '../blocks/audience/AudienceBlockView';
import { AuthorBlockView } from '../blocks/author/AuthorBlockView';
import { ScheduleBlockView } from '../blocks/schedule/ScheduleBlockView';
import { BeforeAfterBlockView } from '../blocks/beforeAfter/BeforeAfterBlockView';
import { BonusesBlockView } from '../blocks/bonuses/BonusesBlockView';
import { CertificateBlockView } from '../blocks/certificate/CertificateBlockView';
import { SubscribeBlockView } from '../blocks/subscribe/SubscribeBlockView';
import { MarqueeBlockView } from '../blocks/marquee/MarqueeBlockView';
import { FilesBlockView } from '../blocks/files/FilesBlockView';
import { TableBlockView } from '../blocks/table/TableBlockView';
import { HtmlBlockView } from '../blocks/html/HtmlBlockView';
import { QuizBlockView } from '../blocks/quiz/QuizBlockView';
import { CalculatorBlockView } from '../blocks/calculator/CalculatorBlockView';
import { GroupsBlockView } from '../blocks/groups/GroupsBlockView';
import { VideoReviewsBlockView } from '../blocks/videoReviews/VideoReviewsBlockView';
import { RatingsBlockView } from '../blocks/ratings/RatingsBlockView';
import { GuaranteeBlockView } from '../blocks/guarantee/GuaranteeBlockView';
import { PromoBlockView } from '../blocks/promo/PromoBlockView';
import { SalariesBlockView } from '../blocks/salaries/SalariesBlockView';
import { RoadmapBlockView } from '../blocks/roadmap/RoadmapBlockView';
import { ArticlesBlockView } from '../blocks/articles/ArticlesBlockView';
import { PromoBarBlockView } from '../blocks/promoBar/PromoBarBlockView';
import { AnchorMenuBlockView } from '../blocks/anchorMenu/AnchorMenuBlockView';
import { FloatingButtonBlockView } from '../blocks/floatingButton/FloatingButtonBlockView';
import { FooterBlockView } from '../blocks/footer/FooterBlockView';
import { FullImageBlockView } from '../blocks/fullImage/FullImageBlockView';
import { MediaBlockView } from '../blocks/media/MediaBlockView';
import { ImageBlockView } from '../blocks/image/ImageBlockView';
import { VideoBlockView } from '../blocks/video/VideoBlockView';
import { DEVICE_WIDTHS, useBuilderStore } from '../store/builderStore';
import styles from './Canvas.module.css';
import { DropSlot } from './DropSlot';

const CanvasBlocks = memo(function CanvasBlocks({
  blocks,
  onAddCover,
}: {
  blocks: LandingBlock[];
  onAddCover: () => void;
}) {
  if (blocks.length === 0) {
    return (
      <div className={styles.empty}>
        <DropSlot index={0} />
        <button type="button" onClick={onAddCover}>
          Добавить блок «Обложка»
        </button>
      </div>
    );
  }

  return (
    <>
      {blocks.map((block, i) => (
        <Fragment key={block.id}>
          <DropSlot index={i} />
          {block.type === 'leadForm' ? (
            <LeadFormBlockView block={block} index={i} total={blocks.length} />
          ) : block.type === 'pricing' ? (
            <PricingBlockView block={block} index={i} total={blocks.length} />
          ) : block.type === 'cta' ? (
            <CtaBlockView block={block} index={i} total={blocks.length} />
          ) : block.type === 'carousel' ? (
            <CarouselBlockView block={block} index={i} total={blocks.length} />
          ) : block.type === 'grid' ? (
            <CourseGridBlockView block={block} index={i} total={blocks.length} />
          ) : block.type === 'platform' ? (
            <PlatformBlockView block={block} index={i} total={blocks.length} />
          ) : block.type === 'stats' ? (
            <StatsBlockView block={block} index={i} total={blocks.length} />
          ) : block.type === 'merits' ? (
            <MeritsBlockView block={block} index={i} total={blocks.length} />
          ) : block.type === 'steps' ? (
            <StepsBlockView block={block} index={i} total={blocks.length} />
          ) : block.type === 'teachers' ? (
            <TeachersBlockView block={block} index={i} total={blocks.length} />
          ) : block.type === 'heading' ? (
            <HeadingBlockView block={block} index={i} total={blocks.length} />
          ) : block.type === 'features' ? (
            <FeaturesBlockView block={block} index={i} total={blocks.length} />
          ) : block.type === 'courses' ? (
            <CoursesBlockView block={block} index={i} total={blocks.length} />
          ) : block.type === 'reviews' ? (
            <ReviewsBlockView block={block} index={i} total={blocks.length} />
          ) : block.type === 'locations' ? (
            <LocationsBlockView block={block} index={i} total={blocks.length} />
          ) : block.type === 'contacts' ? (
            <ContactsBlockView block={block} index={i} total={blocks.length} />
          ) : block.type === 'faq' ? (
            <FaqBlockView block={block} index={i} total={blocks.length} />
          ) : block.type === 'menu' ? (
            <MenuBlockView block={block} index={i} total={blocks.length} />
          ) : block.type === 'textCols' ? (
            <TextColsBlockView block={block} index={i} total={blocks.length} />
          ) : block.type === 'gallery' ? (
            <GalleryBlockView block={block} index={i} total={blocks.length} />
          ) : block.type === 'timer' ? (
            <TimerBlockView block={block} index={i} total={blocks.length} />
          ) : block.type === 'pricingTable' ? (
            <PricingTableBlockView block={block} index={i} total={blocks.length} />
          ) : block.type === 'logos' ? (
            <LogosBlockView block={block} index={i} total={blocks.length} />
          ) : block.type === 'map' ? (
            <MapBlockView block={block} index={i} total={blocks.length} />
          ) : block.type === 'divider' ? (
            <DividerBlockView block={block} index={i} total={blocks.length} />
          ) : block.type === 'popup' ? (
            <PopupBlockView block={block} index={i} total={blocks.length} />
          ) : block.type === 'textPhoto' ? (
            <TextPhotoBlockView block={block} index={i} total={blocks.length} />
          ) : block.type === 'zigzag' ? (
            <ZigzagBlockView block={block} index={i} total={blocks.length} />
          ) : block.type === 'cardsGrid' ? (
            <CardsGridBlockView block={block} index={i} total={blocks.length} />
          ) : block.type === 'tabs' ? (
            <TabsBlockView block={block} index={i} total={blocks.length} />
          ) : block.type === 'checklist' ? (
            <ChecklistBlockView block={block} index={i} total={blocks.length} />
          ) : block.type === 'audience' ? (
            <AudienceBlockView block={block} index={i} total={blocks.length} />
          ) : block.type === 'author' ? (
            <AuthorBlockView block={block} index={i} total={blocks.length} />
          ) : block.type === 'schedule' ? (
            <ScheduleBlockView block={block} index={i} total={blocks.length} />
          ) : block.type === 'beforeAfter' ? (
            <BeforeAfterBlockView block={block} index={i} total={blocks.length} />
          ) : block.type === 'bonuses' ? (
            <BonusesBlockView block={block} index={i} total={blocks.length} />
          ) : block.type === 'certificate' ? (
            <CertificateBlockView block={block} index={i} total={blocks.length} />
          ) : block.type === 'subscribe' ? (
            <SubscribeBlockView block={block} index={i} total={blocks.length} />
          ) : block.type === 'marquee' ? (
            <MarqueeBlockView block={block} index={i} total={blocks.length} />
          ) : block.type === 'files' ? (
            <FilesBlockView block={block} index={i} total={blocks.length} />
          ) : block.type === 'table' ? (
            <TableBlockView block={block} index={i} total={blocks.length} />
          ) : block.type === 'html' ? (
            <HtmlBlockView block={block} index={i} total={blocks.length} />
          ) : block.type === 'quiz' ? (
            <QuizBlockView block={block} index={i} total={blocks.length} />
          ) : block.type === 'calculator' ? (
            <CalculatorBlockView block={block} index={i} total={blocks.length} />
          ) : block.type === 'groups' ? (
            <GroupsBlockView block={block} index={i} total={blocks.length} />
          ) : block.type === 'videoReviews' ? (
            <VideoReviewsBlockView block={block} index={i} total={blocks.length} />
          ) : block.type === 'ratings' ? (
            <RatingsBlockView block={block} index={i} total={blocks.length} />
          ) : block.type === 'guarantee' ? (
            <GuaranteeBlockView block={block} index={i} total={blocks.length} />
          ) : block.type === 'promo' ? (
            <PromoBlockView block={block} index={i} total={blocks.length} />
          ) : block.type === 'salaries' ? (
            <SalariesBlockView block={block} index={i} total={blocks.length} />
          ) : block.type === 'roadmap' ? (
            <RoadmapBlockView block={block} index={i} total={blocks.length} />
          ) : block.type === 'articles' ? (
            <ArticlesBlockView block={block} index={i} total={blocks.length} />
          ) : block.type === 'promoBar' ? (
            <PromoBarBlockView block={block} index={i} total={blocks.length} />
          ) : block.type === 'anchorMenu' ? (
            <AnchorMenuBlockView block={block} index={i} total={blocks.length} />
          ) : block.type === 'floatingButton' ? (
            <FloatingButtonBlockView block={block} index={i} total={blocks.length} />
          ) : block.type === 'footer' ? (
            <FooterBlockView block={block} index={i} total={blocks.length} />
          ) : block.type === 'fullImage' ? (
            <FullImageBlockView block={block} index={i} total={blocks.length} />
          ) : block.type === 'media' ? (
            <MediaBlockView block={block} index={i} total={blocks.length} />
          ) : block.type === 'image' ? (
            <ImageBlockView block={block} index={i} total={blocks.length} />
          ) : block.type === 'video' ? (
            <VideoBlockView block={block} index={i} total={blocks.length} />
          ) : (
            <CoverBlockView block={block} index={i} total={blocks.length} />
          )}
        </Fragment>
      ))}
      <DropSlot index={blocks.length} />
    </>
  );
});

export function Canvas() {
  const blocks = useBuilderStore((s) => s.blocks);
  const siteStyle = useBuilderStore((s) => s.siteStyle);
  const device = useBuilderStore((s) => s.device);
  const zoom = useBuilderStore((s) => s.zoom);
  const addBlock = useBuilderStore((s) => s.addBlock);
  const handleAddCover = useMemo(() => () => addBlock('cover'), [addBlock]);

  const viewportRef = useRef<HTMLDivElement>(null);
  const artboardRef = useRef<HTMLDivElement>(null);
  const [naturalHeight, setNaturalHeight] = useState(0);

  const siteVars = useMemo(() => buildSiteStyleVars(siteStyle), [siteStyle]);
  const viewportWidth = DEVICE_WIDTHS[device];
  const scale = zoom / 100;

  useLayoutEffect(() => {
    const el = artboardRef.current;
    if (!el) return;

    const updateHeight = () => {
      if (el.offsetHeight > 0) {
        setNaturalHeight(el.offsetHeight);
      }
    };

    updateHeight();

    const observer = new ResizeObserver(updateHeight);
    observer.observe(el);
    return () => observer.disconnect();
  }, [device, blocks.length]);

  useEffect(() => {
    const el = viewportRef.current;
    if (!el) return;

    let wheelAccumulator = 0;

    const onWheel = (e: WheelEvent) => {
      if (!(e.ctrlKey || e.metaKey)) return;
      e.preventDefault();
      wheelAccumulator += e.deltaY;
      if (Math.abs(wheelAccumulator) < 36) return;

      const { zoomIn, zoomOut } = useBuilderStore.getState();
      if (wheelAccumulator < 0) zoomIn();
      else zoomOut();
      wheelAccumulator = 0;
    };

    el.addEventListener('wheel', onWheel, { passive: false });
    return () => el.removeEventListener('wheel', onWheel);
  }, []);

  const scaledWidth = Math.round(viewportWidth * scale);
  const scaledHeight = naturalHeight > 0 ? Math.round(naturalHeight * scale) : undefined;

  return (
    <div ref={viewportRef} className={styles.canvasViewport} data-device={device}>
      <div
        className={styles.scaleTrack}
        style={{
          width: `${scaledWidth}px`,
          height: scaledHeight !== undefined ? `${scaledHeight}px` : undefined,
        }}
      >
        <div
          ref={artboardRef}
          className={cx(styles.siteRoot, blocks.length === 0 && styles.siteRootEmpty)}
          style={{
            ...siteVars,
            width: `${viewportWidth}px`,
            transform: scale !== 1 ? `scale(${scale})` : undefined,
          }}
          data-site-root
          data-device={device}
        >
          <CanvasBlocks blocks={blocks} onAddCover={handleAddCover} />
        </div>
      </div>
    </div>
  );
}
