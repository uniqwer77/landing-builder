import type {
  CardsGridBlock,
  CardsGridColumns,
  CardsGridLayout,
  Theme,
} from '../../../../../core/types';

export type CardsGridPresetId = 'icon3' | 'image3' | 'image2' | 'tint' | 'dark';

export interface CardsGridPreset {
  id: CardsGridPresetId;
  label: string;
  layout: CardsGridLayout;
  columns: CardsGridColumns;
  theme: Theme;
}

export const CARDS_GRID_PRESETS: CardsGridPreset[] = [
  { id: 'icon3', label: 'Иконки · 3', layout: 'icon', columns: 3, theme: 'auto' },
  { id: 'image3', label: 'Картинки · 3', layout: 'image', columns: 3, theme: 'auto' },
  { id: 'image2', label: 'Картинки · 2', layout: 'image', columns: 2, theme: 'auto' },
  { id: 'tint', label: 'Цветные плитки', layout: 'tint', columns: 3, theme: 'auto' },
  { id: 'dark', label: 'Тёмный', layout: 'icon', columns: 3, theme: 'dark' },
];

const LAYOUT_FALLBACK_LABELS: Record<CardsGridLayout, string> = {
  icon: 'Иконки',
  image: 'Картинки',
  tint: 'Цветные плитки',
};

export function findCardsGridPreset(
  block: Pick<CardsGridBlock, 'layout' | 'columns' | 'theme'>,
): CardsGridPreset | undefined {
  const theme = block.theme ?? 'auto';
  return CARDS_GRID_PRESETS.find(
    (p) => p.layout === block.layout && p.columns === block.columns && p.theme === theme,
  );
}

export function getCardsGridPresetLabel(
  block: Pick<CardsGridBlock, 'layout' | 'columns' | 'theme'>,
): string {
  const preset = findCardsGridPreset(block);
  if (preset) return preset.label;
  const theme = block.theme ?? 'auto';
  const base =
    block.layout === 'tint'
      ? `${LAYOUT_FALLBACK_LABELS[block.layout]} · ${block.columns}`
      : `${LAYOUT_FALLBACK_LABELS[block.layout]} · ${block.columns}`;
  if (theme === 'dark') return `${base} · тёмный`;
  if (theme === 'light') return `${base} · светлый`;
  return base;
}

export function buildCardsGridPresetPatch(
  preset: CardsGridPreset,
): Partial<Omit<CardsGridBlock, 'id' | 'type'>> {
  return {
    layout: preset.layout,
    columns: preset.columns,
    theme: preset.theme,
  };
}
