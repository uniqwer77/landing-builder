import type { ContactsBlock, ContactsLayout } from '../../../../../core/types';

export interface ContactsPreset {
  id: ContactsLayout;
  label: string;
  layout: ContactsLayout;
}

export const CONTACTS_PRESETS: ContactsPreset[] = [
  { id: 'cards', label: 'Карточки', layout: 'cards' },
  { id: 'bar', label: 'Полоска', layout: 'bar' },
  { id: 'inline', label: 'В строку', layout: 'inline' },
  { id: 'buttons', label: 'Кнопки', layout: 'buttons' },
];

export const findContactsPreset = (block: ContactsBlock): ContactsPreset =>
  CONTACTS_PRESETS.find((p) => p.layout === block.layout) ?? CONTACTS_PRESETS[0];

export const getContactsPresetLabel = (block: ContactsBlock): string =>
  findContactsPreset(block).label;

export function buildContactsPresetPatch(
  preset: ContactsPreset,
): Partial<Omit<ContactsBlock, 'id' | 'type'>> {
  return {
    layout: preset.layout,
  };
}
