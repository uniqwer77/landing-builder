import type { RoadmapBlock, RoadmapLayout } from '../../../../../core/types';

export type RoadmapPresetId = 'horizontal' | 'vertical' | 'cards';

export interface RoadmapPreset {
  id: RoadmapPresetId;
  label: string;
  layout: RoadmapLayout;
}

export const ROADMAP_PRESETS: RoadmapPreset[] = [
  { id: 'horizontal', label: 'Горизонтально', layout: 'horizontal' },
  { id: 'vertical', label: 'Вертикально', layout: 'vertical' },
  { id: 'cards', label: 'Карточки', layout: 'cards' },
];

export function findRoadmapPreset(
  block: Pick<RoadmapBlock, 'layout'>,
): RoadmapPreset | undefined {
  return ROADMAP_PRESETS.find((p) => p.layout === block.layout);
}

export function getRoadmapPresetLabel(
  block: Pick<RoadmapBlock, 'layout'>,
): string {
  const preset = findRoadmapPreset(block);
  if (preset) return preset.label;
  if (block.layout === 'vertical') return 'Вертикально';
  if (block.layout === 'cards') return 'Карточки';
  return 'Горизонтально';
}

export function buildRoadmapPresetPatch(
  preset: RoadmapPreset,
): Partial<Omit<RoadmapBlock, 'id' | 'type'>> {
  return {
    layout: preset.layout,
  };
}
