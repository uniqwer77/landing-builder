import type { PricingBlock, PricingTheme } from '../../../../../core/types';

export type PricingPresetId = 'light-stats' | 'light' | 'dark-stats' | 'dark';

export interface PricingPreset {
  id: PricingPresetId;
  label: string;
  theme: PricingTheme;
  showStats: boolean;
}

export const PRICING_PRESETS: PricingPreset[] = [
  {
    id: 'light-stats',
    label: 'Светлый с метриками',
    theme: 'light',
    showStats: true,
  },
  {
    id: 'light',
    label: 'Светлый без метрик',
    theme: 'light',
    showStats: false,
  },
  {
    id: 'dark-stats',
    label: 'Тёмный с метриками',
    theme: 'dark',
    showStats: true,
  },
  {
    id: 'dark',
    label: 'Тёмный без метрик',
    theme: 'dark',
    showStats: false,
  },
];

export function findPricingPreset(
  b: Pick<PricingBlock, 'theme' | 'showStats'>,
): PricingPreset | undefined {
  return PRICING_PRESETS.find((p) => p.theme === b.theme && p.showStats === b.showStats);
}

export function getPricingPresetLabel(
  b: Pick<PricingBlock, 'theme' | 'showStats'>,
): string {
  const preset = findPricingPreset(b);
  if (preset) return preset.label;
  return b.showStats ? 'С метриками' : 'Без метрик';
}

export function buildPricingPresetPatch(
  preset: PricingPreset,
): Partial<Omit<PricingBlock, 'id' | 'type'>> {
  return {
    theme: preset.theme,
    showStats: preset.showStats,
  };
}
