import { createCarousel } from '../../../../core/carouselDefaults';
import { createContacts } from '../../../../core/contactsDefaults';
import { createCourseGrid } from '../../../../core/courseGridDefaults';
import { createCourses } from '../../../../core/coursesDefaults';
import { createCover } from '../../../../core/coverDefaults';
import { createCta } from '../../../../core/ctaDefaults';
import { createDivider } from '../../../../core/dividerDefaults';
import { createFaq } from '../../../../core/faqDefaults';
import { createFeatures } from '../../../../core/featuresDefaults';
import { createGallery } from '../../../../core/galleryDefaults';
import { createHeading } from '../../../../core/headingDefaults';
import { createLeadForm } from '../../../../core/leadFormDefaults';
import { createLocations } from '../../../../core/locationsDefaults';
import { createLogos } from '../../../../core/logosDefaults';
import { createMap } from '../../../../core/mapDefaults';
import { createMenu } from '../../../../core/menuDefaults';
import { createMerits } from '../../../../core/meritsDefaults';
import { createPlatform } from '../../../../core/platformDefaults';
import { createPopup } from '../../../../core/popupDefaults';
import { createPricing } from '../../../../core/pricingDefaults';
import { createPricingTable } from '../../../../core/pricingTableDefaults';
import { createReviews } from '../../../../core/reviewsDefaults';
import { createStats } from '../../../../core/statsDefaults';
import { createSteps } from '../../../../core/stepsDefaults';
import { createTeachers } from '../../../../core/teachersDefaults';
import { createTextCols } from '../../../../core/textColsDefaults';
import { createTextPhoto } from '../../../../core/textPhotoDefaults';
import { createTimer } from '../../../../core/timerDefaults';
import { createZigzag } from '../../../../core/zigzagDefaults';
import { createCardsGrid } from '../../../../core/cardsGridDefaults';
import { createTabs } from '../../../../core/tabsDefaults';
import { createChecklist } from '../../../../core/checklistDefaults';
import { createAudience } from '../../../../core/audienceDefaults';
import { createAuthor } from '../../../../core/authorDefaults';
import { createSchedule } from '../../../../core/scheduleDefaults';
import { createBeforeAfter } from '../../../../core/beforeAfterDefaults';
import { createBonuses } from '../../../../core/bonusesDefaults';
import { createCertificate } from '../../../../core/certificateDefaults';
import { createSubscribe } from '../../../../core/subscribeDefaults';
import { createMarquee } from '../../../../core/marqueeDefaults';
import { createFiles } from '../../../../core/filesDefaults';
import { createTable } from '../../../../core/tableDefaults';
import { createHtml } from '../../../../core/htmlDefaults';
import { createQuiz } from '../../../../core/quizDefaults';
import { createCalculator } from '../../../../core/calculatorDefaults';
import { createGroups } from '../../../../core/groupsDefaults';
import { createVideoReviews } from '../../../../core/videoReviewsDefaults';
import { createRatings } from '../../../../core/ratingsDefaults';
import { createGuarantee } from '../../../../core/guaranteeDefaults';
import { createPromo } from '../../../../core/promoDefaults';
import { createSalaries } from '../../../../core/salariesDefaults';
import { createRoadmap } from '../../../../core/roadmapDefaults';
import { createArticles } from '../../../../core/articlesDefaults';
import { createPromoBar } from '../../../../core/promoBarDefaults';
import { createAnchorMenu } from '../../../../core/anchorMenuDefaults';
import { createFloatingButton } from '../../../../core/floatingButtonDefaults';
import { createFooter } from '../../../../core/footerDefaults';
import { createFullImage } from '../../../../core/fullImageDefaults';
import { createMedia } from '../../../../core/mediaDefaults';
import { createImage } from '../../../../core/imageDefaults';
import { createVideo } from '../../../../core/videoDefaults';
import type { LandingBlock, Theme } from '../../../../core/types';
import type { BlockType } from '../leftSidebar/catalog';

function createBaseBlock(type: BlockType): LandingBlock {
  switch (type) {
    case 'leadForm':
      return createLeadForm();
    case 'pricing':
      return createPricing();
    case 'cta':
      return createCta();
    case 'carousel':
      return createCarousel();
    case 'grid':
      return createCourseGrid();
    case 'platform':
      return createPlatform();
    case 'stats':
      return createStats();
    case 'merits':
      return createMerits();
    case 'steps':
      return createSteps();
    case 'teachers':
      return createTeachers();
    case 'heading':
      return createHeading();
    case 'features':
      return createFeatures();
    case 'courses':
      return createCourses();
    case 'reviews':
      return createReviews();
    case 'locations':
      return createLocations();
    case 'contacts':
      return createContacts();
    case 'faq':
      return createFaq();
    case 'menu':
      return createMenu();
    case 'textCols':
      return createTextCols();
    case 'gallery':
      return createGallery();
    case 'timer':
      return createTimer();
    case 'pricingTable':
      return createPricingTable();
    case 'logos':
      return createLogos();
    case 'map':
      return createMap();
    case 'divider':
      return createDivider();
    case 'popup':
      return createPopup();
    case 'textPhoto':
      return createTextPhoto();
    case 'zigzag':
      return createZigzag();
    case 'cardsGrid':
      return createCardsGrid();
    case 'tabs':
      return createTabs();
    case 'checklist':
      return createChecklist();
    case 'audience':
      return createAudience();
    case 'author':
      return createAuthor();
    case 'schedule':
      return createSchedule();
    case 'beforeAfter':
      return createBeforeAfter();
    case 'bonuses':
      return createBonuses();
    case 'certificate':
      return createCertificate();
    case 'subscribe':
      return createSubscribe();
    case 'marquee':
      return createMarquee();
    case 'files':
      return createFiles();
    case 'table':
      return createTable();
    case 'html':
      return createHtml();
    case 'quiz':
      return createQuiz();
    case 'calculator':
      return createCalculator();
    case 'groups':
      return createGroups();
    case 'videoReviews':
      return createVideoReviews();
    case 'ratings':
      return createRatings();
    case 'guarantee':
      return createGuarantee();
    case 'promo':
      return createPromo();
    case 'salaries':
      return createSalaries();
    case 'roadmap':
      return createRoadmap();
    case 'articles':
      return createArticles();
    case 'promoBar':
      return createPromoBar();
    case 'anchorMenu':
      return createAnchorMenu();
    case 'floatingButton':
      return createFloatingButton();
    case 'footer':
      return createFooter();
    case 'fullImage':
      return createFullImage();
    case 'media':
      return createMedia();
    case 'image':
      return createImage();
    case 'video':
      return createVideo();
    case 'cover':
    default:
      return createCover();
  }
}

export function createBlock(type: BlockType, theme?: Theme): LandingBlock {
  const block = createBaseBlock(type);
  return theme ? { ...block, theme } : block;
}
