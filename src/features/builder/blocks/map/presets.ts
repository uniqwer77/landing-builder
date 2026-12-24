import type { MapBlock, MapView } from '../../../../../core/types';

export interface MapPreset {
  id: string;
  label: string;
  view: MapView;
}

export const MAP_PRESETS: MapPreset[] = [
  { id: 'card', label: 'С текстом', view: 'card' },
  { id: 'full', label: 'На всю ширину', view: 'full' },
];

export function findMapPreset(block: MapBlock): MapPreset | undefined {
  return MAP_PRESETS.find((p) => p.view === block.view);
}

export function getMapPresetLabel(block: MapBlock): string {
  const found = findMapPreset(block);
  if (found) return found.label;
  if (block.view === 'only') return 'Только карта';
  return MAP_PRESETS[0].label;
}

export function buildMapPresetPatch(preset: MapPreset): Partial<MapBlock> {
  return {
    view: preset.view,
  };
}
