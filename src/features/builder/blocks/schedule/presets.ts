import type { ScheduleBlock, ScheduleLayout } from '../../../../../core/types';

export type SchedulePresetId = ScheduleLayout;

export interface SchedulePreset {
  id: SchedulePresetId;
  label: string;
  layout: ScheduleLayout;
}

export const SCHEDULE_PRESETS: SchedulePreset[] = [
  { id: 'timeline', label: 'Таймлайн', layout: 'timeline' },
  { id: 'table', label: 'Таблица', layout: 'table' },
  { id: 'cards', label: 'Карточки', layout: 'cards' },
];

export function findSchedulePreset(
  block: Pick<ScheduleBlock, 'layout'>,
): SchedulePreset | undefined {
  return SCHEDULE_PRESETS.find((p) => p.layout === block.layout);
}

export function getSchedulePresetLabel(
  block: Pick<ScheduleBlock, 'layout'>,
): string {
  return findSchedulePreset(block)?.label ?? 'Таймлайн';
}

export function buildSchedulePresetPatch(
  preset: SchedulePreset,
): Partial<Omit<ScheduleBlock, 'id' | 'type'>> {
  return {
    layout: preset.layout,
  };
}
