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

const LAYOUT_FALLBACK_LABELS: Record<LeadFormLayout, string> = {
  split: 'Сплит',
  card: 'Карточка',
};

export const findLeadFormPreset = (
  b: Pick<LeadFormBlock, 'layout' | 'theme'>,
): LeadFormPreset | undefined =>
  LEAD_FORM_PRESETS.find((p) => p.layout === b.layout && p.theme === b.theme);

export function getLeadFormPresetLabel(b: Pick<LeadFormBlock, 'layout' | 'theme'>): string {
  const preset = findLeadFormPreset(b);
  if (preset) return preset.label;
  const base = LAYOUT_FALLBACK_LABELS[b.layout];
  if (b.theme === 'dark') return `${base} · тёмный`;
  if (b.theme === 'light') return `${base} · светлый`;
  if (b.theme === 'accent') return `${base} · акцент`;
  return base;
}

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
