import type { FaqBlock, FaqLayout } from '../../../../../core/types';

export type FaqPresetId = FaqLayout;

export interface FaqPreset {
  id: FaqPresetId;
  label: string;
  layout: FaqLayout;
}

export const FAQ_PRESETS: FaqPreset[] = [
  { id: 'list', label: 'Список', layout: 'list' },
  { id: 'cols', label: '2 колонки', layout: 'cols' },
  { id: 'split', label: 'Заголовок сбоку', layout: 'split' },
];

export function findFaqPreset(block: Pick<FaqBlock, 'layout'>): FaqPreset {
  return FAQ_PRESETS.find((p) => p.layout === block.layout) ?? FAQ_PRESETS[0];
}

export function getFaqPresetLabel(block: Pick<FaqBlock, 'layout'>): string {
  return findFaqPreset(block).label;
}

export function buildFaqPresetPatch(
  preset: FaqPreset,
): Partial<Omit<FaqBlock, 'id' | 'type'>> {
  return {
    layout: preset.layout,
  };
}
