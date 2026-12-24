import type { ImageBlock } from '../../../../../core/types';

export interface ImagePreset {
  id: 'boxed' | 'full' | 'shadow';
  label: string;
  fullWidth: boolean;
  shadow: boolean;
}

export const IMAGE_PRESETS: ImagePreset[] = [
  { id: 'boxed', label: 'В контейнере', fullWidth: false, shadow: false },
  { id: 'full', label: 'На всю ширину', fullWidth: true, shadow: false },
  { id: 'shadow', label: 'С рамкой-тенью', fullWidth: false, shadow: true },
];

export function findImagePreset(block: ImageBlock): ImagePreset | undefined {
  if (block.fullWidth) {
    return IMAGE_PRESETS.find((p) => p.id === 'full');
  }
  if (block.shadow) {
    return IMAGE_PRESETS.find((p) => p.id === 'shadow');
  }
  return IMAGE_PRESETS.find((p) => p.id === 'boxed');
}

export function getImagePresetLabel(block: ImageBlock): string {
  return findImagePreset(block)?.label ?? 'В контейнере';
}

export function buildImagePresetPatch(
  preset: ImagePreset,
): Partial<Omit<ImageBlock, 'id' | 'type'>> {
  return {
    fullWidth: preset.fullWidth,
    shadow: preset.shadow,
    offsets: {},
    sizes: {},
  };
}
