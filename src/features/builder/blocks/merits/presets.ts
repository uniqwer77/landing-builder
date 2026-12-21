import type {
  MeritsBlock,
  MeritsCardStyle,
  MeritsTitlePosition,
} from '../../../../../core/types';

export interface MeritsPreset {
  id: string;
  label: string;
  cardStyle: MeritsCardStyle;
  titlePosition: MeritsTitlePosition;
}

export const MERITS_PRESETS: MeritsPreset[] = [
  { id: 'cards', label: 'Плашки', cardStyle: 'cards', titlePosition: 'left' },
  { id: 'list', label: 'Список', cardStyle: 'list', titlePosition: 'left' },
  { id: 'tiles', label: 'Плитки', cardStyle: 'tiles', titlePosition: 'top' },
];

export const findMeritsPreset = (
  block: Pick<MeritsBlock, 'cardStyle'>,
): MeritsPreset =>
  MERITS_PRESETS.find((p) => p.cardStyle === block.cardStyle) ?? MERITS_PRESETS[0];

export const buildMeritsPresetPatch = (preset: MeritsPreset): Partial<MeritsBlock> => ({
  cardStyle: preset.cardStyle,
  titlePosition: preset.titlePosition,
});
