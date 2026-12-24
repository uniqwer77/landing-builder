import type { Theme, VideoBlock, VideoPlayerWidth } from '../../../../../core/types';

export interface VideoPreset {
  id: 'light' | 'dark' | 'wide' | 'narrow';
  label: string;
  playerWidth: VideoPlayerWidth;
  theme?: Theme;
}

export const VIDEO_PRESETS: VideoPreset[] = [
  { id: 'light', label: 'Светлый', theme: 'light', playerWidth: 'normal' },
  { id: 'dark', label: 'Тёмный', theme: 'dark', playerWidth: 'normal' },
  { id: 'wide', label: 'Широкий', playerWidth: 'wide' },
  { id: 'narrow', label: 'Узкий', playerWidth: 'narrow' },
];

export function findVideoPreset(block: VideoBlock): VideoPreset | undefined {
  if (block.playerWidth === 'wide') {
    return VIDEO_PRESETS.find((p) => p.id === 'wide');
  }
  if (block.playerWidth === 'narrow') {
    return VIDEO_PRESETS.find((p) => p.id === 'narrow');
  }
  if (block.theme === 'dark') {
    return VIDEO_PRESETS.find((p) => p.id === 'dark');
  }
  if (block.theme === 'light') {
    return VIDEO_PRESETS.find((p) => p.id === 'light');
  }
  return undefined;
}

export function getVideoPresetLabel(block: VideoBlock): string {
  return findVideoPreset(block)?.label ?? 'Обычный';
}

export function buildVideoPresetPatch(
  preset: VideoPreset,
): Partial<Omit<VideoBlock, 'id' | 'type'>> {
  return {
    ...(preset.theme ? { theme: preset.theme } : {}),
    playerWidth: preset.playerWidth,
    offsets: {},
    sizes: {},
  };
}
