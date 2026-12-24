import type {
  ChecklistBlock,
  ChecklistColumns,
  ChecklistLayout,
  Theme,
} from '../../../../../core/types';

export type ChecklistPresetId = 'cols2' | 'cols3' | 'card' | 'dark';

export interface ChecklistPreset {
  id: ChecklistPresetId;
  label: string;
  layout: ChecklistLayout;
  columns: ChecklistColumns;
  theme: Theme;
}

export const CHECKLIST_PRESETS: ChecklistPreset[] = [
  { id: 'cols2', label: '2 колонки', layout: 'plain', columns: 2, theme: 'auto' },
  { id: 'cols3', label: '3 колонки', layout: 'plain', columns: 3, theme: 'auto' },
  { id: 'card', label: 'Карточка', layout: 'card', columns: 2, theme: 'auto' },
  { id: 'dark', label: 'Тёмный', layout: 'plain', columns: 2, theme: 'dark' },
];

export function findChecklistPreset(
  block: Pick<ChecklistBlock, 'layout' | 'columns' | 'theme'>,
): ChecklistPreset | undefined {
  const theme = block.theme ?? 'auto';
  return CHECKLIST_PRESETS.find(
    (p) => p.layout === block.layout && p.columns === block.columns && p.theme === theme,
  );
}

export function getChecklistPresetLabel(
  block: Pick<ChecklistBlock, 'layout' | 'columns' | 'theme'>,
): string {
  const preset = findChecklistPreset(block);
  if (preset) return preset.label;
  const theme = block.theme ?? 'auto';
  const base =
    block.layout === 'card'
      ? `Карточка · ${block.columns}`
      : block.columns === 1
        ? '1 колонка'
        : `${block.columns} колонки`;
  if (theme === 'dark') return `${base} · тёмный`;
  if (theme === 'light') return `${base} · светлый`;
  return base;
}

export function buildChecklistPresetPatch(
  preset: ChecklistPreset,
): Partial<Omit<ChecklistBlock, 'id' | 'type'>> {
  return {
    layout: preset.layout,
    columns: preset.columns,
    theme: preset.theme,
  };
}
