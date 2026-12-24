import type { FooterBlock, FooterVariant } from '../../../../../core/types';

export type FooterPresetId = 'standard' | 'compact';

export interface FooterPreset {
  id: FooterPresetId;
  label: string;
  variant: FooterVariant;
}

export const FOOTER_PRESETS: FooterPreset[] = [
  { id: 'standard', label: 'Стандартный', variant: 'standard' },
  { id: 'compact', label: 'Компактный', variant: 'compact' },
];

export function findFooterPreset(
  block: Pick<FooterBlock, 'variant'>,
): FooterPreset | undefined {
  return FOOTER_PRESETS.find((p) => p.variant === block.variant);
}

export function getFooterPresetLabel(
  block: Pick<FooterBlock, 'variant'>,
): string {
  const preset = findFooterPreset(block);
  if (preset) return preset.label;
  if (block.variant === 'compact') return 'Компактный';
  return 'Стандартный';
}

export function buildFooterPresetPatch(
  preset: FooterPreset,
): Partial<Omit<FooterBlock, 'id' | 'type'>> {
  return {
    variant: preset.variant,
  };
}
