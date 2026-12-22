import type { CSSProperties } from 'react';
import type { SiteStyle, Theme } from './types';

export interface SitePalette {
  id: string;
  label: string;
  accentColor: string;
  textColor: string;
  backgroundColor: string;
}

export const SITE_PALETTES: SitePalette[] = [
  {
    id: 'purple',
    label: 'Фиолетовая',
    accentColor: '#7C3AED',
    textColor: '#141418',
    backgroundColor: '#141418',
  },
  {
    id: 'blue',
    label: 'Синяя',
    accentColor: '#2A6FDB',
    textColor: '#141418',
    backgroundColor: '#141418',
  },
  {
    id: 'green',
    label: 'Зелёная',
    accentColor: '#1F8A5B',
    textColor: '#141418',
    backgroundColor: '#141418',
  },
  {
    id: 'coral',
    label: 'Коралловая',
    accentColor: '#FF6A3D',
    textColor: '#141418',
    backgroundColor: '#141418',
  },
  {
    id: 'dark',
    label: 'Тёмная',
    accentColor: '#141418',
    textColor: '#141418',
    backgroundColor: '#141418',
  },
  {
    id: 'warm',
    label: 'Тёплая',
    accentColor: '#D58A3A',
    textColor: '#141418',
    backgroundColor: '#141418',
  },
];

export const SITE_FONTS = [
  'Onest',
  'Golos Text',
  'Manrope',
  'Inter',
  'Montserrat',
  'Unbounded',
  'PT Sans',
  'Playfair Display',
] as const;

export const DEFAULT_SITE_STYLE: SiteStyle = {
  theme: 'dark',
  accentColor: '#7C3AED',
  textColor: '#FFFFFF',
  backgroundColor: '#141418',
  headingFont: 'Onest',
  bodyFont: 'Golos Text',
  borderRadius: 14,
};

export const MIN_BORDER_RADIUS = 0;
export const MAX_BORDER_RADIUS = 48;

export function clampBorderRadius(value: number): number {
  if (!Number.isFinite(value)) return DEFAULT_SITE_STYLE.borderRadius;
  return Math.min(MAX_BORDER_RADIUS, Math.max(MIN_BORDER_RADIUS, Math.round(value)));
}

const HEX_COLOR_RE = /^[0-9a-fA-F]{3}$|^[0-9a-fA-F]{6}$/;

