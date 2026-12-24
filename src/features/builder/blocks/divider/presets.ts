import {
  DIVIDER_ACCENT_COLOR,
  DIVIDER_DEFAULT_COLOR,
} from '../../../../../core/dividerDefaults';
import type { DividerBlock, DividerLineStyle } from '../../../../../core/types';

export interface DividerPreset {
  id: string;
  label: string;
  showLine: boolean;
  lineStyle?: DividerLineStyle;
  color?: string;
}

export const DIVIDER_PRESETS: DividerPreset[] = [
  {
    id: 'solid',
    label: 'Линия',
    showLine: true,
    lineStyle: 'solid',
    color: DIVIDER_DEFAULT_COLOR,
  },
  {
    id: 'dashed',
    label: 'Пунктир',
    showLine: true,
    lineStyle: 'dashed',
    color: DIVIDER_DEFAULT_COLOR,
  },
  {
    id: 'dots',
    label: 'Точки',
    showLine: true,
    lineStyle: 'dots',
    color: DIVIDER_DEFAULT_COLOR,
  },
  {
    id: 'accent',
    label: 'Акцент',
    showLine: true,
    lineStyle: 'accent',
    color: DIVIDER_ACCENT_COLOR,
  },
  {
    id: 'spacer',
    label: 'Пустой отступ',
    showLine: false,
  },
];

export function findDividerPreset(block: DividerBlock): DividerPreset {
  if (!block.showLine) {
    return DIVIDER_PRESETS[DIVIDER_PRESETS.length - 1];
  }
  return (
    DIVIDER_PRESETS.find((p) => p.showLine && p.lineStyle === block.lineStyle) ??
    DIVIDER_PRESETS[0]
  );
}

export function getDividerPresetLabel(block: DividerBlock): string {
  return findDividerPreset(block).label;
}

export function buildDividerPresetPatch(preset: DividerPreset): Partial<DividerBlock> {
  if (!preset.showLine) {
    return { showLine: false };
  }
  return {
    showLine: true,
    lineStyle: preset.lineStyle ?? 'solid',
    ...(preset.color ? { color: preset.color } : {}),
  };
}
