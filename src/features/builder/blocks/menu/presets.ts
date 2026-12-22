import type { MenuAlign, MenuBlock, MenuTheme } from '../../../../../core/types';
import type { BlockPatch } from '../../store/builderStore';

export interface MenuPreset {
  id: 'light' | 'dark' | 'accent' | 'center';
  label: string;
  theme: MenuTheme;
  align: MenuAlign;
  bordered: boolean;
}

export const MENU_PRESETS: MenuPreset[] = [
  { id: 'light', label: 'Светлое', theme: 'light', align: 'left', bordered: true },
  { id: 'dark', label: 'Тёмное', theme: 'dark', align: 'left', bordered: false },
  { id: 'accent', label: 'Акцент', theme: 'accent', align: 'left', bordered: false },
  { id: 'center', label: 'По центру', theme: 'light', align: 'center', bordered: true },
];

export function findMenuPreset(
  block: Pick<MenuBlock, 'theme' | 'align' | 'bordered'>,
): MenuPreset | undefined {
  if (block.theme === 'light' && block.align === 'center') {
    return MENU_PRESETS[3];
  }
  if (block.theme === 'light' && block.align === 'left') {
    return MENU_PRESETS[0];
  }
  if (block.theme === 'dark' && block.align === 'left') {
    return MENU_PRESETS[1];
  }
  if (block.theme === 'accent' && block.align === 'left') {
    return MENU_PRESETS[2];
  }
  return undefined;
}

export function getMenuPresetLabel(
  block: Pick<MenuBlock, 'theme' | 'align' | 'bordered'>,
): string {
  const matched = findMenuPreset(block);
  if (matched) return matched.label;
  if (block.align === 'center') return 'По центру';
  if (block.theme === 'dark') return 'Тёмное';
  if (block.theme === 'accent') return 'Акцент';
  if (block.theme === 'light') return 'Светлое';
  return 'Стиль сайта';
}

export function buildMenuPresetPatch(preset: MenuPreset): BlockPatch {
  return {
    theme: preset.theme,
    align: preset.align,
    bordered: preset.bordered,
  };
}
