import type { ReviewsBlock, ReviewsLayout } from '../../../../../core/types';

export type ReviewsPresetId = 'grid3' | 'grid2' | 'plain';

export interface ReviewsPreset {
  id: ReviewsPresetId;
  label: string;
  layout: Exclude<ReviewsLayout, 'dark'>;
}

export const REVIEWS_PRESETS: ReviewsPreset[] = [
  { id: 'grid3', label: 'Сетка · 3', layout: 'grid3' },
  { id: 'grid2', label: 'Сетка · 2', layout: 'grid2' },
  { id: 'plain', label: 'Без рамок', layout: 'plain' },
];

const LAYOUT_FALLBACK_LABELS: Record<ReviewsLayout, string> = {
  grid3: 'Сетка · 3',
  grid2: 'Сетка · 2',
  plain: 'Без рамок',
  dark: 'Сетка · 3',
};

export function findReviewsPreset(
  block: Pick<ReviewsBlock, 'layout'>,
): ReviewsPreset | undefined {
  const layout = block.layout === 'dark' ? 'grid3' : block.layout;
  return REVIEWS_PRESETS.find((p) => p.layout === layout);
}

export function getReviewsPresetLabel(
  block: Pick<ReviewsBlock, 'layout'>,
): string {
  const preset = findReviewsPreset(block);
  if (preset) return preset.label;
  return LAYOUT_FALLBACK_LABELS[block.layout];
}

export function buildReviewsPresetPatch(
  preset: ReviewsPreset,
): Partial<Omit<ReviewsBlock, 'id' | 'type'>> {
  return {
    layout: preset.layout,
  };
}
