import type { LeadFormBlock, LeadFormLayout } from '../../../../../core/types';

export interface LeadFormPreset {
  id: string;
  label: string;
  layout: LeadFormLayout;
  showPerks: boolean;
  defaultEyebrow: string;
}

export const LEAD_FORM_PRESETS: LeadFormPreset[] = [
  {
    id: 'split',
    label: 'Сплит',
    layout: 'split',
    showPerks: true,
    defaultEyebrow: '<p>Бесплатная консультация</p>',
  },
  {
    id: 'card',
    label: 'Карточка',
    layout: 'card',
    showPerks: false,
    defaultEyebrow: '<p>Заявка на курс</p>',
  },
];

const DEFAULT_EYEBROWS = new Set(LEAD_FORM_PRESETS.map((p) => p.defaultEyebrow));

export const findLeadFormPreset = (
  b: Pick<LeadFormBlock, 'layout'>,
): LeadFormPreset =>
  LEAD_FORM_PRESETS.find((p) => p.layout === b.layout) ?? LEAD_FORM_PRESETS[0];

export function getLeadFormPresetLabel(b: Pick<LeadFormBlock, 'layout'>): string {
  return findLeadFormPreset(b).label;
}

export function buildLeadFormPresetPatch(
  block: LeadFormBlock,
  preset: LeadFormPreset,
): Partial<Omit<LeadFormBlock, 'id' | 'type'>> {
  const shouldSyncEyebrow = DEFAULT_EYEBROWS.has(block.content.eyebrow.trim());
  return {
    layout: preset.layout,
    showPerks: preset.showPerks,
    ...(shouldSyncEyebrow
      ? {
          content: {
            ...block.content,
            eyebrow: preset.defaultEyebrow,
          },
        }
      : {}),
  };
}
