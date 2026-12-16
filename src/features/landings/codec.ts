import { createCover } from '../../../core/coverDefaults';
import { sanitizeSiteStyle } from '../../../core/siteStyle';
import type {
  CoverBlock,
  ElementId,
  Layout,
  SiteStyle,
  Spacing,
  TextId,
  Theme,
} from '../../../core/types';
import { createDefaultSiteStyle } from './mockLandings';
import type { LandingKind, LandingRecord } from './types';

const CODE_PREFIX = 'LB1:';
const VALID_KINDS: LandingKind[] = ['course', 'event', 'school', 'catalog'];
const VALID_LAYOUTS: Layout[] = ['split', 'center'];
const VALID_THEMES: Theme[] = ['dark', 'light'];
const VALID_SPACINGS: Spacing[] = ['compact', 'normal', 'spacious'];
const TEXT_KEYS: TextId[] = [
  'eyebrow',
  'title',
  'subtitle',
  'primaryButton',
  'secondaryButton',
  'badges',
];
const ELEMENT_IDS: ElementId[] = [...TEXT_KEYS, 'image'];

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function sanitizeOffsets(raw: unknown): CoverBlock['offsets'] {
  if (!isPlainObject(raw)) return {};
  const result: CoverBlock['offsets'] = {};
  for (const id of ELEMENT_IDS) {
    const entry = raw[id];
    if (
      isPlainObject(entry) &&
      typeof entry.x === 'number' &&
      Number.isFinite(entry.x) &&
      typeof entry.y === 'number' &&
      Number.isFinite(entry.y)
    ) {
      result[id] = { x: entry.x, y: entry.y };
    }
  }
  return result;
}

function sanitizeSizes(raw: unknown): CoverBlock['sizes'] {
  if (!isPlainObject(raw)) return {};
  const result: CoverBlock['sizes'] = {};
  for (const id of ELEMENT_IDS) {
    const entry = raw[id];
    if (
      isPlainObject(entry) &&
      typeof entry.width === 'number' &&
      Number.isFinite(entry.width) &&
      typeof entry.height === 'number' &&
      Number.isFinite(entry.height)
    ) {
      result[id] = { width: entry.width, height: entry.height };
    }
  }
  return result;
}

function sanitizeImage(
  raw: unknown,
  fallback: CoverBlock['image'],
): CoverBlock['image'] {
  if (!isPlainObject(raw)) return { ...fallback };
  const next: CoverBlock['image'] = { ...fallback };
  if (typeof raw.src === 'string') {
    next.src = raw.src;
  }
  if (
    typeof raw.width === 'string' ||
    (typeof raw.width === 'number' && Number.isFinite(raw.width))
  ) {
    next.width = raw.width;
  }
  if (
    typeof raw.height === 'string' ||
    (typeof raw.height === 'number' && Number.isFinite(raw.height))
  ) {
    next.height = raw.height;
  }
  return next;
}

export interface ExportedLandingJson {
  app: 'lp-editor';
  version: 1;
  name: string;
  type: LandingKind;
  blocks: CoverBlock[];
  siteStyle?: SiteStyle;
}

function utf8ToBase64Url(str: string): string {
  const bytes = new TextEncoder().encode(str);
  let binary = '';
  for (const b of bytes) {
    binary += String.fromCharCode(b);
  }
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function base64UrlToUtf8(b64url: string): string {
  const b64 = b64url.replace(/-/g, '+').replace(/_/g, '/');
  const padded = b64 + '='.repeat((4 - (b64.length % 4)) % 4);
  const binary = atob(padded);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) {
    bytes[i] = binary.charCodeAt(i);
  }
  return new TextDecoder().decode(bytes);
}

export function formatLandingExportJson(
  landing: Pick<LandingRecord, 'kind' | 'title' | 'blocks' | 'siteStyle'>,
): string {
  const payload: ExportedLandingJson = {
    app: 'lp-editor',
    version: 1,
    name: landing.title,
    type: landing.kind,
    blocks: landing.blocks,
    ...(landing.siteStyle ? { siteStyle: landing.siteStyle } : {}),
  };
  return JSON.stringify(payload, null, 2);
}

export function encodeLandingCode(
  landing: Pick<LandingRecord, 'kind' | 'title' | 'blocks' | 'siteStyle'>,
): string {
  const payload: ExportedLandingJson = {
    app: 'lp-editor',
    version: 1,
    name: landing.title,
    type: landing.kind,
    blocks: landing.blocks,
    ...(landing.siteStyle ? { siteStyle: landing.siteStyle } : {}),
  };
  return `${CODE_PREFIX}${utf8ToBase64Url(JSON.stringify(payload))}`;
}

