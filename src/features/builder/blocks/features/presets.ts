import type { FeaturesBlock, FeaturesLayout } from '../../../../../core/types';

export type FeaturesPresetId = 'cards4' | 'cards3' | 'plain' | 'numbered' | 'rows';

export interface FeaturesPreset {
  id: FeaturesPresetId;
  label: string;
  layout: Exclude<FeaturesLayout, 'dark'>;
}

export const FEATURES_PRESETS: FeaturesPreset[] = [
  { id: 'cards4', label: 'Карточки · 4', layout: 'cards4' },
  { id: 'cards3', label: 'Карточки · 3', layout: 'cards3' },
  { id: 'plain', label: 'Без рамок', layout: 'plain' },
  { id: 'numbered', label: 'Нумерованные', layout: 'numbered' },
  { id: 'rows', label: 'Строки', layout: 'rows' },
];

const LAYOUT_FALLBACK_LABELS: Record<FeaturesLayout, string> = {
  cards4: 'Карточки · 4',
  cards3: 'Карточки · 3',
  plain: 'Без рамок',
  numbered: 'Нумерованные',
  rows: 'Строки',
  dark: 'Карточки · 4',
};

export function findFeaturesPreset(
  block: Pick<FeaturesBlock, 'layout'>,
): FeaturesPreset | undefined {
  const layout = block.layout === 'dark' ? 'cards4' : block.layout;
  return FEATURES_PRESETS.find((p) => p.layout === layout);
}

export function getFeaturesPresetLabel(
  block: Pick<FeaturesBlock, 'layout'>,
): string {
  const preset = findFeaturesPreset(block);
  if (preset) return preset.label;
  return LAYOUT_FALLBACK_LABELS[block.layout];
}

export function buildFeaturesPresetPatch(
  preset: FeaturesPreset,
): Partial<Omit<FeaturesBlock, 'id' | 'type'>> {
  return {
    layout: preset.layout,
  };
}
