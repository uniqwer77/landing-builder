import type { CtaBlock, CtaLayout } from '../../../../../core/types';

export type CtaPresetId = 'band' | 'row' | 'card';

export interface CtaPreset {
  id: CtaPresetId;
  label: string;
  layout: CtaLayout;
}

export const CTA_PRESETS: CtaPreset[] = [
  {
    id: 'band',
    label: 'Полоса',
    layout: 'band',
  },
  {
    id: 'row',
    label: 'В строку',
    layout: 'row',
  },
  {
    id: 'card',
    label: 'Карточка',
    layout: 'card',
  },
];

export function findCtaPreset(b: Pick<CtaBlock, 'layout'>): CtaPreset | undefined {
  return CTA_PRESETS.find((p) => p.layout === b.layout);
}

export function getCtaPresetLabel(b: Pick<CtaBlock, 'layout'>): string {
  const preset = findCtaPreset(b);
  return preset ? preset.label : 'Полоса';
}

export function buildCtaPresetPatch(
  preset: CtaPreset,
): Partial<Omit<CtaBlock, 'id' | 'type'>> {
  return {
    layout: preset.layout,
  };
}
