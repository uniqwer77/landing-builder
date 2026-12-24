import type { CarouselBlock } from '../../../../../core/types';

export type CarouselPresetId = 'carousel' | 'autoplay';

export interface CarouselPreset {
  id: CarouselPresetId;
  label: string;
  autoplay: boolean;
}

export const CAROUSEL_PRESETS: CarouselPreset[] = [
  {
    id: 'carousel',
    label: 'Карусель',
    autoplay: false,
  },
  {
    id: 'autoplay',
    label: 'Авто-прокрутка',
    autoplay: true,
  },
];

export function findCarouselPreset(
  b: Pick<CarouselBlock, 'autoplay'>,
): CarouselPreset {
  return b.autoplay ? CAROUSEL_PRESETS[1] : CAROUSEL_PRESETS[0];
}

export function buildCarouselPresetPatch(
  preset: CarouselPreset,
): Partial<Omit<CarouselBlock, 'id' | 'type'>> {
  return {
    autoplay: preset.autoplay,
  };
}
