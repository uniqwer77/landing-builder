import type { GalleryBlock, GalleryItem } from './types';

export const GALLERY_MIN_GAP = 0;
export const GALLERY_MAX_GAP = 40;
export const GALLERY_DEFAULT_GAP = 14;

export const createDefaultGalleryItems = (): GalleryItem[] => [
  { id: 'gal-1', caption: 'фото 1', image: '' },
  { id: 'gal-2', caption: 'фото 2', image: '' },
  { id: 'gal-3', caption: 'фото 3', image: '' },
  { id: 'gal-4', caption: 'фото 4', image: '' },
  { id: 'gal-5', caption: 'фото 5', image: '' },
  { id: 'gal-6', caption: 'фото 6', image: '' },
];

export const createNewGalleryItem = (index?: number): GalleryItem => ({
  id: `gal-${crypto.randomUUID().slice(0, 8)}`,
  caption: `фото ${index ?? 1}`,
  image: '',
});

export const createGallery = (): GalleryBlock => ({
  id: crypto.randomUUID(),
  type: 'gallery',
  layout: 'grid',
  columns: 3,
  aspect: '4:3',
  gap: GALLERY_DEFAULT_GAP,
  theme: 'dark',
  spacing: 'normal',
  contentWidth: 'normal',
  content: {
    title: '<p>Галерея</p>',
    subtitle: '<p>Фотографии с занятий и мероприятий</p>',
  },
  items: createDefaultGalleryItems(),
  offsets: {},
  sizes: {},
  hidden: false,
});
