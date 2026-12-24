import type {
  ChecklistBlock,
  ChecklistColumns,
  ChecklistLayout,
} from '../../../../../core/types';

export type ChecklistPresetId = 'cols2' | 'cols3' | 'card';

export interface ChecklistPreset {
  id: ChecklistPresetId;
  label: string;
  layout: ChecklistLayout;
  columns: ChecklistColumns;
}

export const CHECKLIST_PRESETS: ChecklistPreset[] = [
  { id: 'cols2', label: '2 колонки', layout: 'plain', columns: 2 },
  { id: 'cols3', label: '3 колонки', layout: 'plain', columns: 3 },
  { id: 'card', label: 'Карточка', layout: 'card', columns: 2 },
];

export function findChecklistPreset(
  block: Pick<ChecklistBlock, 'layout' | 'columns'>,
): ChecklistPreset | undefined {
  return CHECKLIST_PRESETS.find(
    (p) => p.layout === block.layout && p.columns === block.columns,
  );
}

export function getChecklistPresetLabel(
  block: Pick<ChecklistBlock, 'layout' | 'columns'>,
): string {
  const preset = findChecklistPreset(block);
  if (preset) return preset.label;
  return block.layout === 'card'
    ? `Карточка · ${block.columns}`
    : block.columns === 1
      ? '1 колонка'
      : `${block.columns} колонки`;
}

export function buildChecklistPresetPatch(
  preset: ChecklistPreset,
): Partial<Omit<ChecklistBlock, 'id' | 'type'>> {
  return {
    layout: preset.layout,
    columns: preset.columns,
  };
}
