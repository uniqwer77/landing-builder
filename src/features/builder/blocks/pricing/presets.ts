import type { PricingBlock } from '../../../../../core/types';

export type PricingPresetId = 'stats' | 'no-stats';

export interface PricingPreset {
  id: PricingPresetId;
  label: string;
  showStats: boolean;
}

export const PRICING_PRESETS: PricingPreset[] = [
  {
    id: 'stats',
    label: 'С метриками',
    showStats: true,
  },
  {
    id: 'no-stats',
    label: 'Без метрик',
    showStats: false,
  },
];

export function findPricingPreset(
  b: Pick<PricingBlock, 'showStats'>,
): PricingPreset | undefined {
  return PRICING_PRESETS.find((p) => p.showStats === b.showStats);
}

export function getPricingPresetLabel(
  b: Pick<PricingBlock, 'showStats'>,
): string {
  const preset = findPricingPreset(b);
  return preset ? preset.label : b.showStats ? 'С метриками' : 'Без метрик';
}

export function buildPricingPresetPatch(
  preset: PricingPreset,
): Partial<Omit<PricingBlock, 'id' | 'type'>> {
  return {
    showStats: preset.showStats,
  };
}
