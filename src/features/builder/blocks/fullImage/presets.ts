import type {
  FullImageAlign,
  FullImageBlock,
  FullImageHeight,
} from '../../../../../core/types';

export interface FullImagePreset {
  id: string;
  label: string;
  height: FullImageHeight;
  align: FullImageAlign;
  scrim: boolean;
}

export const FULL_IMAGE_PRESETS: FullImagePreset[] = [
  {
    id: 'medium-left',
    label: 'Средний · текст слева',
    height: 'medium',
    align: 'left',
    scrim: true,
  },
  {
    id: 'tall-center',
    label: 'Высокий · по центру',
    height: 'tall',
    align: 'center',
    scrim: true,
  },
  {
    id: 'short-noscrim',
    label: 'Низкий без затемнения',
    height: 'short',
    align: 'left',
    scrim: false,
  },
];

export const findFullImagePreset = (
  block: Pick<FullImageBlock, 'height' | 'align' | 'scrim'>,
): FullImagePreset | undefined =>
  FULL_IMAGE_PRESETS.find(
    (p) => p.height === block.height && p.align === block.align && p.scrim === block.scrim,
  );

export function buildFullImagePresetPatch(
  preset: FullImagePreset,
): Partial<Omit<FullImageBlock, 'id' | 'type'>> {
  return {
    height: preset.height,
    align: preset.align,
    scrim: preset.scrim,
  };
}

export function getFullImagePresetLabel(
  block: Pick<FullImageBlock, 'height' | 'align' | 'scrim'>,
): string {
  const match = findFullImagePreset(block);
  if (match) return match.label;
  const heightLabel =
    block.height === 'short' ? 'Низкий' : block.height === 'tall' ? 'Высокий' : 'Средний';
  const alignLabel = block.align === 'center' ? 'по центру' : 'текст слева';
  return `${heightLabel} · ${alignLabel}`;
}
