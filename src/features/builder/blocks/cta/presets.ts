import type { CtaBlock, CtaLayout, CtaTheme } from '../../../../../core/types';

export type CtaPresetId = 'accent-band' | 'dark-band' | 'card' | 'row' | 'light';

export interface CtaPreset {
  id: CtaPresetId;
  label: string;
  layout: CtaLayout;
  theme: CtaTheme;
}

export const CTA_PRESETS: CtaPreset[] = [
  {
    id: 'accent-band',
    label: 'Акцентная полоса',
    layout: 'band',
    theme: 'accent',
  },
  {
    id: 'dark-band',
    label: 'Тёмная полоса',
    layout: 'band',
    theme: 'dark',
  },
  {
    id: 'card',
    label: 'Карточка',
    layout: 'card',
    theme: 'accent',
  },
  {
    id: 'row',
    label: 'В строку',
    layout: 'row',
    theme: 'dark',
  },
  {
    id: 'light',
    label: 'Светлая',
    layout: 'band',
    theme: 'light',
  },
];

export function findCtaPreset(
  b: Pick<CtaBlock, 'layout' | 'theme'>,
): CtaPreset | undefined {
  if (b.theme === 'auto') return undefined;
  if (b.layout === 'card') return CTA_PRESETS[2];
  if (b.layout === 'row') return CTA_PRESETS[3];
  if (b.theme === 'light') return CTA_PRESETS[4];
  if (b.theme === 'dark') return CTA_PRESETS[1];
  return CTA_PRESETS[0];
}

export function getCtaPresetLabel(b: Pick<CtaBlock, 'layout' | 'theme'>): string {
  const preset = findCtaPreset(b);
  if (preset) return preset.label;
  if (b.layout === 'card') return 'Карточка';
  if (b.layout === 'row') return 'В строку';
  return 'Полоса';
}

export function buildCtaPresetPatch(
  preset: CtaPreset,
): Partial<Omit<CtaBlock, 'id' | 'type'>> {
  return {
    layout: preset.layout,
    theme: preset.theme,
  };
}
