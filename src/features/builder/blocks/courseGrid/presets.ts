import type { CourseGridBlock, CourseGridColumns } from '../../../../../core/types';

export type CourseGridPresetId = 'cols-4' | 'cols-3' | 'cols-2';

export interface CourseGridPreset {
  id: CourseGridPresetId;
  label: string;
  columns: CourseGridColumns;
}

export const COURSE_GRID_PRESETS: CourseGridPreset[] = [
  {
    id: 'cols-4',
    label: '4 в ряд',
    columns: 4,
  },
  {
    id: 'cols-3',
    label: '3 в ряд',
    columns: 3,
  },
  {
    id: 'cols-2',
    label: '2 в ряд',
    columns: 2,
  },
];

export function findCourseGridPreset(
  b: Pick<CourseGridBlock, 'columns'>,
): CourseGridPreset {
  return (
    COURSE_GRID_PRESETS.find((p) => p.columns === b.columns) ?? COURSE_GRID_PRESETS[0]
  );
}

export function buildCourseGridPresetPatch(
  preset: CourseGridPreset,
): Partial<Omit<CourseGridBlock, 'id' | 'type'>> {
  return {
    columns: preset.columns,
  };
}
