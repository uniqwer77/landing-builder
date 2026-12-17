import type { LeadFormBlock, LeadFormLayout, LeadFormTheme } from '../../../../../core/types';

export interface LeadFormPreset {
  id: string;
  label: string;
  layout: LeadFormLayout;
  theme: LeadFormTheme;
  showPerks: boolean;
  defaultEyebrow: string;
}

export const LEAD_FORM_PRESETS: LeadFormPreset[] = [
  {
    id: 'split-dark',
    label: 'Сплит · тёмный',
    layout: 'split',
    theme: 'dark',
    showPerks: true,
    defaultEyebrow: '<p>Бесплатная консультация</p>',
  },
  {
    id: 'split-light',
    label: 'Сплит · светлый',
    layout: 'split',
    theme: 'light',
    showPerks: true,
    defaultEyebrow: '<p>Бесплатная консультация</p>',
  },
  {
    id: 'card-accent',
    label: 'Карточка · акцент',
    layout: 'card',
    theme: 'accent',
    showPerks: false,
    defaultEyebrow: '<p>Заявка на курс</p>',
  },
  {
    id: 'card-light',
    label: 'Карточка · светлая',
    layout: 'card',
    theme: 'light',
    showPerks: false,
    defaultEyebrow: '<p>Заявка на курс</p>',
  },
];

const DEFAULT_EYEBROWS = new Set(LEAD_FORM_PRESETS.map((p) => p.defaultEyebrow));

export const findLeadFormPreset = (
  b: Pick<LeadFormBlock, 'layout' | 'theme'>,
): LeadFormPreset =>
  LEAD_FORM_PRESETS.find((p) => p.layout === b.layout && p.theme === b.theme) ??
  LEAD_FORM_PRESETS[0];

export function buildLeadFormPresetPatch(
  block: LeadFormBlock,
  preset: LeadFormPreset,
): Partial<Omit<LeadFormBlock, 'id' | 'type'>> {
  const shouldSyncEyebrow = DEFAULT_EYEBROWS.has(block.content.eyebrow.trim());
  return {
    layout: preset.layout,
    theme: preset.theme,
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
