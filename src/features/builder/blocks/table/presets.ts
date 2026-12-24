import type { TableBlock, TableLayout } from '../../../../../core/types';

export interface TablePreset {
  id: string;
  label: string;
  layout: TableLayout;
}

export const TABLE_PRESETS: TablePreset[] = [
  { id: 'striped', label: 'Полосатая', layout: 'striped' },
  { id: 'lines', label: 'С линиями', layout: 'lines' },
  { id: 'card', label: 'Карточка', layout: 'card' },
];

export function findTablePreset(block: TableBlock): TablePreset | undefined {
  return TABLE_PRESETS.find((p) => p.layout === block.layout);
}

export function getTablePresetLabel(block: TableBlock): string {
  return findTablePreset(block)?.label ?? 'Полосатая';
}

export function buildTablePresetPatch(preset: TablePreset): Partial<TableBlock> {
  return {
    layout: preset.layout,
  };
}
