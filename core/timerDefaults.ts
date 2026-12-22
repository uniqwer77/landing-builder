import type { TimerBlock } from './types';

function pad2(n: number): string {
  return String(Math.max(0, Math.floor(n))).padStart(2, '0');
}

/** Возвращает локальную дату-время в формате `YYYY-MM-DDTHH:mm` на `daysAhead` дней вперёд. */
export function createDefaultTimerTargetDate(daysAhead = 9): string {
  const target = new Date(Date.now() + daysAhead * 24 * 60 * 60 * 1000);
  const yyyy = target.getFullYear();
  const mm = pad2(target.getMonth() + 1);
  const dd = pad2(target.getDate());
  const hh = pad2(target.getHours());
  const min = pad2(target.getMinutes());
  return `${yyyy}-${mm}-${dd}T${hh}:${min}`;
}

export function pluralizeRu(n: number, forms: readonly [string, string, string]): string {
  const abs = Math.abs(Math.floor(n)) % 100;
  const last = abs % 10;
  if (abs > 10 && abs < 20) return forms[2];
  if (last > 1 && last < 5) return forms[1];
  if (last === 1) return forms[0];
  return forms[2];
}

export interface TimerCountdownParts {
  expired: boolean;
  days: number;
  hours: number;
  totalHours: number;
  minutes: number;
  seconds: number;
}

export function computeTimerParts(targetDate: string, nowMs = Date.now()): TimerCountdownParts {
  const parsed = Date.parse(targetDate);
  if (!Number.isFinite(parsed)) {
    return { expired: false, days: 0, hours: 0, totalHours: 0, minutes: 0, seconds: 0 };
  }
  const diff = parsed - nowMs;
  if (diff <= 0) {
    return { expired: true, days: 0, hours: 0, totalHours: 0, minutes: 0, seconds: 0 };
  }
  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const totalHours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  return { expired: false, days, hours, totalHours, minutes, seconds };
}

export const createTimer = (): TimerBlock => ({
  id: crypto.randomUUID(),
  type: 'timer',
  theme: 'dark',
  spacing: 'normal',
  targetDate: createDefaultTimerTargetDate(9),
  showDays: true,
  content: {
    title: '<p>До старта потока осталось</p>',
    subtitle: '<p>Успейте записаться по текущей цене</p>',
    buttonText: '<p>Занять место</p>',
    expiredText: '<p>Набор закрыт — оставьте заявку на следующий поток</p>',
  },
  offsets: {},
  sizes: {},
  hidden: false,
});
