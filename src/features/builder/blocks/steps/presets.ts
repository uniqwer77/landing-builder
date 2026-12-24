import type { StepsBlock, StepsLayout } from '../../../../../core/types';

export interface StepsPreset {
  id: string;
  label: string;
  layout: StepsLayout;
}

export const STEPS_PRESETS: StepsPreset[] = [
  { id: 'timeline', label: 'Таймлайн', layout: 'timeline' },
  { id: 'cards', label: 'Карточки', layout: 'cards' },
  { id: 'carousel', label: 'Карусель', layout: 'carousel' },
  { id: 'auto', label: 'Авто по кругу', layout: 'auto' },
];

export const findStepsPreset = (
  block: Pick<StepsBlock, 'layout'>,
): StepsPreset =>
  STEPS_PRESETS.find((p) => p.layout === block.layout) ?? STEPS_PRESETS[0];

export const buildStepsPresetPatch = (preset: StepsPreset): Partial<StepsBlock> => ({
  layout: preset.layout,
});
