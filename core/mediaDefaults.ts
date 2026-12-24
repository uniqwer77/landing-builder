import type { MediaBlock, MediaPhotoItem } from './types';

function makePhotoId(): string {
  return `mp-${Math.random().toString(36).slice(2, 9)}`;
}

export function createNewMediaPhoto(index: number): MediaPhotoItem {
  return {
    id: makePhotoId(),
    image: '',
    caption: `фото с занятия ${index}`,
  };
}

export function createDefaultMediaPhotos(): MediaPhotoItem[] {
  return [1, 2, 3, 4, 5, 6].map((n) => createNewMediaPhoto(n));
}

export function createMedia(): MediaBlock {
  return {
    id: crypto.randomUUID(),
    type: 'media',
    layout: 'videoGrid',
    theme: 'dark',
    spacing: 'normal',
    contentWidth: 'normal',
    videoUrl: '',
    videoPreview: '',
    photos: createDefaultMediaPhotos(),
    content: {
      eyebrow: '<p>Атмосфера</p>',
      title: '<p>Как проходят занятия</p>',
      subtitle: '<p>Атмосфера, реальные проекты и эмоции наших учеников</p>',
    },
    offsets: {},
    sizes: {},
    hidden: false,
  };
}

/** Извлекает идентификатор видео YouTube (если ссылка ведёт на YouTube). */
export function extractYoutubeVideoId(rawUrl: string): string | null {
  const url = rawUrl.trim();
  if (!url) return null;
  const patterns = [
    /(?:youtube\.com\/watch\?(?:[^#]*&)?v=|youtu\.be\/|youtube\.com\/embed\/|youtube\.com\/shorts\/|youtube\.com\/live\/)([a-zA-Z0-9_-]{11})/,
  ];
  for (const re of patterns) {
    const m = url.match(re);
    if (m?.[1]) return m[1];
  }
  return null;
}

export function getYoutubeThumbUrl(videoId: string): string {
  return `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`;
}

/**
 * Преобразует ссылку YouTube / VK / Rutube в URL встроенного iframe-плеера.
 * Возвращает null, если ссылка не распознана.
 */
export function getMediaVideoEmbedUrl(rawUrl: string): string | null {
  const url = rawUrl.trim();
  if (!url) return null;

  const ytId = extractYoutubeVideoId(url);
  if (ytId) {
    return `https://www.youtube.com/embed/${encodeURIComponent(ytId)}?autoplay=1&rel=0`;
  }

  // VK / VK Video: already embed url
  if (/^https?:\/\/(?:m\.)?(?:vk\.com|vkvideo\.ru)\/video_ext\.php\?/i.test(url)) {
    return url.includes('autoplay=') ? url : `${url}&autoplay=1`;
  }

  // VK / VK Video: https://vk.com/video-12345_67890 или https://vkvideo.ru/video-12345_67890
  const vkMatch = url.match(/(?:vk\.com|vkvideo\.ru)\/(?:video|clip)(-?\d+)_(\d+)/i);
  if (vkMatch?.[1] && vkMatch?.[2]) {
    return `https://vk.com/video_ext.php?oid=${encodeURIComponent(vkMatch[1])}&id=${encodeURIComponent(vkMatch[2])}&hd=2&autoplay=1`;
  }

  // Rutube: https://rutube.ru/video/<id>/ или https://rutube.ru/play/embed/<id> или shorts
  const rutubeMatch = url.match(/rutube\.ru\/(?:video|play\/embed|shorts)\/([a-zA-Z0-9]+)/i);
  if (rutubeMatch?.[1]) {
    return `https://rutube.ru/play/embed/${encodeURIComponent(rutubeMatch[1])}/?autoplay=1`;
  }

  return null;
}
