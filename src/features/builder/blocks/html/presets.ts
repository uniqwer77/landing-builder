import type { HtmlBlock } from '../../../../../core/types';

export interface HtmlPreset {
  id: 'container' | 'fullWidth';
  label: string;
  fullWidth: boolean;
}

export const HTML_PRESETS: HtmlPreset[] = [
  { id: 'container', label: 'В контейнере', fullWidth: false },
  { id: 'fullWidth', label: 'На всю ширину', fullWidth: true },
];

export function findHtmlPreset(block: HtmlBlock): HtmlPreset {
  return HTML_PRESETS.find((p) => p.fullWidth === block.fullWidth) ?? HTML_PRESETS[0];
}

export function getHtmlPresetLabel(block: HtmlBlock): string {
  return findHtmlPreset(block).label;
}

export function buildHtmlPresetPatch(preset: HtmlPreset): Partial<HtmlBlock> {
  return {
    fullWidth: preset.fullWidth,
  };
}
