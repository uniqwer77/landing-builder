import type { AuthorBlock, AuthorLayout, Theme } from '../../../../../core/types';

export type AuthorPresetId = 'left' | 'right' | 'center' | 'dark';

export interface AuthorPreset {
  id: AuthorPresetId;
  label: string;
  layout: AuthorLayout;
  theme: Theme;
}

export const AUTHOR_PRESETS: AuthorPreset[] = [
  { id: 'left', label: 'Фото слева', layout: 'left', theme: 'auto' },
  { id: 'right', label: 'Фото справа', layout: 'right', theme: 'auto' },
  { id: 'center', label: 'По центру', layout: 'center', theme: 'auto' },
  { id: 'dark', label: 'Тёмный', layout: 'left', theme: 'dark' },
];

export function findAuthorPreset(
  block: Pick<AuthorBlock, 'layout' | 'theme'>,
): AuthorPreset | undefined {
  const theme = block.theme ?? 'auto';
  return AUTHOR_PRESETS.find((p) => p.layout === block.layout && p.theme === theme);
}

export function getAuthorPresetLabel(
  block: Pick<AuthorBlock, 'layout' | 'theme'>,
): string {
  const preset = findAuthorPreset(block);
  if (preset) return preset.label;
  const theme = block.theme ?? 'auto';
  const base =
    block.layout === 'right'
      ? 'Фото справа'
      : block.layout === 'center'
        ? 'По центру'
        : 'Фото слева';
  if (theme === 'dark') return `${base} · тёмный`;
  if (theme === 'light') return `${base} · светлый`;
  return base;
}

export function buildAuthorPresetPatch(
  preset: AuthorPreset,
): Partial<Omit<AuthorBlock, 'id' | 'type'>> {
  return {
    layout: preset.layout,
    theme: preset.theme,
  };
}
