import type { CalculatorBlock, CalculatorDiscount } from './types';

export interface CalculatorAccentOption {
  id: string;
  label: string;
  hex: string;
}

export const CALCULATOR_ACCENT_COLORS: CalculatorAccentOption[] = [
  { id: 'coral', label: 'Коралловый', hex: '#FF6A3D' },
  { id: 'blue', label: 'Синий', hex: '#2A6FDB' },
  { id: 'green', label: 'Зелёный', hex: '#1F8A5B' },
  { id: 'purple', label: 'Фиолетовый', hex: '#7C3AED' },
  { id: 'rose', label: 'Малиновый', hex: '#E11D63' },
  { id: 'teal', label: 'Бирюзовый', hex: '#0EA5A5' },
];

export interface CalculatorCalculation {
  count: number;
  min: number;
  max: number;
  step: number;
  percentFill: number;
  baseTotal: number;
  total: number;
  perUnit: number;
  discountPercent: number;
  activeDiscountId: string | null;
}

export function normalizeCalculatorRange(
  minRaw: number,
  maxRaw: number,
  stepRaw: number,
  valueRaw: number,
): { min: number; max: number; step: number; value: number } {
  const min = Number.isFinite(minRaw) ? Math.max(0, Math.round(minRaw)) : 4;
  const maxCandidate = Number.isFinite(maxRaw) ? Math.round(maxRaw) : 48;
  const max = Math.max(min + 1, maxCandidate);
  const step = Number.isFinite(stepRaw) && stepRaw > 0 ? Math.max(1, Math.round(stepRaw)) : 1;
  const valCandidate = Number.isFinite(valueRaw) ? Math.round(valueRaw) : min;
  const clamped = Math.min(max, Math.max(min, valCandidate));
  return { min, max, step, value: clamped };
}

export function calculatePackagePrice(
  countRaw: number,
  minRaw: number,
  maxRaw: number,
  stepRaw: number,
  pricePerUnitRaw: number,
  discounts: CalculatorDiscount[],
): CalculatorCalculation {
  const { min, max, step, value: count } = normalizeCalculatorRange(
    minRaw,
    maxRaw,
    stepRaw,
    countRaw,
  );
  const pricePerUnit =
    Number.isFinite(pricePerUnitRaw) && pricePerUnitRaw >= 0 ? pricePerUnitRaw : 0;

  let activeDiscount: CalculatorDiscount | null = null;
  for (const tier of discounts) {
    if (!Number.isFinite(tier.from) || !Number.isFinite(tier.percent)) continue;
    if (tier.percent <= 0) continue;
    if (count >= tier.from) {
      if (
        !activeDiscount ||
        tier.percent > activeDiscount.percent ||
        (tier.percent === activeDiscount.percent && tier.from > activeDiscount.from)
      ) {
        activeDiscount = tier;
      }
    }
  }

  const discountPercent = activeDiscount
    ? Math.min(99, Math.max(0, Math.round(activeDiscount.percent)))
    : 0;
  const baseTotal = Math.round(count * pricePerUnit);
  const total = Math.round(baseTotal * (1 - discountPercent / 100));
  const perUnit = count > 0 ? Math.round(total / count) : Math.round(pricePerUnit);
  const percentFill = max > min ? ((count - min) / (max - min)) * 100 : 0;

  return {
    count,
    min,
    max,
    step,
    percentFill,
    baseTotal,
    total,
    perUnit,
    discountPercent,
    activeDiscountId: activeDiscount?.id ?? null,
  };
}

export function formatRubles(amount: number): string {
  const rounded = Math.round(Number.isFinite(amount) ? amount : 0);
  return `${String(rounded).replace(/\B(?=(\d{3})+(?!\d))/g, '\u00a0')}\u00a0₽`;
}

export function getPerUnitLabel(unit: string): string {
  const cleaned = unit.trim().toLowerCase();
  if (!cleaned || cleaned.startsWith('занят')) return 'за занятие';
  if (cleaned.startsWith('час')) return 'за час';
  if (cleaned.startsWith('урок')) return 'за урок';
  if (cleaned.startsWith('месяц')) return 'за месяц';
  if (cleaned.startsWith('модул')) return 'за модуль';
  return `за 1 ${unit.trim()}`;
}

export const createDefaultCalculatorDiscounts = (): CalculatorDiscount[] => [
  { id: 'cl-d-1', from: 16, percent: 10 },
  { id: 'cl-d-2', from: 32, percent: 20 },
];

export const createNewCalculatorDiscount = (
  existing: CalculatorDiscount[],
): CalculatorDiscount => {
  const maxFrom = existing.reduce((acc, d) => Math.max(acc, d.from), 0);
  const maxPercent = existing.reduce((acc, d) => Math.max(acc, d.percent), 0);
  return {
    id: `cl-d-${crypto.randomUUID().slice(0, 8)}`,
    from: maxFrom > 0 ? maxFrom + 16 : 16,
    percent: Math.min(90, maxPercent > 0 ? maxPercent + 5 : 10),
  };
};

export const createCalculator = (): CalculatorBlock => ({
  id: crypto.randomUUID(),
  type: 'calculator',
  layout: 'card',
  theme: 'dark',
  spacing: 'normal',
  contentWidth: 'normal',
  accentColor: '',
  unit: 'занятий',
  min: 4,
  max: 48,
  step: 4,
  defaultValue: 16,
  pricePerUnit: 1400,
  discounts: createDefaultCalculatorDiscounts(),
  content: {
    title: '<p>Рассчитайте стоимость</p>',
    subtitle: '<p>Чем больше занятий в пакете — тем ниже цена за урок</p>',
    sliderLabel: '<p>Количество занятий</p>',
    resultLabel: '<p>Стоимость пакета</p>',
    buttonText: '<p>Оставить заявку</p>',
  },
  offsets: {},
  sizes: {},
  hidden: false,
});
