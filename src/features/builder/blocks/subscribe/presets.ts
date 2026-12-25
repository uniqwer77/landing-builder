import type { SubscribeBlock, SubscribeLayout } from '../../../../../core/types';

export type SubscribePresetId = 'band' | 'card';

export interface SubscribePreset {
  id: SubscribePresetId;
  label: string;
  layout: SubscribeLayout;
}

export const SUBSCRIBE_PRESETS: SubscribePreset[] = [
  { id: 'band', label: 'Полоса', layout: 'band' },
  { id: 'card', label: 'Карточка', layout: 'card' },
];

const LAYOUT_FALLBACK_LABELS: Record<SubscribeLayout, string> = {
  band: 'Полоса',
  card: 'Карточка',
};

export function findSubscribePreset(
  block: Pick<SubscribeBlock, 'layout'>,
): SubscribePreset | undefined {
  return SUBSCRIBE_PRESETS.find((p) => p.layout === block.layout);
}

export function getSubscribePresetLabel(
  block: Pick<SubscribeBlock, 'layout'>,
): string {
  return findSubscribePreset(block)?.label ?? LAYOUT_FALLBACK_LABELS[block.layout];
}

export function buildSubscribePresetPatch(
  preset: SubscribePreset,
): Partial<Omit<SubscribeBlock, 'id' | 'type'>> {
  return { layout: preset.layout };
}
