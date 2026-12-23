import type { TabsBlock, TabsLayout } from '../../../../../core/types';

export type TabsPresetId = TabsLayout;

export interface TabsPreset {
  id: TabsPresetId;
  label: string;
  layout: TabsLayout;
}

export const TABS_PRESETS: TabsPreset[] = [
  { id: 'top', label: 'Табы сверху', layout: 'top' },
  { id: 'side', label: 'Табы слева', layout: 'side' },
  { id: 'pills', label: 'Пилюли', layout: 'pills' },
];

export function findTabsPreset(
  block: Pick<TabsBlock, 'layout'>,
): TabsPreset | undefined {
  return TABS_PRESETS.find((p) => p.layout === block.layout);
}

export function getTabsPresetLabel(
  block: Pick<TabsBlock, 'layout'>,
): string {
  return findTabsPreset(block)?.label ?? 'Табы сверху';
}

export function buildTabsPresetPatch(
  preset: TabsPreset,
): Partial<Omit<TabsBlock, 'id' | 'type'>> {
  return {
    layout: preset.layout,
  };
}
