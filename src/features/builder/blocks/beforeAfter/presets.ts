import type { BeforeAfterBlock, BeforeAfterLayout } from '../../../../../core/types';

export type BeforeAfterPresetId = 'columns' | 'rows';

export interface BeforeAfterPreset {
  id: BeforeAfterPresetId;
  label: string;
  layout: BeforeAfterLayout;
}

export const BEFORE_AFTER_PRESETS: BeforeAfterPreset[] = [
  { id: 'columns', label: 'Две колонки', layout: 'columns' },
  { id: 'rows', label: 'Строки', layout: 'rows' },
];

const LAYOUT_FALLBACK_LABELS: Record<BeforeAfterLayout, string> = {
  columns: 'Две колонки',
  rows: 'Строки',
};

export function findBeforeAfterPreset(
  block: Pick<BeforeAfterBlock, 'layout'>,
): BeforeAfterPreset | undefined {
  return BEFORE_AFTER_PRESETS.find((p) => p.layout === block.layout);
}

export function getBeforeAfterPresetLabel(
  block: Pick<BeforeAfterBlock, 'layout'>,
): string {
  return findBeforeAfterPreset(block)?.label ?? LAYOUT_FALLBACK_LABELS[block.layout];
}

export function buildBeforeAfterPresetPatch(
  preset: BeforeAfterPreset,
): Partial<Omit<BeforeAfterBlock, 'id' | 'type'>> {
  return {
    layout: preset.layout,
  };
}
