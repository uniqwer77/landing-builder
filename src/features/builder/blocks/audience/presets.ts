import type { AudienceBlock, AudienceLayout } from '../../../../../core/types';

export type AudiencePresetId = AudienceLayout;

export interface AudiencePreset {
  id: AudiencePresetId;
  label: string;
  layout: AudienceLayout;
}

export const AUDIENCE_PRESETS: AudiencePreset[] = [
  { id: 'cards', label: 'Карточки', layout: 'cards' },
  { id: 'photo', label: 'С фото', layout: 'photo' },
  { id: 'list', label: 'Список', layout: 'list' },
];

export function findAudiencePreset(
  block: Pick<AudienceBlock, 'layout'>,
): AudiencePreset | undefined {
  return AUDIENCE_PRESETS.find((p) => p.layout === block.layout);
}

export function getAudiencePresetLabel(
  block: Pick<AudienceBlock, 'layout'>,
): string {
  return findAudiencePreset(block)?.label ?? 'Карточки';
}

export function buildAudiencePresetPatch(
  preset: AudiencePreset,
): Partial<Omit<AudienceBlock, 'id' | 'type'>> {
  return {
    layout: preset.layout,
  };
}
