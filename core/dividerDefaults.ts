import type { DividerBlock } from './types';

export const DIVIDER_MIN_HEIGHT = 16;
export const DIVIDER_MAX_HEIGHT = 200;
export const DIVIDER_DEFAULT_HEIGHT = 64;
export const DIVIDER_DEFAULT_COLOR = '#e5e5ea';
export const DIVIDER_ACCENT_COLOR = '#7c3aed';

export function clampDividerHeight(value: unknown, fallback = DIVIDER_DEFAULT_HEIGHT): number {
  const num = typeof value === 'number' ? value : Number(value);
  if (!Number.isFinite(num)) return fallback;
  return Math.round(Math.min(DIVIDER_MAX_HEIGHT, Math.max(DIVIDER_MIN_HEIGHT, num)));
}

export function createDivider(): DividerBlock {
  return {
    id: crypto.randomUUID(),
    type: 'divider',
    theme: 'dark',
    height: DIVIDER_DEFAULT_HEIGHT,
    showLine: true,
    lineStyle: 'solid',
    color: DIVIDER_DEFAULT_COLOR,
    width: 'normal',
    hidden: false,
  };
}
