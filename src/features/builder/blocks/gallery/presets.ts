import type {
  GalleryAspect,
  GalleryBlock,
  GalleryColumns,
  GalleryLayout,
} from '../../../../../core/types';

export type GalleryPresetId = 'grid3' | 'grid4' | 'masonry' | 'slider';

export interface GalleryPreset {
  id: GalleryPresetId;
  label: string;
  layout: GalleryLayout;
  columns?: GalleryColumns;
  aspect?: GalleryAspect;
}

export const GALLERY_PRESETS: GalleryPreset[] = [
  { id: 'grid3', label: 'Сетка · 3', layout: 'grid', columns: 3, aspect: '4:3' },
  { id: 'grid4', label: 'Сетка · 4', layout: 'grid', columns: 4, aspect: '4:3' },
  { id: 'masonry', label: 'Мозаика', layout: 'masonry', columns: 3 },
  { id: 'slider', label: 'Слайдер', layout: 'slider', aspect: '4:3' },
];

export function findGalleryPreset(
  block: Pick<GalleryBlock, 'layout' | 'columns'>,
): GalleryPreset {
  if (block.layout === 'slider') return GALLERY_PRESETS[3];
  if (block.layout === 'masonry') return GALLERY_PRESETS[2];
  if (block.columns === 4) return GALLERY_PRESETS[1];
  return GALLERY_PRESETS[0];
}

export function getGalleryPresetLabel(
  block: Pick<GalleryBlock, 'layout' | 'columns'>,
): string {
  return findGalleryPreset(block).label;
}

export function buildGalleryPresetPatch(
  preset: GalleryPreset,
): Partial<Omit<GalleryBlock, 'id' | 'type'>> {
  return {
    layout: preset.layout,
    ...(preset.columns !== undefined ? { columns: preset.columns } : {}),
    ...(preset.aspect !== undefined ? { aspect: preset.aspect } : {}),
  };
}
