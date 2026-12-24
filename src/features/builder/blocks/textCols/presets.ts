import type {
  TextColsAlign,
  TextColsBlock,
  TextColsMode,
  TextColsQuoteSize,
} from '../../../../../core/types';

export type TextColsPresetId = 'cols' | 'numbered' | 'quoteLeft' | 'quoteCenter';

export interface TextColsPreset {
  id: TextColsPresetId;
  label: string;
  mode: TextColsMode;
  numbered?: boolean;
  quoteAlign?: TextColsAlign;
  quoteSize?: TextColsQuoteSize;
}

export const TEXT_COLS_PRESETS: TextColsPreset[] = [
  { id: 'cols', label: 'Колонки', mode: 'cols', numbered: false },
  { id: 'numbered', label: 'Нумерованные', mode: 'cols', numbered: true },
  {
    id: 'quoteLeft',
    label: 'Цитата слева',
    mode: 'quote',
    quoteAlign: 'left',
    quoteSize: 'md',
  },
  {
    id: 'quoteCenter',
    label: 'Цитата по центру',
    mode: 'quote',
    quoteAlign: 'center',
    quoteSize: 'lg',
  },
];

export function findTextColsPreset(
  block: Pick<TextColsBlock, 'mode' | 'numbered' | 'quoteAlign'>,
): TextColsPreset {
  if (block.mode === 'quote') {
    return block.quoteAlign === 'center' ? TEXT_COLS_PRESETS[3] : TEXT_COLS_PRESETS[2];
  }
  return block.numbered ? TEXT_COLS_PRESETS[1] : TEXT_COLS_PRESETS[0];
}

export function getTextColsPresetLabel(
  block: Pick<TextColsBlock, 'mode' | 'numbered' | 'quoteAlign'>,
): string {
  return findTextColsPreset(block).label;
}

export function buildTextColsPresetPatch(
  preset: TextColsPreset,
): Partial<Omit<TextColsBlock, 'id' | 'type'>> {
  if (preset.mode === 'quote') {
    return {
      mode: 'quote',
      quoteAlign: preset.quoteAlign ?? 'left',
      quoteSize: preset.quoteSize ?? 'md',
    };
  }
  return {
    mode: 'cols',
    numbered: preset.numbered ?? false,
  };
}
