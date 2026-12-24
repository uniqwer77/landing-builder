import type { MediaBlock, MediaLayout } from '../../../../../core/types';

export type MediaPresetId = MediaLayout;

export interface MediaPreset {
  id: MediaPresetId;
  label: string;
  layout: MediaLayout;
}

export const MEDIA_PRESETS: MediaPreset[] = [
  { id: 'videoGrid', label: 'Видео + сетка', layout: 'videoGrid' },
  { id: 'split', label: 'Сплит', layout: 'split' },
  { id: 'gallery', label: 'Только галерея', layout: 'gallery' },
  { id: 'carousel', label: 'Карусель', layout: 'carousel' },
  { id: 'auto', label: 'Авто-лента', layout: 'auto' },
];

export function findMediaPreset(block: Pick<MediaBlock, 'layout'>): MediaPreset {
  return MEDIA_PRESETS.find((p) => p.layout === block.layout) ?? MEDIA_PRESETS[0];
}

export function getMediaPresetLabel(block: Pick<MediaBlock, 'layout'>): string {
  return findMediaPreset(block).label;
}

export function buildMediaPresetPatch(
  preset: MediaPreset,
): Partial<Omit<MediaBlock, 'id' | 'type'>> {
  return {
    layout: preset.layout,
  };
}