export function buildLandingShareUrl(
  landing: Pick<LandingRecord, 'kind' | 'title' | 'blocks' | 'siteStyle'>,
): string {
  const code = encodeLandingCode(landing);
  if (typeof window === 'undefined') return code;
  const base = `${window.location.origin}${window.location.pathname}`;
  return `${base}#import=${code}`;
}

function sanitizeBlock(raw: unknown): CoverBlock {
  const fallback = createCover();
  if (!raw || typeof raw !== 'object') return fallback;

  const candidate = raw as Record<string, unknown>;
  const rawContent =
    candidate.content && typeof candidate.content === 'object'
      ? (candidate.content as Record<string, unknown>)
      : {};

  const content = { ...fallback.content };
  for (const key of TEXT_KEYS) {
    if (typeof rawContent[key] === 'string') {
      content[key] = rawContent[key] as string;
    }
  }

  return {
    id: crypto.randomUUID(),
    type: 'cover',
    layout: VALID_LAYOUTS.includes(candidate.layout as Layout)
      ? (candidate.layout as Layout)
      : fallback.layout,
    theme: VALID_THEMES.includes(candidate.theme as Theme)
      ? (candidate.theme as Theme)
      : fallback.theme,
    spacing: VALID_SPACINGS.includes(candidate.spacing as Spacing)
      ? (candidate.spacing as Spacing)
      : fallback.spacing,
    showImage:
      typeof candidate.showImage === 'boolean'
        ? candidate.showImage
        : fallback.showImage,
    content,
    offsets: sanitizeOffsets(candidate.offsets),
    sizes: sanitizeSizes(candidate.sizes),
    image: sanitizeImage(candidate.image, fallback.image),
    hidden: typeof candidate.hidden === 'boolean' ? candidate.hidden : false,
  };
}

function extractPayloadString(input: string): string {
  const trimmed = input.trim();
  if (!trimmed) {
    throw new Error('Вставьте код лендинга или блока (JSON).');
  }

  const importParamMatch = trimmed.match(/[?#&]import=([^&#\s]+)/);
  let token = trimmed;
  if (importParamMatch) {
    try {
      token = decodeURIComponent(importParamMatch[1]);
    } catch {
      throw new Error(
        'Некорректная ссылка импорта. Проверьте, что ссылка скопирована полностью.',
      );
    }
  }

  if (token.startsWith(CODE_PREFIX)) {
    try {
      return base64UrlToUtf8(token.slice(CODE_PREFIX.length));
    } catch {
      throw new Error(
        'Не удалось расшифровать код лендинга. Проверьте, что код скопирован полностью.',
      );
    }
  }

  return token;
}

export function decodeLandingCode(rawInput: string): {
  kind: LandingKind;
  title: string;
  blocks: CoverBlock[];
  siteStyle: SiteStyle;
} {
  const jsonText = extractPayloadString(rawInput);

  let parsed: unknown;
  try {
    parsed = JSON.parse(jsonText);
  } catch {
    throw new Error('Некорректный JSON. Проверьте синтаксис вставленного кода.');
  }

  if (Array.isArray(parsed)) {
    const blocks = parsed.map(sanitizeBlock);
    return {
      kind: 'course',
      title: 'Импортированный лендинг',
      blocks: blocks.length > 0 ? blocks : [createCover()],
      siteStyle: createDefaultSiteStyle('course'),
    };
  }

  if (!parsed || typeof parsed !== 'object') {
    throw new Error('Код не содержит данных лендинга или блока.');
  }

  const obj = parsed as Record<string, unknown>;

  // Поддержка импорта одного отдельного блока
  if (!Array.isArray(obj.blocks) && (obj.type === 'cover' || obj.content)) {
    return {
      kind: 'course',
      title:
        typeof obj.name === 'string' && obj.name.trim()
          ? obj.name.trim()
          : 'Импортированный блок',
      blocks: [sanitizeBlock(obj)],
      siteStyle: createDefaultSiteStyle('course'),
    };
  }

  if (!Array.isArray(obj.blocks)) {
    throw new Error('В JSON отсутствует поле blocks.');
  }

  const rawKind = (obj.type ?? obj.kind) as LandingKind;
  const kind: LandingKind = VALID_KINDS.includes(rawKind) ? rawKind : 'course';

  const rawTitle = obj.name ?? obj.title;
  const title =
    typeof rawTitle === 'string' && rawTitle.trim()
      ? rawTitle.trim()
      : 'Импортированный лендинг';

  const blocks = obj.blocks.map(sanitizeBlock);
  const siteStyle = sanitizeSiteStyle(obj.siteStyle, createDefaultSiteStyle(kind));

  return {
    kind,
    title,
    blocks,
    siteStyle,
  };
}
