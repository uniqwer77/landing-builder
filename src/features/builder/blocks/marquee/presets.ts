import type { MarqueeBlock, MarqueeVariant } from '../../../../../core/types';

export type MarqueePresetId = 'accent' | 'dark' | 'outline';

export interface MarqueePreset {
  id: MarqueePresetId;
  label: string;
  variant: MarqueeVariant;
}

export const MARQUEE_PRESETS: MarqueePreset[] = [
  { id: 'accent', label: 'Акцент', variant: 'accent' },
  { id: 'dark', label: 'Тёмный', variant: 'dark' },
  { id: 'outline', label: 'Контур', variant: 'outline' },
];

export function findMarqueePreset(
  block: Pick<MarqueeBlock, 'variant'>,
): MarqueePreset | undefined {
  return MARQUEE_PRESETS.find((p) => p.variant === block.variant);
}

export function getMarqueePresetLabel(block: Pick<MarqueeBlock, 'variant'>): string {
  return findMarqueePreset(block)?.label ?? 'Акцент';
}

export function buildMarqueePresetPatch(
  preset: MarqueePreset,
): Partial<Omit<MarqueeBlock, 'id' | 'type'>> {
  return { variant: preset.variant };
}
