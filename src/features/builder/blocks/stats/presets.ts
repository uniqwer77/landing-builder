import type { StatsBlock, StatsTheme } from '../../../../../core/types';

export interface StatsPreset {
  id: string;
  label: string;
  theme: StatsTheme;
}

export const STATS_PRESETS: StatsPreset[] = [
  { id: 'accent', label: 'Акцент', theme: 'accent' },
  { id: 'dark', label: 'Тёмный', theme: 'dark' },
  { id: 'light', label: 'Светлый', theme: 'light' },
];

export const findStatsPreset = (
  block: Pick<StatsBlock, 'theme'>,
): StatsPreset | undefined =>
  STATS_PRESETS.find((p) => p.theme === block.theme);

export const getStatsPresetLabel = (block: Pick<StatsBlock, 'theme'>): string =>
  findStatsPreset(block)?.label ?? 'Стиль сайта';

export const buildStatsPresetPatch = (preset: StatsPreset): Partial<StatsBlock> => ({
  theme: preset.theme,
});
