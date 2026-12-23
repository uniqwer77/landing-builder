import type { LogosBlock, LogosLayout } from '../../../../../core/types';

export interface LogosPreset {
  id: string;
  label: string;
  layout: LogosLayout;
}

export const LOGOS_PRESETS: LogosPreset[] = [
  { id: 'grid', label: 'Сетка', layout: 'grid' },
  { id: 'marquee', label: 'Бегущая строка', layout: 'marquee' },
];

export function findLogosPreset(block: LogosBlock): LogosPreset {
  return LOGOS_PRESETS.find((p) => p.layout === block.layout) ?? LOGOS_PRESETS[0];
}

export function getLogosPresetLabel(block: LogosBlock): string {
  return findLogosPreset(block).label;
}

export function buildLogosPresetPatch(preset: LogosPreset): Partial<LogosBlock> {
  return {
    layout: preset.layout,
  };
}
