import type { TextPhotoBlock, TextPhotoLayout } from '../../../../../core/types';

export type TextPhotoPresetId = 'right' | 'left' | 'top';

export interface TextPhotoPreset {
  id: TextPhotoPresetId;
  label: string;
  layout: TextPhotoLayout;
}

export const TEXT_PHOTO_PRESETS: TextPhotoPreset[] = [
  { id: 'right', label: 'Фото справа', layout: 'right' },
  { id: 'left', label: 'Фото слева', layout: 'left' },
  { id: 'top', label: 'Фото сверху', layout: 'top' },
];

const LAYOUT_FALLBACK_LABELS: Record<TextPhotoLayout, string> = {
  right: 'Фото справа',
  left: 'Фото слева',
  top: 'Фото сверху',
};

export function findTextPhotoPreset(
  block: Pick<TextPhotoBlock, 'layout'>,
): TextPhotoPreset | undefined {
  return TEXT_PHOTO_PRESETS.find((p) => p.layout === block.layout);
}

export function getTextPhotoPresetLabel(
  block: Pick<TextPhotoBlock, 'layout'>,
): string {
  return findTextPhotoPreset(block)?.label ?? LAYOUT_FALLBACK_LABELS[block.layout];
}

export function buildTextPhotoPresetPatch(
  preset: TextPhotoPreset,
): Partial<Omit<TextPhotoBlock, 'id' | 'type'>> {
  return {
    layout: preset.layout,
  };
}
