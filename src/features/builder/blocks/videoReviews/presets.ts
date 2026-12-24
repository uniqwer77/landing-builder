import type { VideoReviewsBlock, VideoReviewsLayout } from '../../../../../core/types';

export type VideoReviewsPresetId = 'grid3' | 'grid2' | 'carousel';

export interface VideoReviewsPreset {
  id: VideoReviewsPresetId;
  label: string;
  layout: VideoReviewsLayout;
}

export const VIDEO_REVIEWS_PRESETS: VideoReviewsPreset[] = [
  { id: 'grid3', label: 'Сетка · 3', layout: 'grid3' },
  { id: 'grid2', label: 'Сетка · 2', layout: 'grid2' },
  { id: 'carousel', label: 'Карусель', layout: 'carousel' },
];

export function findVideoReviewsPreset(
  block: Pick<VideoReviewsBlock, 'layout'>,
): VideoReviewsPreset | undefined {
  return VIDEO_REVIEWS_PRESETS.find((p) => p.layout === block.layout);
}

export function getVideoReviewsPresetLabel(
  block: Pick<VideoReviewsBlock, 'layout'>,
): string {
  const preset = findVideoReviewsPreset(block);
  if (preset) return preset.label;
  if (block.layout === 'grid2') return 'Сетка · 2';
  if (block.layout === 'carousel') return 'Карусель';
  return 'Сетка · 3';
}

export function buildVideoReviewsPresetPatch(
  preset: VideoReviewsPreset,
): Partial<Omit<VideoReviewsBlock, 'id' | 'type'>> {
  return {
    layout: preset.layout,
  };
}
