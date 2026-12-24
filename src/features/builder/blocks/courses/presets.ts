import type { CoursesBlock, CoursesLayout } from '../../../../../core/types';

export type CoursesPresetId = 'list' | 'cards';

export interface CoursesPreset {
  id: CoursesPresetId;
  label: string;
  layout: Exclude<CoursesLayout, 'dark'>;
}

export const COURSES_PRESETS: CoursesPreset[] = [
  { id: 'list', label: 'Список', layout: 'list' },
  { id: 'cards', label: 'Карточки', layout: 'cards' },
];

const LAYOUT_FALLBACK_LABELS: Record<CoursesLayout, string> = {
  list: 'Список',
  cards: 'Карточки',
  dark: 'Список',
};

export function findCoursesPreset(
  block: Pick<CoursesBlock, 'layout'>,
): CoursesPreset | undefined {
  const layout = block.layout === 'dark' ? 'list' : block.layout;
  return COURSES_PRESETS.find((p) => p.layout === layout);
}

export function getCoursesPresetLabel(
  block: Pick<CoursesBlock, 'layout'>,
): string {
  const preset = findCoursesPreset(block);
  if (preset) return preset.label;
  return LAYOUT_FALLBACK_LABELS[block.layout];
}

export function buildCoursesPresetPatch(
  preset: CoursesPreset,
): Partial<Omit<CoursesBlock, 'id' | 'type'>> {
  return {
    layout: preset.layout,
  };
}
