import type { SalariesBlock, SalariesLayout } from '../../../../../core/types';

export type SalariesPresetId = 'bars' | 'cards';

export interface SalariesPreset {
  id: SalariesPresetId;
  label: string;
  layout: SalariesLayout;
}

export const SALARIES_PRESETS: SalariesPreset[] = [
  { id: 'bars', label: 'Полосы', layout: 'bars' },
  { id: 'cards', label: 'Карточки', layout: 'cards' },
];

export function findSalariesPreset(
  block: Pick<SalariesBlock, 'layout'>,
): SalariesPreset | undefined {
  return SALARIES_PRESETS.find((p) => p.layout === block.layout);
}

export function getSalariesPresetLabel(
  block: Pick<SalariesBlock, 'layout'>,
): string {
  const preset = findSalariesPreset(block);
  if (preset) return preset.label;
  if (block.layout === 'cards') return 'Карточки';
  return 'Полосы';
}

export function buildSalariesPresetPatch(
  preset: SalariesPreset,
): Partial<Omit<SalariesBlock, 'id' | 'type'>> {
  return {
    layout: preset.layout,
  };
}
