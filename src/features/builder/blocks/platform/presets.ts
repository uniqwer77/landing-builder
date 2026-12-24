import type { PlatformBlock, PlatformLayout } from '../../../../../core/types';

export type PlatformPresetId = 'split' | 'big' | 'carousel' | 'gallery' | 'split-reverse';

export interface PlatformPreset {
  id: PlatformPresetId;
  label: string;
  layout: PlatformLayout;
}

export const PLATFORM_PRESETS: PlatformPreset[] = [
  {
    id: 'split',
    label: 'Текст + экран',
    layout: 'split',
  },
  {
    id: 'big',
    label: 'Крупные экраны',
    layout: 'big',
  },
  {
    id: 'carousel',
    label: 'Карусель',
    layout: 'carousel',
  },
  {
    id: 'gallery',
    label: 'Галерея',
    layout: 'gallery',
  },
  {
    id: 'split-reverse',
    label: 'Сплит',
    layout: 'split-reverse',
  },
];

export function findPlatformPreset(
  b: Pick<PlatformBlock, 'layout'>,
): PlatformPreset | undefined {
  return PLATFORM_PRESETS.find((p) => p.layout === b.layout);
}

export function getPlatformPresetLabel(b: Pick<PlatformBlock, 'layout'>): string {
  return findPlatformPreset(b)?.label ?? 'Текст + экран';
}

export function buildPlatformPresetPatch(
  preset: PlatformPreset,
): Partial<Omit<PlatformBlock, 'id' | 'type'>> {
  return {
    layout: preset.layout,
  };
}