/** Возвращает цвет в формате #RRGGBB или null, если строка не является hex-цветом. */
function expandHexColor(input: string): string | null {
  const cleaned = input.trim().replace(/^#/, '');
  if (!HEX_COLOR_RE.test(cleaned)) return null;
  if (cleaned.length === 3) {
    const expanded = cleaned
      .split('')
      .map((ch) => ch + ch)
      .join('');
    return `#${expanded.toUpperCase()}`;
  }
  return `#${cleaned.toUpperCase()}`;
}

export function isValidHexColor(input: string): boolean {
  return expandHexColor(input) !== null;
}

export function normalizeHexColor(
  input: string,
  fallback = DEFAULT_SITE_STYLE.accentColor,
): string {
  return (
    expandHexColor(input) ??
    expandHexColor(fallback) ??
    expandHexColor(DEFAULT_SITE_STYLE.accentColor) ??
    '#7C3AED'
  );
}

export function sanitizeSiteStyle(raw: unknown, fallback: SiteStyle = DEFAULT_SITE_STYLE): SiteStyle {
  if (!raw || typeof raw !== 'object') {
    return { ...fallback };
  }
  const obj = raw as Record<string, unknown>;

  const theme: Theme =
    obj.theme === 'auto' || obj.theme === 'light' || obj.theme === 'dark'
      ? obj.theme
      : (fallback.theme ?? 'dark');

  const accentColor =
    typeof obj.accentColor === 'string' && isValidHexColor(obj.accentColor)
      ? normalizeHexColor(obj.accentColor, fallback.accentColor)
      : fallback.accentColor;

  const backgroundColor =
    typeof obj.backgroundColor === 'string' && isValidHexColor(obj.backgroundColor)
      ? normalizeHexColor(obj.backgroundColor, fallback.backgroundColor)
      : fallback.backgroundColor;

  const fallbackTextColor =
    isDarkColor(backgroundColor) === isDarkColor(fallback.backgroundColor)
      ? fallback.textColor
      : getDefaultTextColor(backgroundColor);

  const textColor =
    typeof obj.textColor === 'string' && isValidHexColor(obj.textColor)
      ? normalizeHexColor(obj.textColor, fallbackTextColor)
      : fallbackTextColor;

  const headingFont =
    typeof obj.headingFont === 'string' && obj.headingFont.trim()
      ? obj.headingFont.trim()
      : fallback.headingFont;

  const bodyFont =
    typeof obj.bodyFont === 'string' && obj.bodyFont.trim()
      ? obj.bodyFont.trim()
      : fallback.bodyFont;

  const borderRadius =
    typeof obj.borderRadius === 'number'
      ? clampBorderRadius(obj.borderRadius)
      : fallback.borderRadius;

  return {
    theme,
    accentColor,
    textColor,
    backgroundColor,
    headingFont,
    bodyFont,
    borderRadius,
  };
}

export function getFontStack(fontName: string): string {
  const trimmed = fontName.trim() || 'Onest';
  if (trimmed === 'Playfair Display') {
    return `'Playfair Display', Georgia, serif`;
  }
  return `'${trimmed}', 'Onest', 'Manrope', system-ui, sans-serif`;
}

function hexToRgb(hex: string): [number, number, number] {
  const normalized = normalizeHexColor(hex, '#7C3AED').slice(1);
  const num = Number.parseInt(normalized, 16);
  return [(num >> 16) & 255, (num >> 8) & 255, num & 255];
}

function rgbToHex(r: number, g: number, b: number): string {
  const clamp = (n: number) => Math.max(0, Math.min(255, Math.round(n)));
  return `#${[clamp(r), clamp(g), clamp(b)]
    .map((v) => v.toString(16).padStart(2, '0'))
    .join('')
    .toUpperCase()}`;
}

function mixRgb(
  base: [number, number, number],
  target: [number, number, number],
  weight: number,
): string {
  return rgbToHex(
    base[0] + (target[0] - base[0]) * weight,
    base[1] + (target[1] - base[1]) * weight,
    base[2] + (target[2] - base[2]) * weight,
  );
}

function relativeLuminance([r, g, b]: [number, number, number]): number {
  const toLinear = (c: number) => {
    const s = c / 255;
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * toLinear(r) + 0.7152 * toLinear(g) + 0.0722 * toLinear(b);
}

export function getContrastColor(hex: string): '#141418' | '#FFFFFF' {
  const rgb = hexToRgb(hex);
  return relativeLuminance(rgb) > 0.52 ? '#141418' : '#FFFFFF';
}

export function isDarkColor(hex: string): boolean {
  return relativeLuminance(hexToRgb(hex)) < 0.32;
}

export function getDefaultTextColor(backgroundColor: string): string {
  return isDarkColor(backgroundColor) ? '#FFFFFF' : '#15141A';
}

export function buildSiteStyleVars(style: SiteStyle): CSSProperties {
  const accent = normalizeHexColor(style.accentColor, DEFAULT_SITE_STYLE.accentColor);
  const bg = normalizeHexColor(style.backgroundColor, DEFAULT_SITE_STYLE.backgroundColor);
  const text = normalizeHexColor(style.textColor, getDefaultTextColor(bg));
  const radius = clampBorderRadius(style.borderRadius);

  const accentRgb = hexToRgb(accent);
  const bgRgb = hexToRgb(bg);
  const textRgb = hexToRgb(text);

  const accentLum = relativeLuminance(accentRgb);
  const bgLum = relativeLuminance(bgRgb);
  const textLum = relativeLuminance(textRgb);

  const accentContrast = accentLum > 0.52 ? '#141418' : '#FFFFFF';
  const isVeryDarkAccent = accentLum < 0.08;

  // На тёмных блоках слишком тёмный акцент (#141418 из палитры «Тёмная») инвертируем в контрастный светлый,
  // чтобы кнопки, буллеты и надзаголовки оставались читаемыми на фоне #141418.
  const accentOnDark = isVeryDarkAccent ? '#FFFFFF' : accent;
  const accentOnDarkFg = isVeryDarkAccent ? '#141418' : accentContrast;
  const accentTextDark = isVeryDarkAccent
    ? '#E4E4EC'
    : mixRgb(accentRgb, [255, 255, 255], 0.22);
  const accentGlowDarkRgb = isVeryDarkAccent
    ? '255, 255, 255'
    : `${accentRgb[0]}, ${accentRgb[1]}, ${accentRgb[2]}`;

  const accentTextLight =
    accentLum > 0.6
      ? mixRgb(accentRgb, [20, 20, 24], 0.45)
      : mixRgb(accentRgb, [20, 20, 24], 0.1);

  const isDarkPageBg = bgLum < 0.32;
  const isDefaultDarkBg = bg === '#141418';
  const hasCustomTextColor = text !== getDefaultTextColor(bg);
  const isVeryLightAccent = accentLum > 0.78;
  const accentOnLight = isVeryLightAccent ? '#141418' : accent;
  const accentOnLightFg = isVeryLightAccent ? '#FFFFFF' : accentContrast;
  const accentGlowLightRgb = isVeryLightAccent
    ? '20, 20, 24'
    : `${accentRgb[0]}, ${accentRgb[1]}, ${accentRgb[2]}`;

  const pageFg = text;
  const pageMuted =
    isDarkPageBg && text === '#FFFFFF'
      ? isDefaultDarkBg
        ? '#C8C6D2'
        : 'rgba(255, 255, 255, 0.72)'
      : !isDarkPageBg && text === '#15141A'
        ? '#5A586C'
        : mixRgb(textRgb, bgRgb, 0.28);
  const pageAccent = isDarkPageBg ? accentOnDark : accentOnLight;
  const pageAccentFg = hasCustomTextColor
    ? text
    : isDarkPageBg
      ? accentOnDarkFg
      : accentOnLightFg;
  const pageAccentText = hasCustomTextColor
    ? text
    : isDarkPageBg
      ? accentTextDark
      : accentTextLight;
  const pageGhostBg = isDarkPageBg
    ? isDefaultDarkBg
      ? '#222227'
      : 'rgba(255, 255, 255, 0.08)'
    : bg === '#FFFFFF'
      ? '#FFFFFF'
      : mixRgb(bgRgb, [255, 255, 255], 0.55);
  const pageGhostBorder = isDarkPageBg
    ? isDefaultDarkBg
      ? '#3B3B44'
      : 'rgba(255, 255, 255, 0.2)'
    : mixRgb(bgRgb, [20, 20, 24], 0.14);
  const pageGlow = isDarkPageBg
    ? `rgba(${accentGlowDarkRgb}, 0.3)`
    : `rgba(${accentGlowLightRgb}, 0.14)`;
  const pageBtnGlow = isDarkPageBg
    ? `rgba(${accentGlowDarkRgb}, 0.45)`
    : `rgba(${accentGlowLightRgb}, 0.3)`;

  // Светлая тема блока: на дефолтном тёмном фоне страницы (#141418) используем отдельную
  // светло-сиреневую подложку, а на любом пользовательском фоне блок следует выбранному
  // цвету страницы — так настройка «Фон страницы» действует на все темы блоков.
  const useFallbackLightBg = isDefaultDarkBg;
  const lightBg = useFallbackLightBg ? '#F5F4FA' : bg;
  const lightBgRgb = hexToRgb(lightBg);
  const keepDefaultLightFg = useFallbackLightBg && textLum > 0.65;
  const useCustomTextOnLight = hasCustomTextColor && !keepDefaultLightFg;
  const lightBlockFg = keepDefaultLightFg ? '#15141A' : text;
  const lightBlockMuted = keepDefaultLightFg
    ? '#5A586C'
    : text === '#15141A'
      ? '#5A586C'
      : mixRgb(textRgb, lightBgRgb, 0.28);
  const lightAccentFg = useCustomTextOnLight ? text : accentOnLightFg;
  const lightAccentText = useCustomTextOnLight ? text : accentTextLight;
  const lightGhostBg =
    lightBg === '#FFFFFF' ? '#FFFFFF' : mixRgb(lightBgRgb, [255, 255, 255], 0.55);
  const lightGhostBorder = mixRgb(lightBgRgb, [20, 20, 24], 0.14);

  // Если светлая тема рисуется на том же фоне, что и страница, берём палитру страницы
  // (акценты, «призрачные» элементы и свечение), иначе — светлые варианты токенов.
  const lightBlockSharesPage = !useFallbackLightBg;
  const lightAccent = lightBlockSharesPage ? pageAccent : accentOnLight;
  const lightAccentFgFinal = lightBlockSharesPage ? pageAccentFg : lightAccentFg;
  const lightAccentTextFinal = lightBlockSharesPage ? pageAccentText : lightAccentText;
  const lightGhostBgFinal = lightBlockSharesPage ? pageGhostBg : lightGhostBg;
  const lightGhostBorderFinal = lightBlockSharesPage ? pageGhostBorder : lightGhostBorder;
  const lightGlow = lightBlockSharesPage ? pageGlow : `rgba(${accentGlowLightRgb}, 0.14)`;
  const lightBtnGlow = lightBlockSharesPage ? pageBtnGlow : `rgba(${accentGlowLightRgb}, 0.3)`;

  return {
    '--site-accent': accent,
    '--site-accent-rgb': `${accentRgb[0]}, ${accentRgb[1]}, ${accentRgb[2]}`,
    '--site-accent-contrast': accentContrast,
    '--site-accent-on-dark': accentOnDark,
    '--site-accent-on-dark-fg': accentOnDarkFg,
    '--site-accent-text-dark': accentTextDark,
    '--site-accent-glow-dark-rgb': accentGlowDarkRgb,
    '--site-accent-on-light': lightAccent,
    '--site-accent-on-light-fg': lightAccentFgFinal,
    '--site-accent-glow-light-rgb': accentGlowLightRgb,
    '--site-accent-text-light': lightAccentTextFinal,
    '--site-text': text,
    '--site-bg': bg,
    '--site-page-fg': pageFg,
    '--site-page-muted': pageMuted,
    '--site-page-accent': pageAccent,
    '--site-page-accent-fg': pageAccentFg,
    '--site-page-accent-text': pageAccentText,
    '--site-page-ghost-bg': pageGhostBg,
    '--site-page-ghost-border': pageGhostBorder,
    '--site-page-glow': pageGlow,
    '--site-page-btn-glow': pageBtnGlow,
    '--site-light-bg': lightBg,
    '--site-light-fg': lightBlockFg,
    '--site-light-muted': lightBlockMuted,
    '--site-light-ghost-bg': lightGhostBgFinal,
    '--site-light-ghost-border': lightGhostBorderFinal,
    '--site-light-glow': lightGlow,
    '--site-light-btn-glow': lightBtnGlow,
    '--site-font-heading': getFontStack(style.headingFont),
    '--site-font-body': getFontStack(style.bodyFont),
    '--site-radius': `${radius}px`,
  } as CSSProperties;
}
