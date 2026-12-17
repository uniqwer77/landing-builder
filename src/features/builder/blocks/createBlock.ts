import { createCover } from '../../../../core/coverDefaults';
import { createLeadForm } from '../../../../core/leadFormDefaults';
import { createPricing } from '../../../../core/pricingDefaults';
import type { LandingBlock } from '../../../../core/types';
import type { BlockType } from '../leftSidebar/catalog';

export function createBlock(type: BlockType): LandingBlock {
  switch (type) {
    case 'leadForm':
      return createLeadForm();
    case 'pricing':
      return createPricing();
    case 'cover':
    default:
      return createCover();
  }
}
