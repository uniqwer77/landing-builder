import type { HeadingAlign, HeadingBlock, HeadingLayout } from '../../../../../core/types';

export interface HeadingPreset {
  id: string;
  label: string;
  layout: HeadingLayout;
  align: HeadingAlign;
}

export const HEADING_PRESETS: HeadingPreset[] = [
  { id: 'center', label: 'По центру', layout: 'center', align: 'center' },
  { id: 'left', label: 'Слева', layout: 'left', align: 'left' },
  { id: 'split', label: 'Заголовок сбоку', layout: 'split', align: 'left' },
  { id: 'big', label: 'Крупный', layout: 'big', align: 'left' },
];

export const findHeadingPreset = (
  block: Pick<HeadingBlock, 'layout'>,
): HeadingPreset =>
  HEADING_PRESETS.find((p) => p.layout === block.layout) ?? HEADING_PRESETS[0];

export const buildHeadingPresetPatch = (preset: HeadingPreset): Partial<HeadingBlock> => ({
  layout: preset.layout,
  align: preset.align,
});
