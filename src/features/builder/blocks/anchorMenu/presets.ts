import type { AnchorMenuBlock, AnchorMenuVariant } from '../../../../../core/types';

export type AnchorMenuPresetId = 'text' | 'pills';

export interface AnchorMenuPreset {
  id: AnchorMenuPresetId;
  label: string;
  variant: AnchorMenuVariant;
}

export const ANCHOR_MENU_PRESETS: AnchorMenuPreset[] = [
  { id: 'text', label: 'Текст', variant: 'text' },
  { id: 'pills', label: 'Пилюли', variant: 'pills' },
];

export function findAnchorMenuPreset(
  block: Pick<AnchorMenuBlock, 'variant'>,
): AnchorMenuPreset | undefined {
  return ANCHOR_MENU_PRESETS.find((p) => p.variant === block.variant);
}

export function getAnchorMenuPresetLabel(
  block: Pick<AnchorMenuBlock, 'variant'>,
): string {
  const preset = findAnchorMenuPreset(block);
  if (preset) return preset.label;
  if (block.variant === 'pills') return 'Пилюли';
  return 'Текст';
}

export function buildAnchorMenuPresetPatch(
  preset: AnchorMenuPreset,
): Partial<Omit<AnchorMenuBlock, 'id' | 'type'>> {
  return {
    variant: preset.variant,
  };
}
