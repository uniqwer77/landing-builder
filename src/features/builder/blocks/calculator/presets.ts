import type { CalculatorBlock, CalculatorLayout } from '../../../../../core/types';

export type CalculatorPresetId = 'card' | 'band';

export interface CalculatorPreset {
  id: CalculatorPresetId;
  label: string;
  layout: CalculatorLayout;
}

export const CALCULATOR_PRESETS: CalculatorPreset[] = [
  { id: 'card', label: 'Карточка', layout: 'card' },
  { id: 'band', label: 'Без рамки', layout: 'band' },
];

export function findCalculatorPreset(
  block: Pick<CalculatorBlock, 'layout'>,
): CalculatorPreset | undefined {
  return CALCULATOR_PRESETS.find((p) => p.layout === block.layout);
}

export function getCalculatorPresetLabel(
  block: Pick<CalculatorBlock, 'layout'>,
): string {
  const preset = findCalculatorPreset(block);
  if (preset) return preset.label;
  return block.layout === 'band' ? 'Без рамки' : 'Карточка';
}

export function buildCalculatorPresetPatch(
  preset: CalculatorPreset,
): Partial<Omit<CalculatorBlock, 'id' | 'type'>> {
  return {
    layout: preset.layout,
  };
}
