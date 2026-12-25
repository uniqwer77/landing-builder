import type {
  CardsGridBlock,
  CardsGridColumns,
  CardsGridLayout,
} from '../../../../../core/types';

export type CardsGridPresetId = 'icon3' | 'image3' | 'image2' | 'tint';

export interface CardsGridPreset {
  id: CardsGridPresetId;
  label: string;
  layout: CardsGridLayout;
  columns: CardsGridColumns;
}

export const CARDS_GRID_PRESETS: CardsGridPreset[] = [
  { id: 'icon3', label: 'Иконки · 3', layout: 'icon', columns: 3 },
  { id: 'image3', label: 'Картинки · 3', layout: 'image', columns: 3 },
  { id: 'image2', label: 'Картинки · 2', layout: 'image', columns: 2 },
  { id: 'tint', label: 'Цветные плитки', layout: 'tint', columns: 3 },
];

const LAYOUT_FALLBACK_LABELS: Record<CardsGridLayout, string> = {
  icon: 'Иконки',
  image: 'Картинки',
  tint: 'Цветные плитки',
};

export function findCardsGridPreset(
  block: Pick<CardsGridBlock, 'layout' | 'columns'>,
): CardsGridPreset | undefined {
  return CARDS_GRID_PRESETS.find(
    (p) => p.layout === block.layout && p.columns === block.columns,
  );
}

export function getCardsGridPresetLabel(
  block: Pick<CardsGridBlock, 'layout' | 'columns'>,
): string {
  const preset = findCardsGridPreset(block);
  if (preset) return preset.label;
  return `${LAYOUT_FALLBACK_LABELS[block.layout]} · ${block.columns}`;
}

export function buildCardsGridPresetPatch(
  preset: CardsGridPreset,
): Partial<Omit<CardsGridBlock, 'id' | 'type'>> {
  return {
    layout: preset.layout,
    columns: preset.columns,
  };
}
