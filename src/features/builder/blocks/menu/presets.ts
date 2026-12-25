import type { MenuBlock, MenuTheme } from '../../../../../core/types';
import type { BlockPatch } from '../../store/builderStore';

export interface MenuPreset {
  id: 'light' | 'dark' | 'accent';
  label: string;
  theme: MenuTheme;
  bordered: boolean;
}

export const MENU_PRESETS: MenuPreset[] = [
  { id: 'light', label: 'Светлое', theme: 'light', bordered: true },
  { id: 'dark', label: 'Тёмное', theme: 'dark', bordered: false },
  { id: 'accent', label: 'Акцент', theme: 'accent', bordered: false },
];

export function findMenuPreset(
  block: Pick<MenuBlock, 'theme'>,
): MenuPreset | undefined {
  return MENU_PRESETS.find((preset) => preset.theme === block.theme);
}

export function getMenuPresetLabel(
  block: Pick<MenuBlock, 'theme'>,
): string {
  const matched = findMenuPreset(block);
  if (matched) return matched.label;
  return 'Стиль сайта';
}

export function buildMenuPresetPatch(preset: MenuPreset): BlockPatch {
  return {
    theme: preset.theme,
    bordered: preset.bordered,
  };
}
