import type { ReviewsBlock, ReviewsLayout, ReviewsTheme } from '../../../../../core/types';

export type ReviewsPresetId = 'grid3' | 'grid2' | 'plain' | 'dark';

export interface ReviewsPreset {
  id: ReviewsPresetId;
  label: string;
  layout: ReviewsLayout;
  theme: ReviewsTheme;
}

export const REVIEWS_PRESETS: ReviewsPreset[] = [
  { id: 'grid3', label: 'Сетка · 3', layout: 'grid3', theme: 'auto' },
  { id: 'grid2', label: 'Сетка · 2', layout: 'grid2', theme: 'auto' },
  { id: 'plain', label: 'Без рамок', layout: 'plain', theme: 'auto' },
  { id: 'dark', label: 'Тёмный', layout: 'grid3', theme: 'dark' },
];

const LAYOUT_FALLBACK_LABELS: Record<ReviewsLayout, string> = {
  grid3: 'Сетка · 3',
  grid2: 'Сетка · 2',
  plain: 'Без рамок',
  dark: 'Тёмный',
};

export function findReviewsPreset(
  block: Pick<ReviewsBlock, 'layout' | 'theme'>,
): ReviewsPreset | undefined {
  const layout = block.layout === 'dark' ? 'grid3' : block.layout;
  const theme = block.theme ?? (block.layout === 'dark' ? 'dark' : 'auto');
  return REVIEWS_PRESETS.find((p) => p.layout === layout && p.theme === theme);
}

export function getReviewsPresetLabel(
  block: Pick<ReviewsBlock, 'layout' | 'theme'>,
): string {
  const preset = findReviewsPreset(block);
  if (preset) return preset.label;
  const layout = block.layout === 'dark' ? 'grid3' : block.layout;
  const theme = block.theme ?? (block.layout === 'dark' ? 'dark' : 'auto');
  const base = LAYOUT_FALLBACK_LABELS[layout];
  if (theme === 'dark') return `${base} · тёмный`;
  if (theme === 'light') return `${base} · светлый`;
  return base;
}

export function buildReviewsPresetPatch(
  preset: ReviewsPreset,
): Partial<Omit<ReviewsBlock, 'id' | 'type'>> {
  return {
    layout: preset.layout,
    theme: preset.theme,
  };
}
