import type { PromoBlock, PromoLayout } from '../../../../../core/types';

export type PromoPresetId = 'strip' | 'card';

export interface PromoPreset {
  id: PromoPresetId;
  label: string;
  layout: PromoLayout;
}

export const PROMO_PRESETS: PromoPreset[] = [
  { id: 'strip', label: 'Полоса', layout: 'strip' },
  { id: 'card', label: 'Карточка', layout: 'card' },
];

export function findPromoPreset(
  block: Pick<PromoBlock, 'layout'>,
): PromoPreset | undefined {
  return PROMO_PRESETS.find((p) => p.layout === block.layout);
}

export function getPromoPresetLabel(
  block: Pick<PromoBlock, 'layout'>,
): string {
  const preset = findPromoPreset(block);
  if (preset) return preset.label;
  if (block.layout === 'card') return 'Карточка';
  return 'Полоса';
}

export function buildPromoPresetPatch(
  preset: PromoPreset,
): Partial<Omit<PromoBlock, 'id' | 'type'>> {
  return {
    layout: preset.layout,
  };
}
