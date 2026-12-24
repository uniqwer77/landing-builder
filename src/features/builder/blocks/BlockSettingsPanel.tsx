import { useBuilderStore } from '../store/builderStore';
import { CarouselSettingsPanel } from './carousel/CarouselSettingsPanel';
import { ContactsSettingsPanel } from './contacts/ContactsSettingsPanel';
import { CourseGridSettingsPanel } from './courseGrid/CourseGridSettingsPanel';
import { CoursesSettingsPanel } from './courses/CoursesSettingsPanel';
import { CoverSettingsPanel } from './cover/CoverSettingsPanel';
import styles from './cover/CoverSettings.module.css';
import { CtaSettingsPanel } from './cta/CtaSettingsPanel';
import { DividerSettingsPanel } from './divider/DividerSettingsPanel';
import { FaqSettingsPanel } from './faq/FaqSettingsPanel';
import { FeaturesSettingsPanel } from './features/FeaturesSettingsPanel';
import { GallerySettingsPanel } from './gallery/GallerySettingsPanel';
import { HeadingSettingsPanel } from './heading/HeadingSettingsPanel';
import { LeadFormSettingsPanel } from './leadForm/LeadFormSettingsPanel';
import { LocationsSettingsPanel } from './locations/LocationsSettingsPanel';
import { LogosSettingsPanel } from './logos/LogosSettingsPanel';
import { MapSettingsPanel } from './map/MapSettingsPanel';
import { MenuSettingsPanel } from './menu/MenuSettingsPanel';
import { MeritsSettingsPanel } from './merits/MeritsSettingsPanel';
import { PlatformSettingsPanel } from './platform/PlatformSettingsPanel';
import { PopupSettingsPanel } from './popup/PopupSettingsPanel';
import { PricingSettingsPanel } from './pricing/PricingSettingsPanel';
import { PricingTableSettingsPanel } from './pricingTable/PricingTableSettingsPanel';
import { ReviewsSettingsPanel } from './reviews/ReviewsSettingsPanel';
import { StatsSettingsPanel } from './stats/StatsSettingsPanel';
import { StepsSettingsPanel } from './steps/StepsSettingsPanel';
import { TeachersSettingsPanel } from './teachers/TeachersSettingsPanel';
import { TextColsSettingsPanel } from './textCols/TextColsSettingsPanel';
import { TextPhotoSettingsPanel } from './textPhoto/TextPhotoSettingsPanel';
import { TimerSettingsPanel } from './timer/TimerSettingsPanel';
import { ZigzagSettingsPanel } from './zigzag/ZigzagSettingsPanel';
import { CardsGridSettingsPanel } from './cardsGrid/CardsGridSettingsPanel';
import { TabsSettingsPanel } from './tabs/TabsSettingsPanel';
import { ChecklistSettingsPanel } from './checklist/ChecklistSettingsPanel';
import { AudienceSettingsPanel } from './audience/AudienceSettingsPanel';
import { AuthorSettingsPanel } from './author/AuthorSettingsPanel';
import { ScheduleSettingsPanel } from './schedule/ScheduleSettingsPanel';
import { BeforeAfterSettingsPanel } from './beforeAfter/BeforeAfterSettingsPanel';
import { BonusesSettingsPanel } from './bonuses/BonusesSettingsPanel';
import { CertificateSettingsPanel } from './certificate/CertificateSettingsPanel';
import { SubscribeSettingsPanel } from './subscribe/SubscribeSettingsPanel';
import { MarqueeSettingsPanel } from './marquee/MarqueeSettingsPanel';
import { FilesSettingsPanel } from './files/FilesSettingsPanel';
import { TableSettingsPanel } from './table/TableSettingsPanel';
import { HtmlSettingsPanel } from './html/HtmlSettingsPanel';
import { QuizSettingsPanel } from './quiz/QuizSettingsPanel';
import { CalculatorSettingsPanel } from './calculator/CalculatorSettingsPanel';
import { GroupsSettingsPanel } from './groups/GroupsSettingsPanel';
import { VideoReviewsSettingsPanel } from './videoReviews/VideoReviewsSettingsPanel';
import { RatingsSettingsPanel } from './ratings/RatingsSettingsPanel';
import { GuaranteeSettingsPanel } from './guarantee/GuaranteeSettingsPanel';
import { PromoSettingsPanel } from './promo/PromoSettingsPanel';
import { SalariesSettingsPanel } from './salaries/SalariesSettingsPanel';
import { RoadmapSettingsPanel } from './roadmap/RoadmapSettingsPanel';
import { ArticlesSettingsPanel } from './articles/ArticlesSettingsPanel';
import { PromoBarSettingsPanel } from './promoBar/PromoBarSettingsPanel';
import { AnchorMenuSettingsPanel } from './anchorMenu/AnchorMenuSettingsPanel';
import { FloatingButtonSettingsPanel } from './floatingButton/FloatingButtonSettingsPanel';
import { FooterSettingsPanel } from './footer/FooterSettingsPanel';
import { FullImageSettingsPanel } from './fullImage/FullImageSettingsPanel';
import { MediaSettingsPanel } from './media/MediaSettingsPanel';
import { ImageSettingsPanel } from './image/ImageSettingsPanel';
import { VideoSettingsPanel } from './video/VideoSettingsPanel';

