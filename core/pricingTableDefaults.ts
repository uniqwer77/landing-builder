import type {
  PricingTableBlock,
  PricingTablePlan,
  PricingTableRow,
  PricingTableTextId,
} from './types';

export interface PricingTableAccentSwatch {
  id: string;
  label: string;
  hex: string;
}

export const PRICING_TABLE_ACCENT_COLORS: PricingTableAccentSwatch[] = [
  { id: 'orange', label: 'Оранжевый', hex: '#F97316' },
  { id: 'blue', label: 'Синий', hex: '#2563EB' },
  { id: 'green', label: 'Зелёный', hex: '#16A34A' },
  { id: 'purple', label: 'Фиолетовый', hex: '#7C3AED' },
  { id: 'crimson', label: 'Малиновый', hex: '#E11D48' },
  { id: 'teal', label: 'Бирюзовый', hex: '#0D9488' },
];

export const DEFAULT_PRICING_TABLE_CONTENT: Record<PricingTableTextId, string> = {
  title: 'Сравнение тарифов',
  subtitle: 'Выберите формат, который подходит вашей семье',
};

export function createDefaultPricingTablePlans(): PricingTablePlan[] {
  return [
    {
      id: crypto.randomUUID(),
      name: 'Онлайн',
      price: '4 500 ₽',
      period: 'в месяц',
      buttonText: 'Выбрать',
      featured: false,
    },
    {
      id: crypto.randomUUID(),
      name: 'Очно',
      price: '6 900 ₽',
      period: 'в месяц',
      buttonText: 'Выбрать',
      featured: true,
    },
    {
      id: crypto.randomUUID(),
      name: 'Индивидуально',
      price: '11 900 ₽',
      period: 'в месяц',
      buttonText: 'Выбрать',
      featured: false,
    },
  ];
}

export function createDefaultPricingTableRows(): PricingTableRow[] {
  return [
    {
      id: crypto.randomUUID(),
      label: 'Занятий в месяц',
      values: ['4', '4', '4'],
    },
    {
      id: crypto.randomUUID(),
      label: 'Длительность урока',
      values: ['60 мин', '90 мин', '60 мин'],
    },
    {
      id: crypto.randomUUID(),
      label: 'Личный наставник',
      values: ['—', '✓', '✓'],
    },
    {
      id: crypto.randomUUID(),
      label: 'Доступ к платформе 24/7',
      values: ['✓', '✓', '✓'],
    },
    {
      id: crypto.randomUUID(),
      label: 'Сертификат по итогам',
      values: ['✓', '✓', '✓'],
    },
    {
      id: crypto.randomUUID(),
      label: 'Гибкое расписание',
      values: ['—', '—', '✓'],
    },
  ];
}

export function createNewPricingTablePlan(index: number): PricingTablePlan {
  return {
    id: crypto.randomUUID(),
    name: `Тариф ${index + 1}`,
    price: '5 900 ₽',
    period: 'в месяц',
    buttonText: 'Выбрать',
    featured: false,
  };
}

export function createNewPricingTableRow(planCount: number): PricingTableRow {
  return {
    id: crypto.randomUUID(),
    label: 'Новая опция',
    values: Array.from({ length: Math.max(planCount, 1) }, () => '✓'),
  };
}

export function createPricingTable(): PricingTableBlock {
  return {
    id: crypto.randomUUID(),
    type: 'pricingTable',
    variant: 'classic',
    theme: 'dark',
    spacing: 'normal',
    contentWidth: 'normal',
    accentColor: '',
    content: { ...DEFAULT_PRICING_TABLE_CONTENT },
    plans: createDefaultPricingTablePlans(),
    rows: createDefaultPricingTableRows(),
    offsets: {},
    sizes: {},
    hidden: false,
  };
}
