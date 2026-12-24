import type { ImageBlock } from './types';

export const DEFAULT_IMAGE_PLACEHOLDER = 'Скриншот платформы / обложка курса';

export function createImage(): ImageBlock {
  return {
    id: crypto.randomUUID(),
    type: 'image',
    theme: 'dark',
    fullWidth: false,
    shadow: false,
    aspectRatio: '16:9',
    contentWidth: 'normal',
    spacing: 'normal',
    image: '',
    placeholder: DEFAULT_IMAGE_PLACEHOLDER,
    offsets: {},
    sizes: {},
    hidden: false,
  };
}
