import type { PopupBlock } from './types';

export const POPUP_MIN_DELAY = 1;
export const POPUP_MAX_DELAY = 60;
export const POPUP_DEFAULT_DELAY = 5;

export function clampPopupDelay(value: unknown, fallback = POPUP_DEFAULT_DELAY): number {
  const num = typeof value === 'number' ? value : Number(value);
  if (!Number.isFinite(num)) return fallback;
  return Math.min(POPUP_MAX_DELAY, Math.max(POPUP_MIN_DELAY, Math.round(num)));
}

export function createPopup(): PopupBlock {
  return {
    id: crypto.randomUUID(),
    type: 'popup',
    variant: 'light',
    theme: 'dark',
    trigger: 'timer',
    delaySec: POPUP_DEFAULT_DELAY,
    placeholder: 'Телефон',
    image: '',
    content: {
      title: 'Запишитесь на бесплатный урок',
      text: 'Оставьте телефон — перезвоним за 15 минут и подберём удобное время.',
      buttonText: 'Записаться',
      note: 'Нажимая кнопку, вы соглашаетесь с политикой конфиденциальности',
    },
    hidden: false,
  };
}