export function BlockSettingsPanel() {
  const block = useBuilderStore((s) => s.blocks.find((b) => b.id === s.selectedBlockId));

  if (!block) {
    return (
      <aside className={styles.panel}>
        <p className={styles.empty}>Выберите блок на холсте, чтобы изменить его настройки.</p>
      </aside>
    );
  }

  switch (block.type) {
    case 'leadForm':
      return <LeadFormSettingsPanel block={block} />;
    case 'pricing':
      return <PricingSettingsPanel block={block} />;
    case 'cta':
      return <CtaSettingsPanel block={block} />;
    case 'carousel':
      return <CarouselSettingsPanel block={block} />;
    case 'grid':
      return <CourseGridSettingsPanel key={block.id} block={block} />;
    case 'platform':
      return <PlatformSettingsPanel key={block.id} block={block} />;
    case 'stats':
      return <StatsSettingsPanel key={block.id} block={block} />;
    case 'merits':
      return <MeritsSettingsPanel key={block.id} block={block} />;
    case 'steps':
      return <StepsSettingsPanel key={block.id} block={block} />;
    case 'teachers':
      return <TeachersSettingsPanel key={block.id} block={block} />;
    case 'heading':
      return <HeadingSettingsPanel key={block.id} block={block} />;
    case 'features':
      return <FeaturesSettingsPanel key={block.id} block={block} />;
    case 'courses':
      return <CoursesSettingsPanel key={block.id} block={block} />;
    case 'reviews':
      return <ReviewsSettingsPanel key={block.id} block={block} />;
    case 'locations':
      return <LocationsSettingsPanel key={block.id} block={block} />;
    case 'contacts':
      return <ContactsSettingsPanel key={block.id} block={block} />;
    case 'faq':
      return <FaqSettingsPanel key={block.id} block={block} />;
    case 'menu':
      return <MenuSettingsPanel key={block.id} block={block} />;
    case 'textCols':
      return <TextColsSettingsPanel key={block.id} block={block} />;
    case 'gallery':
      return <GallerySettingsPanel key={block.id} block={block} />;
    case 'timer':
      return <TimerSettingsPanel key={block.id} block={block} />;
    case 'pricingTable':
      return <PricingTableSettingsPanel key={block.id} block={block} />;
    case 'logos':
      return <LogosSettingsPanel key={block.id} block={block} />;
    case 'map':
      return <MapSettingsPanel key={block.id} block={block} />;
    case 'divider':
      return <DividerSettingsPanel key={block.id} block={block} />;
    case 'popup':
      return <PopupSettingsPanel key={block.id} block={block} />;
    case 'textPhoto':
      return <TextPhotoSettingsPanel key={block.id} block={block} />;
    case 'zigzag':
      return <ZigzagSettingsPanel key={block.id} block={block} />;
    case 'cardsGrid':
      return <CardsGridSettingsPanel key={block.id} block={block} />;
    case 'tabs':
      return <TabsSettingsPanel key={block.id} block={block} />;
    case 'checklist':
      return <ChecklistSettingsPanel key={block.id} block={block} />;
    case 'audience':
      return <AudienceSettingsPanel key={block.id} block={block} />;
    case 'author':
      return <AuthorSettingsPanel key={block.id} block={block} />;
    case 'schedule':
      return <ScheduleSettingsPanel key={block.id} block={block} />;
    case 'beforeAfter':
      return <BeforeAfterSettingsPanel key={block.id} block={block} />;
    case 'bonuses':
      return <BonusesSettingsPanel key={block.id} block={block} />;
    case 'certificate':
      return <CertificateSettingsPanel key={block.id} block={block} />;
    case 'subscribe':
      return <SubscribeSettingsPanel key={block.id} block={block} />;
    case 'marquee':
      return <MarqueeSettingsPanel key={block.id} block={block} />;
    case 'files':
      return <FilesSettingsPanel key={block.id} block={block} />;
    case 'table':
      return <TableSettingsPanel key={block.id} block={block} />;
    case 'html':
      return <HtmlSettingsPanel key={block.id} block={block} />;
    case 'quiz':
      return <QuizSettingsPanel key={block.id} block={block} />;
    case 'calculator':
      return <CalculatorSettingsPanel key={block.id} block={block} />;
    case 'groups':
      return <GroupsSettingsPanel key={block.id} block={block} />;
    case 'videoReviews':
      return <VideoReviewsSettingsPanel key={block.id} block={block} />;
    case 'ratings':
      return <RatingsSettingsPanel key={block.id} block={block} />;
    case 'guarantee':
      return <GuaranteeSettingsPanel key={block.id} block={block} />;
    case 'promo':
      return <PromoSettingsPanel key={block.id} block={block} />;
    case 'salaries':
      return <SalariesSettingsPanel key={block.id} block={block} />;
    case 'roadmap':
      return <RoadmapSettingsPanel key={block.id} block={block} />;
    case 'articles':
      return <ArticlesSettingsPanel key={block.id} block={block} />;
    case 'promoBar':
      return <PromoBarSettingsPanel key={block.id} block={block} />;
    case 'anchorMenu':
      return <AnchorMenuSettingsPanel key={block.id} block={block} />;
    case 'floatingButton':
      return <FloatingButtonSettingsPanel key={block.id} block={block} />;
    case 'footer':
      return <FooterSettingsPanel key={block.id} block={block} />;
    case 'fullImage':
      return <FullImageSettingsPanel key={block.id} block={block} />;
    case 'media':
      return <MediaSettingsPanel key={block.id} block={block} />;
    case 'image':
      return <ImageSettingsPanel key={block.id} block={block} />;
    case 'video':
      return <VideoSettingsPanel key={block.id} block={block} />;
    case 'cover':
    default:
      return <CoverSettingsPanel />;
  }
}
