import { createCover } from '../../../../core/coverDefaults';
import type { CoverBlock } from '../../../../core/types';
import type { BlockType } from '../leftSidebar/catalog';

export function createBlock(type: BlockType): CoverBlock {
  switch (type) {
    case 'cover':
      return createCover();
    default:
      return createCover();
  }
}
