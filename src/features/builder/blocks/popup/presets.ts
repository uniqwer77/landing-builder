import type { PopupBlock, PopupVariant } from '../../../../../core/types';

export interface PopupPreset {
  id: string;
  label: string;
  variant: PopupVariant;
}

export const POPUP_PRESETS: PopupPreset[] = [
  { id: 'light', label: 'Светлый', variant: 'light' },
  { id: 'dark', label: 'Тёмный', variant: 'dark' },
];

export function findPopupPreset(block: PopupBlock): PopupPreset {
  return (
    POPUP_PRESETS.find((p) => p.variant === block.variant) ?? POPUP_PRESETS[0]
  );
}

export function getPopupPresetLabel(block: PopupBlock): string {
  return findPopupPreset(block).label;
}

export function buildPopupPresetPatch(preset: PopupPreset): Partial<PopupBlock> {
  return { variant: preset.variant };
}
