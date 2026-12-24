import type {
  SubscribeBandTone,
  SubscribeBlock,
  SubscribeLayout,
} from '../../../../../core/types';

export type SubscribePresetId = 'accent' | 'dark' | 'card';

export interface SubscribePreset {
  id: SubscribePresetId;
  label: string;
  layout: SubscribeLayout;
  bandTone?: SubscribeBandTone;
}

export const SUBSCRIBE_PRESETS: SubscribePreset[] = [
  { id: 'accent', label: 'Полоса · акцент', layout: 'band', bandTone: 'accent' },
  { id: 'dark', label: 'Полоса · тёмная', layout: 'band', bandTone: 'dark' },
  { id: 'card', label: 'Карточка', layout: 'card' },
];

export function findSubscribePreset(
  block: Pick<SubscribeBlock, 'layout' | 'bandTone'>,
): SubscribePreset | undefined {
  if (block.layout === 'card') {
    return SUBSCRIBE_PRESETS.find((p) => p.id === 'card');
  }
  return SUBSCRIBE_PRESETS.find(
    (p) => p.layout === 'band' && p.bandTone === block.bandTone,
  );
}

export function getSubscribePresetLabel(
  block: Pick<SubscribeBlock, 'layout' | 'bandTone'>,
): string {
  return findSubscribePreset(block)?.label ?? 'Полоса · акцент';
}

export function buildSubscribePresetPatch(
  preset: SubscribePreset,
): Partial<Omit<SubscribeBlock, 'id' | 'type'>> {
  return preset.bandTone
    ? { layout: preset.layout, bandTone: preset.bandTone }
    : { layout: preset.layout };
}
