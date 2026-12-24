import type { PricingTableBlock, PricingTableVariant } from '../../../../../core/types';

export interface PricingTablePreset {
  id: PricingTableVariant;
  label: string;
  variant: PricingTableVariant;
}

export const PRICING_TABLE_PRESETS: PricingTablePreset[] = [
  { id: 'classic', label: 'Классическая', variant: 'classic' },
  { id: 'striped', label: 'Полосатая', variant: 'striped' },
  { id: 'cards', label: 'Карточки', variant: 'cards' },
];

export function findPricingTablePreset(
  block: Pick<PricingTableBlock, 'variant'>,
): PricingTablePreset {
  return (
    PRICING_TABLE_PRESETS.find((p) => p.variant === block.variant) ?? PRICING_TABLE_PRESETS[0]
  );
}

export function getPricingTablePresetLabel(
  block: Pick<PricingTableBlock, 'variant'>,
): string {
  return findPricingTablePreset(block).label;
}

export function buildPricingTablePresetPatch(
  preset: PricingTablePreset,
): Partial<Omit<PricingTableBlock, 'id' | 'type'>> {
  return {
    variant: preset.variant,
  };
}
