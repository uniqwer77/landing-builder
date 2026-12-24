import type { VideoBlock } from './types';

export const DEFAULT_VIDEO_PLACEHOLDER = 'вставьте ссылку на видео';

export function createVideo(): VideoBlock {
  return {
    id: crypto.randomUUID(),
    type: 'video',
    theme: 'dark',
    aspectRatio: '16:9',
    playerWidth: 'normal',
    contentWidth: 'normal',
    spacing: 'normal',
    videoUrl: '',
    poster: '',
    content: {
      title: '<p>Посмотрите, как проходит урок</p>',
      subtitle: '<p>3 минуты о формате занятий</p>',
    },
    offsets: {},
    sizes: {},
    hidden: false,
  };
}

/** Извлекает идентификатор видео YouTube (если ссылка ведёт на YouTube). */
export function extractVideoYoutubeId(rawUrl: string): string | null {
  const url = rawUrl.trim();
  if (!url) return null;
  const match = url.match(
    /(?:youtube\.com\/watch\?(?:[^#]*&)?v=|youtu\.be\/|youtube\.com\/embed\/|youtube\.com\/shorts\/|youtube\.com\/live\/)([a-zA-Z0-9_-]{11})/,
  );
  return match?.[1] ?? null;
}

export function getVideoYoutubeThumbUrl(videoId: string): string {
  return `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`;
}

/** Проверяет, является ли ссылка прямым видеофайлом (.mp4, .webm, .ogg, .mov или data:video/). */
export function isDirectVideoUrl(rawUrl: string): boolean {
  const url = rawUrl.trim();
  if (!url) return false;
  if (/^data:video\//i.test(url)) return true;
  return /\.(?:mp4|webm|ogg|ogv|mov|m4v)(?:[?#].*)?$/i.test(url);
}

/**
 * Преобразует ссылку YouTube / VK Видео / Rutube в URL встроенного iframe-плеера.
 * Возвращает null, если ссылка не распознана как embed-провайдер.
 */
export function getVideoEmbedUrl(rawUrl: string): string | null {
  const url = rawUrl.trim();
  if (!url) return null;

  const ytId = extractVideoYoutubeId(url);
  if (ytId) {
    return `https://www.youtube.com/embed/${encodeURIComponent(ytId)}?autoplay=1&rel=0`;
  }

  // VK / VK Видео: готовый embed URL
  if (/^https?:\/\/(?:m\.)?(?:vk\.com|vkvideo\.ru)\/video_ext\.php\?/i.test(url)) {
    return url.includes('autoplay=') ? url : `${url}&autoplay=1`;
  }

  // VK / VK Видео: https://vk.com/video-12345_67890 или https://vkvideo.ru/video-12345_67890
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
