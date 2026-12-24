import type { CoverBlock, Layout } from '../../../../../core/types';

export interface CoverPreset { id: string; label: string; layout: Layout }

export const COVER_PRESETS: CoverPreset[] = [
  { id: 'split', label: 'Справа', layout: 'split' },
  { id: 'center', label: 'По центру', layout: 'center' },
];

export const findPreset = (
  b: Pick<CoverBlock, 'layout'>,
): CoverPreset =>
  COVER_PRESETS.find((p) => p.layout === b.layout) ?? COVER_PRESETS[0];

export function getCoverPresetLabel(b: Pick<CoverBlock, 'layout'>): string {
  return findPreset(b).label;
}
