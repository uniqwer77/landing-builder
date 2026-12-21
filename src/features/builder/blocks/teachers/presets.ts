import type { TeachersBlock, TeachersLayout } from '../../../../../core/types';

export interface TeachersPreset {
  id: string;
  label: string;
  layout: TeachersLayout;
}

export const TEACHERS_PRESETS: TeachersPreset[] = [
  { id: 'cards', label: 'Карточки', layout: 'cards' },
  { id: 'round', label: 'Круглые фото', layout: 'round' },
  { id: 'list', label: 'Список', layout: 'list' },
];

export const findTeachersPreset = (
  block: Pick<TeachersBlock, 'layout'>,
): TeachersPreset =>
  TEACHERS_PRESETS.find((p) => p.layout === block.layout) ?? TEACHERS_PRESETS[0];

export const buildTeachersPresetPatch = (preset: TeachersPreset): Partial<TeachersBlock> => ({
  layout: preset.layout,
});
