import type { QuizBlock, QuizLayout } from '../../../../../core/types';

export type QuizPresetId = 'card' | 'split';

export interface QuizPreset {
  id: QuizPresetId;
  label: string;
  layout: QuizLayout;
}

export const QUIZ_PRESETS: QuizPreset[] = [
  { id: 'card', label: 'Карточка', layout: 'card' },
  { id: 'split', label: 'Сплит с текстом', layout: 'split' },
];

export function findQuizPreset(
  block: Pick<QuizBlock, 'layout'>,
): QuizPreset | undefined {
  return QUIZ_PRESETS.find((p) => p.layout === block.layout);
}

export function getQuizPresetLabel(
  block: Pick<QuizBlock, 'layout'>,
): string {
  const preset = findQuizPreset(block);
  if (preset) return preset.label;
  return block.layout === 'split' ? 'Сплит с текстом' : 'Карточка';
}

export function buildQuizPresetPatch(
  preset: QuizPreset,
): Partial<Omit<QuizBlock, 'id' | 'type'>> {
  return {
    layout: preset.layout,
  };
}
