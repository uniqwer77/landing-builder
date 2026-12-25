import type { AuthorBlock, AuthorLayout } from '../../../../../core/types';

export type AuthorPresetId = 'left' | 'right' | 'center';

export interface AuthorPreset {
  id: AuthorPresetId;
  label: string;
  layout: AuthorLayout;
}

export const AUTHOR_PRESETS: AuthorPreset[] = [
  { id: 'left', label: 'Фото слева', layout: 'left' },
  { id: 'right', label: 'Фото справа', layout: 'right' },
  { id: 'center', label: 'По центру', layout: 'center' },
];

const LAYOUT_FALLBACK_LABELS: Record<AuthorLayout, string> = {
  left: 'Фото слева',
  right: 'Фото справа',
  center: 'По центру',
};

export function findAuthorPreset(
  block: Pick<AuthorBlock, 'layout'>,
): AuthorPreset | undefined {
  return AUTHOR_PRESETS.find((p) => p.layout === block.layout);
}

export function getAuthorPresetLabel(
  block: Pick<AuthorBlock, 'layout'>,
): string {
  return findAuthorPreset(block)?.label ?? LAYOUT_FALLBACK_LABELS[block.layout];
}

export function buildAuthorPresetPatch(
  preset: AuthorPreset,
): Partial<Omit<AuthorBlock, 'id' | 'type'>> {
  return {
    layout: preset.layout,
  };
}
