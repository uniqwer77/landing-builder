import type { QuizBlock, QuizLayout, Theme } from '../../../../../core/types';

export type QuizPresetId = 'card' | 'split' | 'dark-split';

export interface QuizPreset {
  id: QuizPresetId;
  label: string;
  layout: QuizLayout;
  theme: Theme;
}

export const QUIZ_PRESETS: QuizPreset[] = [
  { id: 'card', label: 'Карточка', layout: 'card', theme: 'auto' },
  { id: 'split', label: 'Сплит с текстом', layout: 'split', theme: 'auto' },
  { id: 'dark-split', label: 'Тёмный сплит', layout: 'split', theme: 'dark' },
];

export function findQuizPreset(
  block: Pick<QuizBlock, 'layout' | 'theme'>,
): QuizPreset | undefined {
  const theme = block.theme ?? 'auto';
  return QUIZ_PRESETS.find((p) => p.layout === block.layout && p.theme === theme);
}

export function getQuizPresetLabel(
  block: Pick<QuizBlock, 'layout' | 'theme'>,
): string {
  const preset = findQuizPreset(block);
  if (preset) return preset.label;
  const theme = block.theme ?? 'auto';
  const base = block.layout === 'split' ? 'Сплит с текстом' : 'Карточка';
  if (theme === 'dark') return `${base} · тёмный`;
  if (theme === 'light') return `${base} · светлый`;
  return base;
}

export function buildQuizPresetPatch(
  preset: QuizPreset,
): Partial<Omit<QuizBlock, 'id' | 'type'>> {
  return {
    layout: preset.layout,
    theme: preset.theme,
  };
}
