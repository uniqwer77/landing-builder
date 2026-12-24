import type { ArticlesBlock, ArticlesLayout } from '../../../../../core/types';

export type ArticlesPresetId = 'cards' | 'list' | 'featured';

export interface ArticlesPreset {
  id: ArticlesPresetId;
  label: string;
  layout: ArticlesLayout;
}

export const ARTICLES_PRESETS: ArticlesPreset[] = [
  { id: 'cards', label: 'Карточки · 3', layout: 'cards' },
  { id: 'list', label: 'Список', layout: 'list' },
  { id: 'featured', label: 'Главная + 2', layout: 'featured' },
];

export function findArticlesPreset(
  block: Pick<ArticlesBlock, 'layout'>,
): ArticlesPreset | undefined {
  return ARTICLES_PRESETS.find((p) => p.layout === block.layout);
}

export function getArticlesPresetLabel(
  block: Pick<ArticlesBlock, 'layout'>,
): string {
  const preset = findArticlesPreset(block);
  if (preset) return preset.label;
  if (block.layout === 'list') return 'Список';
  if (block.layout === 'featured') return 'Главная + 2';
  return 'Карточки · 3';
}

export function buildArticlesPresetPatch(
  preset: ArticlesPreset,
): Partial<Omit<ArticlesBlock, 'id' | 'type'>> {
  return {
    layout: preset.layout,
  };
}
