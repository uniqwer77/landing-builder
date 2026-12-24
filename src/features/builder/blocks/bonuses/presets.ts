import type { BonusesBlock, BonusesLayout } from '../../../../../core/types';

export type BonusesPresetId = 'cards' | 'total';

export interface BonusesPreset {
  id: BonusesPresetId;
  label: string;
  layout: BonusesLayout;
}

export const BONUSES_PRESETS: BonusesPreset[] = [
  { id: 'cards', label: 'Карточки', layout: 'cards' },
  { id: 'total', label: 'Чек-лист с итогом', layout: 'total' },
];

const LAYOUT_FALLBACK_LABELS: Record<BonusesLayout, string> = {
  cards: 'Карточки',
  total: 'Чек-лист с итогом',
};

export function findBonusesPreset(
  block: Pick<BonusesBlock, 'layout'>,
): BonusesPreset | undefined {
  return BONUSES_PRESETS.find((p) => p.layout === block.layout);
}

export function getBonusesPresetLabel(
  block: Pick<BonusesBlock, 'layout'>,
): string {
  return findBonusesPreset(block)?.label ?? LAYOUT_FALLBACK_LABELS[block.layout];
}

export function buildBonusesPresetPatch(
  preset: BonusesPreset,
): Partial<Omit<BonusesBlock, 'id' | 'type'>> {
  return {
    layout: preset.layout,
  };
}
