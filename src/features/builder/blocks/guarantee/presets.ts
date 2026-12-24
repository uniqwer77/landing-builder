import type { GuaranteeBlock, GuaranteeLayout } from '../../../../../core/types';

export type GuaranteePresetId = 'card' | 'center' | 'band';

export interface GuaranteePreset {
  id: GuaranteePresetId;
  label: string;
  layout: GuaranteeLayout;
}

export const GUARANTEE_PRESETS: GuaranteePreset[] = [
  { id: 'card', label: 'Карточка', layout: 'card' },
  { id: 'center', label: 'По центру', layout: 'center' },
  { id: 'band', label: 'Без рамки', layout: 'band' },
];

export function findGuaranteePreset(
  block: Pick<GuaranteeBlock, 'layout'>,
): GuaranteePreset | undefined {
  return GUARANTEE_PRESETS.find((p) => p.layout === block.layout);
}

export function getGuaranteePresetLabel(
  block: Pick<GuaranteeBlock, 'layout'>,
): string {
  const preset = findGuaranteePreset(block);
  if (preset) return preset.label;
  if (block.layout === 'center') return 'По центру';
  if (block.layout === 'band') return 'Без рамки';
  return 'Карточка';
}

export function buildGuaranteePresetPatch(
  preset: GuaranteePreset,
): Partial<Omit<GuaranteeBlock, 'id' | 'type'>> {
  return {
    layout: preset.layout,
  };
}
