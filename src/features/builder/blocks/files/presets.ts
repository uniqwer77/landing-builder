import type { FilesBlock, FilesLayout } from '../../../../../core/types';

export interface FilesPreset {
  id: string;
  label: string;
  layout: FilesLayout;
}

export const FILES_PRESETS: FilesPreset[] = [
  { id: 'list', label: 'Список', layout: 'list' },
  { id: 'cards', label: 'Карточки', layout: 'cards' },
];

export function findFilesPreset(block: FilesBlock): FilesPreset | undefined {
  return FILES_PRESETS.find((p) => p.layout === block.layout);
}

export function getFilesPresetLabel(block: FilesBlock): string {
  return findFilesPreset(block)?.label ?? 'Список';
}

export function buildFilesPresetPatch(preset: FilesPreset): Partial<FilesBlock> {
  return {
    layout: preset.layout,
  };
}
