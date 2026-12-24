import type { RatingsBlock, RatingsLayout } from '../../../../../core/types';

export type RatingsPresetId = 'row' | 'cards' | 'strip';

export interface RatingsPreset {
  id: RatingsPresetId;
  label: string;
  layout: RatingsLayout;
}

export const RATINGS_PRESETS: RatingsPreset[] = [
  { id: 'row', label: 'В ряд', layout: 'row' },
  { id: 'cards', label: 'Карточки', layout: 'cards' },
  { id: 'strip', label: 'Полоса', layout: 'strip' },
];

export function findRatingsPreset(
  block: Pick<RatingsBlock, 'layout'>,
): RatingsPreset | undefined {
  return RATINGS_PRESETS.find((p) => p.layout === block.layout);
}

export function getRatingsPresetLabel(
  block: Pick<RatingsBlock, 'layout'>,
): string {
  const preset = findRatingsPreset(block);
  if (preset) return preset.label;
  if (block.layout === 'cards') return 'Карточки';
  if (block.layout === 'strip') return 'Полоса';
  return 'В ряд';
}

export function buildRatingsPresetPatch(
  preset: RatingsPreset,
): Partial<Omit<RatingsBlock, 'id' | 'type'>> {
  return {
    layout: preset.layout,
  };
}
