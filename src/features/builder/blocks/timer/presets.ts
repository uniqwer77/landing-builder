import type { TimerBlock, TimerTheme } from '../../../../../core/types';

export interface TimerPreset {
  id: 'dark' | 'accent' | 'light';
  label: string;
  theme: TimerTheme;
}

export const TIMER_PRESETS: TimerPreset[] = [
  { id: 'dark', label: 'Тёмный', theme: 'dark' },
  { id: 'accent', label: 'Акцент', theme: 'accent' },
  { id: 'light', label: 'Светлый', theme: 'light' },
];

export const findTimerPreset = (
  block: Pick<TimerBlock, 'theme'>,
): TimerPreset | undefined => TIMER_PRESETS.find((p) => p.theme === block.theme);

export const getTimerPresetLabel = (block: Pick<TimerBlock, 'theme'>): string =>
  findTimerPreset(block)?.label ?? 'Стиль сайта';

export const buildTimerPresetPatch = (
  preset: TimerPreset,
): Partial<Omit<TimerBlock, 'id' | 'type'>> => ({
  theme: preset.theme,
});
