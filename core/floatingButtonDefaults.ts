import type { FloatingButtonBlock, FloatingButtonChannel } from './types';

export interface FloatingButtonAccentOption {
  id: string;
  label: string;
  hex: string;
}

export const FLOATING_BUTTON_ACCENT_COLORS: FloatingButtonAccentOption[] = [
  { id: 'coral', label: 'Коралловый', hex: '#FF6A3D' },
  { id: 'blue', label: 'Синий', hex: '#2A6FDB' },
  { id: 'green', label: 'Зелёный', hex: '#1F8A5B' },
  { id: 'purple', label: 'Фиолетовый', hex: '#7C3AED' },
  { id: 'rose', label: 'Малиновый', hex: '#E11D63' },
  { id: 'teal', label: 'Бирюзовый', hex: '#0EA5A5' },
];

export const FLOATING_BUTTON_DEFAULT_LABELS: Record<FloatingButtonChannel, string> = {
  telegram: 'Написать в Telegram',
  whatsapp: 'Написать в WhatsApp',
  max: 'Написать в MAX',
  phone: 'Позвонить',
};

export const createFloatingButton = (): FloatingButtonBlock => ({
  id: crypto.randomUUID(),
  type: 'floatingButton',
  channel: 'telegram',
  theme: 'dark',
  spacing: 'normal',
  contentWidth: 'normal',
  accentColor: '',
  label: FLOATING_BUTTON_DEFAULT_LABELS.telegram,
  url: '',
  position: 'right',
  iconOnly: false,
  offsets: {},
  sizes: {},
  hidden: false,
});
