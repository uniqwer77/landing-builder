import type { TextPhotoBlock, TextPhotoLayout, Theme } from '../../../../../core/types';

export type TextPhotoPresetId = 'right' | 'left' | 'top' | 'dark';

export interface TextPhotoPreset {
  id: TextPhotoPresetId;
  label: string;
  layout: TextPhotoLayout;
  theme: Theme;
}

export const TEXT_PHOTO_PRESETS: TextPhotoPreset[] = [
  { id: 'right', label: 'Фото справа', layout: 'right', theme: 'auto' },
  { id: 'left', label: 'Фото слева', layout: 'left', theme: 'auto' },
  { id: 'top', label: 'Фото сверху', layout: 'top', theme: 'auto' },
  { id: 'dark', label: 'Тёмный', layout: 'right', theme: 'dark' },
];

const LAYOUT_FALLBACK_LABELS: Record<TextPhotoLayout, string> = {
  right: 'Фото справа',
  left: 'Фото слева',
  top: 'Фото сверху',
};

export function findTextPhotoPreset(
  block: Pick<TextPhotoBlock, 'layout' | 'theme'>,
): TextPhotoPreset | undefined {
  const theme = block.theme ?? 'auto';
  return TEXT_PHOTO_PRESETS.find((p) => p.layout === block.layout && p.theme === theme);
}

export function getTextPhotoPresetLabel(
  block: Pick<TextPhotoBlock, 'layout' | 'theme'>,
): string {
  const preset = findTextPhotoPreset(block);
  if (preset) return preset.label;
  const base = LAYOUT_FALLBACK_LABELS[block.layout];
  if (block.theme === 'dark') return `${base} · тёмный`;
  if (block.theme === 'light') return `${base} · светлый`;
  return base;
}

export function buildTextPhotoPresetPatch(
  preset: TextPhotoPreset,
): Partial<Omit<TextPhotoBlock, 'id' | 'type'>> {
  return {
    layout: preset.layout,
    theme: preset.theme,
  };
}
