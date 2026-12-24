import type { ContactsBlock, ContactsLayout, Theme } from '../../../../../core/types';

export interface ContactsPreset {
  id: string;
  label: string;
  layout: ContactsLayout;
  theme?: Theme;
}

export const CONTACTS_PRESETS: ContactsPreset[] = [
  { id: 'cards-dark', label: 'Карточки · тёмный', layout: 'cards', theme: 'dark' },
  { id: 'cards-light', label: 'Карточки · светлый', layout: 'cards', theme: 'light' },
  { id: 'bar', label: 'Полоска', layout: 'bar' },
  { id: 'inline', label: 'В строку', layout: 'inline', theme: 'light' },
  { id: 'buttons', label: 'Кнопки', layout: 'buttons', theme: 'dark' },
];

export const findContactsPreset = (block: ContactsBlock): ContactsPreset | undefined => {
  if (block.layout === 'cards') {
    if (block.theme === 'light') {
      return CONTACTS_PRESETS.find((p) => p.id === 'cards-light');
    }
    if (block.theme === 'dark') {
      return CONTACTS_PRESETS.find((p) => p.id === 'cards-dark');
    }
    return undefined;
  }
  return CONTACTS_PRESETS.find((p) => p.layout === block.layout);
};

export const getContactsPresetLabel = (block: ContactsBlock): string => {
  const preset = findContactsPreset(block);
  if (preset) return preset.label;
  if (block.layout === 'cards') return 'Карточки';
  if (block.layout === 'bar') return 'Полоска';
  if (block.layout === 'inline') return 'В строку';
  return 'Кнопки';
};

export function buildContactsPresetPatch(
  preset: ContactsPreset,
): Partial<Omit<ContactsBlock, 'id' | 'type'>> {
  return {
    layout: preset.layout,
    ...(preset.theme ? { theme: preset.theme } : {}),
  };
}
