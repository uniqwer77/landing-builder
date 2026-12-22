import type { FeaturesBlock, FeaturesLayout, FeaturesTheme } from '../../../../../core/types';

export type FeaturesPresetId = 'cards4' | 'cards3' | 'plain' | 'numbered' | 'rows' | 'dark';

export interface FeaturesPreset {
  id: FeaturesPresetId;
  label: string;
  layout: FeaturesLayout;
  theme: FeaturesTheme;
}

export const FEATURES_PRESETS: FeaturesPreset[] = [
  { id: 'cards4', label: 'Карточки · 4', layout: 'cards4', theme: 'auto' },
  { id: 'cards3', label: 'Карточки · 3', layout: 'cards3', theme: 'auto' },
  { id: 'plain', label: 'Без рамок', layout: 'plain', theme: 'auto' },
  { id: 'numbered', label: 'Нумерованные', layout: 'numbered', theme: 'auto' },
  { id: 'rows', label: 'Строки', layout: 'rows', theme: 'auto' },
  { id: 'dark', label: 'Тёмный', layout: 'cards4', theme: 'dark' },
];

const LAYOUT_FALLBACK_LABELS: Record<FeaturesLayout, string> = {
  cards4: 'Карточки · 4',
  cards3: 'Карточки · 3',
  plain: 'Без рамок',
  numbered: 'Нумерованные',
  rows: 'Строки',
  dark: 'Тёмный',
};

export function findFeaturesPreset(
  block: Pick<FeaturesBlock, 'layout' | 'theme'>,
): FeaturesPreset | undefined {
  const layout = block.layout === 'dark' ? 'cards4' : block.layout;
  const theme = block.theme ?? (block.layout === 'dark' ? 'dark' : 'auto');
  return FEATURES_PRESETS.find((p) => p.layout === layout && p.theme === theme);
}

export function getFeaturesPresetLabel(
  block: Pick<FeaturesBlock, 'layout' | 'theme'>,
): string {
  const preset = findFeaturesPreset(block);
  if (preset) return preset.label;
  const layout = block.layout === 'dark' ? 'cards4' : block.layout;
  const theme = block.theme ?? (block.layout === 'dark' ? 'dark' : 'auto');
  const base = LAYOUT_FALLBACK_LABELS[layout];
  if (theme === 'dark') return `${base} · тёмный`;
  if (theme === 'light') return `${base} · светлый`;
  return base;
}

export function buildFeaturesPresetPatch(
  preset: FeaturesPreset,
): Partial<Omit<FeaturesBlock, 'id' | 'type'>> {
  return {
    layout: preset.layout,
    theme: preset.theme,
  };
}
