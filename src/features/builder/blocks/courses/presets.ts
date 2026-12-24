import type { CoursesBlock, CoursesLayout, CoursesTheme } from '../../../../../core/types';

export type CoursesPresetId = 'list' | 'cards' | 'dark';

export interface CoursesPreset {
  id: CoursesPresetId;
  label: string;
  layout: CoursesLayout;
  theme: CoursesTheme;
}

export const COURSES_PRESETS: CoursesPreset[] = [
  { id: 'list', label: 'Список', layout: 'list', theme: 'auto' },
  { id: 'cards', label: 'Карточки', layout: 'cards', theme: 'auto' },
  { id: 'dark', label: 'Тёмный', layout: 'list', theme: 'dark' },
];

const LAYOUT_FALLBACK_LABELS: Record<CoursesLayout, string> = {
  list: 'Список',
  cards: 'Карточки',
  dark: 'Тёмный',
};

export function findCoursesPreset(
  block: Pick<CoursesBlock, 'layout' | 'theme'>,
): CoursesPreset | undefined {
  const layout = block.layout === 'dark' ? 'list' : block.layout;
  const theme = block.theme ?? (block.layout === 'dark' ? 'dark' : 'auto');
  return COURSES_PRESETS.find((p) => p.layout === layout && p.theme === theme);
}

export function getCoursesPresetLabel(
  block: Pick<CoursesBlock, 'layout' | 'theme'>,
): string {
  const preset = findCoursesPreset(block);
  if (preset) return preset.label;
  const layout = block.layout === 'dark' ? 'list' : block.layout;
  const theme = block.theme ?? (block.layout === 'dark' ? 'dark' : 'auto');
  const base = LAYOUT_FALLBACK_LABELS[layout];
  if (theme === 'dark') return `${base} · тёмный`;
  if (theme === 'light') return `${base} · светлый`;
  return base;
}

export function buildCoursesPresetPatch(
  preset: CoursesPreset,
): Partial<Omit<CoursesBlock, 'id' | 'type'>> {
  return {
    layout: preset.layout,
    theme: preset.theme,
  };
}
