import type { ZigzagBlock, ZigzagLayout } from '../../../../../core/types';

export type ZigzagPresetId = ZigzagLayout;

export interface ZigzagPreset {
  id: ZigzagPresetId;
  label: string;
  layout: ZigzagLayout;
}

export const ZIGZAG_PRESETS: ZigzagPreset[] = [
  { id: 'zigzag', label: 'Чередование', layout: 'zigzag' },
  { id: 'left', label: 'Фото всегда слева', layout: 'left' },
  { id: 'right', label: 'Фото всегда справа', layout: 'right' },
  { id: 'compact', label: 'Компактный', layout: 'compact' },
];

export function findZigzagPreset(
  block: Pick<ZigzagBlock, 'layout'>,
): ZigzagPreset | undefined {
  return ZIGZAG_PRESETS.find((p) => p.layout === block.layout);
}

export function getZigzagPresetLabel(
  block: Pick<ZigzagBlock, 'layout'>,
): string {
  return findZigzagPreset(block)?.label ?? 'Чередование';
}

export function buildZigzagPresetPatch(
  preset: ZigzagPreset,
): Partial<Omit<ZigzagBlock, 'id' | 'type'>> {
  return {
    layout: preset.layout,
  };
}
