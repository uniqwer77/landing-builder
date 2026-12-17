import { createCover } from '../../../../core/coverDefaults';
import { createLeadForm } from '../../../../core/leadFormDefaults';
import type { LandingBlock } from '../../../../core/types';
import type { BlockType } from '../leftSidebar/catalog';

export function createBlock(type: BlockType): LandingBlock {
  switch (type) {
    case 'leadForm':
      return createLeadForm();
    case 'cover':
    default:
      return createCover();
  }
}
