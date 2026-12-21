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

export const findStatsPreset = (block: Pick<StatsBlock, 'theme'>): StatsPreset =>
  STATS_PRESETS.find((p) => p.theme === block.theme) ?? STATS_PRESETS[0];

export const buildStatsPresetPatch = (preset: StatsPreset): Partial<StatsBlock> => ({
  theme: preset.theme,
});
