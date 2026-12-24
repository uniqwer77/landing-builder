import type { PromoBarBlock, PromoBarVariant } from '../../../../../core/types';

export type PromoBarPresetId = 'accent' | 'dark' | 'light';

export interface PromoBarPreset {
  id: PromoBarPresetId;
  label: string;
  variant: PromoBarVariant;
}

export const PROMO_BAR_PRESETS: PromoBarPreset[] = [
  { id: 'accent', label: 'Акцент', variant: 'accent' },
  { id: 'dark', label: 'Тёмная', variant: 'dark' },
  { id: 'light', label: 'Светлая', variant: 'light' },
];

export function findPromoBarPreset(
  block: Pick<PromoBarBlock, 'variant'>,
): PromoBarPreset | undefined {
  return PROMO_BAR_PRESETS.find((p) => p.variant === block.variant);
}

export function getPromoBarPresetLabel(
  block: Pick<PromoBarBlock, 'variant'>,
): string {
  const preset = findPromoBarPreset(block);
  if (preset) return preset.label;
  if (block.variant === 'dark') return 'Тёмная';
  if (block.variant === 'light') return 'Светлая';
  return 'Акцент';
}

export function buildPromoBarPresetPatch(
  preset: PromoBarPreset,
): Partial<Omit<PromoBarBlock, 'id' | 'type'>> {
  return {
    variant: preset.variant,
  };
}
