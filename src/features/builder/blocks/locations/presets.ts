import type { LocationsBlock, LocationsLayout } from '../../../../../core/types';

export interface LocationsPreset {
  id: string;
  label: string;
  layout: LocationsLayout;
}

export const LOCATIONS_PRESETS: LocationsPreset[] = [
  { id: 'right', label: 'Список + карта', layout: 'right' },
  { id: 'left', label: 'Карта + список', layout: 'left' },
  { id: 'top', label: 'Карта сверху', layout: 'top' },
  { id: 'cards', label: 'Только карточки', layout: 'cards' },
];

export const findLocationsPreset = (block: LocationsBlock): LocationsPreset | undefined =>
  LOCATIONS_PRESETS.find((p) => p.layout === block.layout);

export const getLocationsPresetLabel = (block: LocationsBlock): string => {
  if (block.layout === 'overlay') return 'Карта с панелью';
  return findLocationsPreset(block)?.label ?? LOCATIONS_PRESETS[0].label;
};

export function buildLocationsPresetPatch(
  preset: LocationsPreset,
): Partial<Omit<LocationsBlock, 'id' | 'type'>> {
  return {
    layout: preset.layout,
  };
}
