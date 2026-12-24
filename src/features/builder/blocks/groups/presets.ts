import type { GroupsBlock, GroupsLayout } from '../../../../../core/types';

export type GroupsPresetId = 'table' | 'cards';

export interface GroupsPreset {
  id: GroupsPresetId;
  label: string;
  layout: GroupsLayout;
}

export const GROUPS_PRESETS: GroupsPreset[] = [
  { id: 'table', label: 'Таблица', layout: 'table' },
  { id: 'cards', label: 'Карточки', layout: 'cards' },
];

export function findGroupsPreset(
  block: Pick<GroupsBlock, 'layout'>,
): GroupsPreset | undefined {
  return GROUPS_PRESETS.find((p) => p.layout === block.layout);
}

export function getGroupsPresetLabel(
  block: Pick<GroupsBlock, 'layout'>,
): string {
  const preset = findGroupsPreset(block);
  if (preset) return preset.label;
  return block.layout === 'cards' ? 'Карточки' : 'Таблица';
}

export function buildGroupsPresetPatch(
  preset: GroupsPreset,
): Partial<Omit<GroupsBlock, 'id' | 'type'>> {
  return {
    layout: preset.layout,
  };
}
