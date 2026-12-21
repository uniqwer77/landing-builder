import type { PlatformBlock, PlatformLayout, PlatformTheme } from '../../../../../core/types';

export type PlatformPresetId =
  | 'split-light'
  | 'big-light'
  | 'carousel-light'
  | 'gallery-light'
  | 'split-dark';

export interface PlatformPreset {
  id: PlatformPresetId;
  label: string;
  layout: PlatformLayout;
  theme: PlatformTheme;
}

export const PLATFORM_PRESETS: PlatformPreset[] = [
  {
    id: 'split-light',
    label: 'Текст + экран',
    layout: 'split',
    theme: 'auto',
  },
  {
    id: 'big-light',
    label: 'Крупные экраны',
    layout: 'big',
    theme: 'auto',
  },
  {
    id: 'carousel-light',
    label: 'Карусель',
    layout: 'carousel',
    theme: 'auto',
  },
  {
    id: 'gallery-light',
    label: 'Галерея',
    layout: 'gallery',
    theme: 'auto',
  },
  {
    id: 'split-dark',
    label: 'Тёмный сплит',
    layout: 'split',
    theme: 'dark',
  },
];

const LAYOUT_FALLBACK_LABELS: Record<PlatformLayout, string> = {
  split: 'Текст + экран',
  big: 'Крупные экраны',
  carousel: 'Карусель',
  gallery: 'Галерея',
};

export function findPlatformPreset(
  b: Pick<PlatformBlock, 'layout' | 'theme'>,
): PlatformPreset | undefined {
  return PLATFORM_PRESETS.find((p) => p.layout === b.layout && p.theme === b.theme);
}

export function getPlatformPresetLabel(b: Pick<PlatformBlock, 'layout' | 'theme'>): string {
  const preset = findPlatformPreset(b);
  if (preset) return preset.label;
  const base = LAYOUT_FALLBACK_LABELS[b.layout];
  if (b.theme === 'dark') return `${base} · тёмный`;
  if (b.theme === 'light') return `${base} · светлый`;
  return base;
}

export function buildPlatformPresetPatch(
  preset: PlatformPreset,
): Partial<Omit<PlatformBlock, 'id' | 'type'>> {
  return {
    layout: preset.layout,
    theme: preset.theme,
  };
}
