import type { BonusesBlock, BonusesLayout, Theme } from '../../../../../core/types';

export type BonusesPresetId = 'cards' | 'total' | 'dark';

export interface BonusesPreset {
  id: BonusesPresetId;
  label: string;
  layout: BonusesLayout;
  theme: Theme;
}

export const BONUSES_PRESETS: BonusesPreset[] = [
  { id: 'cards', label: 'Карточки', layout: 'cards', theme: 'auto' },
  { id: 'total', label: 'Чек-лист с итогом', layout: 'total', theme: 'auto' },
  { id: 'dark', label: 'Тёмный', layout: 'cards', theme: 'dark' },
];

export function findBonusesPreset(
  block: Pick<BonusesBlock, 'layout' | 'theme'>,
): BonusesPreset | undefined {
  const theme = block.theme ?? 'auto';
  return BONUSES_PRESETS.find((p) => p.layout === block.layout && p.theme === theme);
}

export function getBonusesPresetLabel(
  block: Pick<BonusesBlock, 'layout' | 'theme'>,
): string {
  const preset = findBonusesPreset(block);
  if (preset) return preset.label;
  const theme = block.theme ?? 'auto';
  const base = block.layout === 'total' ? 'Чек-лист с итогом' : 'Карточки';
  if (theme === 'dark') return `${base} · тёмный`;
  if (theme === 'light') return `${base} · светлый`;
  return base;
}

export function buildBonusesPresetPatch(
  preset: BonusesPreset,
): Partial<Omit<BonusesBlock, 'id' | 'type'>> {
  return {
    layout: preset.layout,
    theme: preset.theme,
  };
}
