import type {
  FloatingButtonBlock,
  FloatingButtonChannel,
} from '../../../../../core/types';
import { FLOATING_BUTTON_DEFAULT_LABELS } from '../../../../../core/floatingButtonDefaults';

export type FloatingButtonPresetId = 'telegram' | 'whatsapp' | 'max' | 'phoneRound';

export interface FloatingButtonPreset {
  id: FloatingButtonPresetId;
  label: string;
  channel: FloatingButtonChannel;
  iconOnly: boolean;
  defaultLabel: string;
}

export const FLOATING_BUTTON_PRESETS: FloatingButtonPreset[] = [
  {
    id: 'telegram',
    label: 'Telegram',
    channel: 'telegram',
    iconOnly: false,
    defaultLabel: FLOATING_BUTTON_DEFAULT_LABELS.telegram,
  },
  {
    id: 'whatsapp',
    label: 'WhatsApp',
    channel: 'whatsapp',
    iconOnly: false,
    defaultLabel: FLOATING_BUTTON_DEFAULT_LABELS.whatsapp,
  },
  {
    id: 'max',
    label: 'MAX',
    channel: 'max',
    iconOnly: false,
    defaultLabel: FLOATING_BUTTON_DEFAULT_LABELS.max,
  },
  {
    id: 'phoneRound',
    label: 'Звонок · круглая',
    channel: 'phone',
    iconOnly: true,
    defaultLabel: FLOATING_BUTTON_DEFAULT_LABELS.phone,
  },
];

export function findFloatingButtonPreset(
  block: Pick<FloatingButtonBlock, 'channel' | 'iconOnly'>,
): FloatingButtonPreset | undefined {
  if (block.channel === 'phone') {
    return FLOATING_BUTTON_PRESETS.find((p) => p.id === 'phoneRound');
  }
  return FLOATING_BUTTON_PRESETS.find(
    (p) => p.channel === block.channel && p.iconOnly === block.iconOnly,
  ) ?? FLOATING_BUTTON_PRESETS.find((p) => p.channel === block.channel);
}

export function getFloatingButtonPresetLabel(
  block: Pick<FloatingButtonBlock, 'channel' | 'iconOnly'>,
): string {
  const preset = findFloatingButtonPreset(block);
  if (preset) return preset.label;
  switch (block.channel) {
    case 'whatsapp':
      return 'WhatsApp';
    case 'max':
      return 'MAX';
    case 'phone':
      return 'Звонок · круглая';
    case 'telegram':
    default:
      return 'Telegram';
  }
}

export function buildFloatingButtonPresetPatch(
  preset: FloatingButtonPreset,
): Partial<Omit<FloatingButtonBlock, 'id' | 'type'>> {
  return {
    channel: preset.channel,
    iconOnly: preset.iconOnly,
    label: preset.defaultLabel,
  };
}
