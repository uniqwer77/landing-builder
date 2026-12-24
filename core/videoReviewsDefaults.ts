import type { VideoReviewItem, VideoReviewsBlock } from './types';

export interface VideoReviewsAccentOption {
  id: string;
  label: string;
  hex: string;
}

export const VIDEO_REVIEWS_ACCENT_COLORS: VideoReviewsAccentOption[] = [
  { id: 'coral', label: 'Коралловый', hex: '#FF6A3D' },
  { id: 'blue', label: 'Синий', hex: '#2A6FDB' },
  { id: 'green', label: 'Зелёный', hex: '#1F8A5B' },
  { id: 'purple', label: 'Фиолетовый', hex: '#7C3AED' },
  { id: 'rose', label: 'Малиновый', hex: '#E11D63' },
  { id: 'teal', label: 'Бирюзовый', hex: '#0EA5A5' },
];

/** Извлекает идентификатор видео YouTube из популярных форматов ссылок. */
export function extractYoutubeId(rawUrl: string): string | null {
  const trimmed = rawUrl.trim();
  if (!trimmed) return null;
  const patterns = [
    /(?:youtube\.com\/watch\?(?:[^#]*&)?v=)([a-zA-Z0-9_-]{11})/,
    /(?:youtu\.be\/)([a-zA-Z0-9_-]{11})/,
    /(?:youtube\.com\/embed\/)([a-zA-Z0-9_-]{11})/,
    /(?:youtube\.com\/shorts\/)([a-zA-Z0-9_-]{11})/,
    /(?:youtube\.com\/live\/)([a-zA-Z0-9_-]{11})/,
  ];
  for (const re of patterns) {
    const match = trimmed.match(re);
    if (match?.[1]) return match[1];
  }
  return null;
}

export function getYoutubeEmbedUrl(videoId: string): string {
  return `https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0`;
}

export function getYoutubeThumbUrl(videoId: string): string {
  return `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`;
}

export const createDefaultVideoReviewItems = (): VideoReviewItem[] => [
  {
    id: 'vr-1',
    name: 'Марина',
    role: 'Мама Саши, 11 лет',
    videoUrl: '',
    cover: '',
  },
  {
    id: 'vr-2',
    name: 'Дмитрий',
    role: 'Папа Егора, 14 лет',
    videoUrl: '',
    cover: '',
  },
  {
    id: 'vr-3',
    name: 'Ольга',
    role: 'Мама Киры, 9 лет',
    videoUrl: '',
    cover: '',
  },
];

export const createNewVideoReviewItem = (index: number): VideoReviewItem => ({
  id: `vr-${crypto.randomUUID().slice(0, 8)}`,
  name: `Новый отзыв ${index}`,
  role: 'Родитель ученика',
  videoUrl: '',
  cover: '',
});

export const createVideoReviews = (): VideoReviewsBlock => ({
  id: crypto.randomUUID(),
  type: 'videoReviews',
  layout: 'grid3',
  theme: 'dark',
  spacing: 'normal',
  contentWidth: 'normal',
  accentColor: '',
  items: createDefaultVideoReviewItems(),
  content: {
    title: '<p>Говорят родители</p>',
    subtitle: '',
  },
  offsets: {},
  sizes: {},
  hidden: false,
});
