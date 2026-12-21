import { createCarousel } from '../../../../core/carouselDefaults';
import { createCourseGrid } from '../../../../core/courseGridDefaults';
import { createCover } from '../../../../core/coverDefaults';
import { createCta } from '../../../../core/ctaDefaults';
import { createLeadForm } from '../../../../core/leadFormDefaults';
import { createMerits } from '../../../../core/meritsDefaults';
import { createPlatform } from '../../../../core/platformDefaults';
import { createPricing } from '../../../../core/pricingDefaults';
import { createStats } from '../../../../core/statsDefaults';
import { createSteps } from '../../../../core/stepsDefaults';
import type { LandingBlock } from '../../../../core/types';
import type { BlockType } from '../leftSidebar/catalog';

export function createBlock(type: BlockType): LandingBlock {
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
    case 'cover':
    default:
      return createCover();
  }
}
