import type { BeforeAfterBlock, BeforeAfterLayout, Theme } from '../../../../../core/types';

export type BeforeAfterPresetId = 'columns' | 'rows' | 'dark';

export interface BeforeAfterPreset {
  id: BeforeAfterPresetId;
  label: string;
  layout: BeforeAfterLayout;
  theme: Theme;
}

export const BEFORE_AFTER_PRESETS: BeforeAfterPreset[] = [
  { id: 'columns', label: 'Две колонки', layout: 'columns', theme: 'auto' },
  { id: 'rows', label: 'Строки', layout: 'rows', theme: 'auto' },
  { id: 'dark', label: 'Тёмный', layout: 'columns', theme: 'dark' },
];

export function findBeforeAfterPreset(
  block: Pick<BeforeAfterBlock, 'layout' | 'theme'>,
): BeforeAfterPreset | undefined {
  const theme = block.theme ?? 'auto';
  return BEFORE_AFTER_PRESETS.find((p) => p.layout === block.layout && p.theme === theme);
}

export function getBeforeAfterPresetLabel(
  block: Pick<BeforeAfterBlock, 'layout' | 'theme'>,
): string {
  const preset = findBeforeAfterPreset(block);
  if (preset) return preset.label;
  const theme = block.theme ?? 'auto';
  const base = block.layout === 'rows' ? 'Строки' : 'Две колонки';
  if (theme === 'dark') return `${base} · тёмный`;
  if (theme === 'light') return `${base} · светлый`;
  return base;
}

export function buildBeforeAfterPresetPatch(
  preset: BeforeAfterPreset,
): Partial<Omit<BeforeAfterBlock, 'id' | 'type'>> {
  return {
    layout: preset.layout,
    theme: preset.theme,
  };
}
