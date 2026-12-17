import type { LeadFormConsent, LeadFormField, LeadFormFieldType } from './types';

export function extractDigits(value: string): string {
  return value.replace(/\D/g, '');
}

export function formatRussianPhone(raw: string): string {
  const digits = extractDigits(raw);
  if (!digits) return '';

  let normalized = digits;
  if (normalized[0] === '8') {
    normalized = `7${normalized.slice(1)}`;
  } else if (normalized[0] !== '7') {
    normalized = `7${normalized}`;
  }

  normalized = normalized.slice(0, 11);
  const tail = normalized.slice(1);

  if (tail.length === 0) return '+7';
  if (tail.length <= 3) return `+7 (${tail}`;
  if (tail.length <= 6) return `+7 (${tail.slice(0, 3)}) ${tail.slice(3)}`;
  if (tail.length <= 8) return `+7 (${tail.slice(0, 3)}) ${tail.slice(3, 6)}-${tail.slice(6)}`;
  return `+7 (${tail.slice(0, 3)}) ${tail.slice(3, 6)}-${tail.slice(6, 8)}-${tail.slice(8, 10)}`;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateLeadFieldValue(
  type: LeadFormFieldType,
  required: boolean,
  rawValue: string,
): string | null {
  const trimmed = rawValue.trim();

  if (!trimmed || (type === 'phone' && trimmed === '+7')) {
    if (!required) return null;
    if (type === 'name') return 'Пожалуйста, укажите ваше имя';
    if (type === 'phone') return 'Пожалуйста, укажите номер телефона';
    if (type === 'email') return 'Пожалуйста, укажите email';
    return 'Заполните обязательное поле';
  }

  if (type === 'phone') {
    const digits = extractDigits(trimmed);
    if (digits.length < 11) {
      return 'Введите полный номер телефона (+7 и 10 цифр)';
    }
  }

  if (type === 'email' && !EMAIL_RE.test(trimmed)) {
    return 'Введите корректный адрес электронной почты';
  }

  return null;
}

export function validateLeadFormSubmission(
  fields: LeadFormField[],
  consents: LeadFormConsent[],
  values: Record<string, string>,
  checkedConsents: Record<string, boolean>,
): {
  valid: boolean;
  fieldErrors: Record<string, string>;
  consentErrors: Record<string, string>;
} {
  const fieldErrors: Record<string, string> = {};
  const consentErrors: Record<string, string> = {};

  for (const field of fields) {
    if (!field.enabled) continue;
    const err = validateLeadFieldValue(field.type, field.required, values[field.id] ?? '');
    if (err) {
      fieldErrors[field.id] = err;
    }
  }

  for (const consent of consents) {
    if (!consent.enabled) continue;
    if (consent.required && !checkedConsents[consent.id]) {
      consentErrors[consent.id] = 'Необходимо подтвердить согласие';
    }
  }

  return {
    valid: Object.keys(fieldErrors).length === 0 && Object.keys(consentErrors).length === 0,
    fieldErrors,
    consentErrors,
  };
}

/**
 * Автономный клиентский скрипт для собранной HTML-страницы лендинга (`assembleLanding.tsx`).
 * Обеспечивает маску телефона, валидацию полей и согласий, отправку и экран успеха без React.
 */
export const LEAD_FORM_INLINE_SCRIPT = `
(function () {
  function extractDigits(v) {
    return String(v || '').replace(/\\D/g, '');
  }

  function formatPhone(raw) {
    var digits = extractDigits(raw);
    if (!digits) return '';
    var norm = digits;
    if (norm.charAt(0) === '8') norm = '7' + norm.slice(1);
    else if (norm.charAt(0) !== '7') norm = '7' + norm;
    norm = norm.slice(0, 11);
    var tail = norm.slice(1);
    if (!tail.length) return '+7';
    if (tail.length <= 3) return '+7 (' + tail;
    if (tail.length <= 6) return '+7 (' + tail.slice(0, 3) + ') ' + tail.slice(3);
    if (tail.length <= 8) return '+7 (' + tail.slice(0, 3) + ') ' + tail.slice(3, 6) + '-' + tail.slice(6);
    return '+7 (' + tail.slice(0, 3) + ') ' + tail.slice(3, 6) + '-' + tail.slice(6, 8) + '-' + tail.slice(8, 10);
  }

  var emailRe = /^[^\\s@]+@[^\\s@]+\\.[^\\s@]{2,}$/;

  function validateField(type, required, val) {
    var trimmed = String(val || '').trim();
    if (!trimmed || (type === 'phone' && trimmed === '+7')) {
      if (!required) return '';
      if (type === 'name') return 'Пожалуйста, укажите ваше имя';
      if (type === 'phone') return 'Пожалуйста, укажите номер телефона';
      if (type === 'email') return 'Пожалуйста, укажите email';
      return 'Заполните обязательное поле';
    }
    if (type === 'phone' && extractDigits(trimmed).length < 11) {
      return 'Введите полный номер телефона (+7 и 10 цифр)';
    }
    if (type === 'email' && !emailRe.test(trimmed)) {
      return 'Введите корректный адрес электронной почты';
    }
    return '';
  }

  function setFieldError(fieldWrap, msg) {
    if (!fieldWrap) return;
    var errEl = fieldWrap.querySelector('[data-lf-field-error]');
    if (msg) {
      fieldWrap.setAttribute('data-invalid', 'true');
      if (errEl) {
        errEl.textContent = msg;
        errEl.removeAttribute('hidden');
      }
    } else {
      fieldWrap.removeAttribute('data-invalid');
      if (errEl) {
        errEl.textContent = '';
        errEl.setAttribute('hidden', '');
      }
    }
  }

  function setConsentError(consentWrap, msg) {
    if (!consentWrap) return;
    var errEl = consentWrap.querySelector('[data-lf-consent-error]');
    if (msg) {
      consentWrap.setAttribute('data-invalid', 'true');
      if (errEl) {
        errEl.textContent = msg;
        errEl.removeAttribute('hidden');
      }
    } else {
      consentWrap.removeAttribute('data-invalid');
      if (errEl) {
        errEl.textContent = '';
        errEl.setAttribute('hidden', '');
      }
    }
  }

  var cards = document.querySelectorAll('[data-lf-card]');
  cards.forEach(function (card) {
    var form = card.querySelector('[data-lf-form]');
    var successBox = card.querySelector('[data-lf-success]');
    var resetBtn = card.querySelector('[data-lf-reset]');
    if (!form) return;

    var redirectUrl = form.getAttribute('data-redirect-url') || '';

    form.querySelectorAll('[data-lf-input]').forEach(function (input) {
      var fieldWrap = input.closest('[data-lf-field]');
      var fieldType = input.getAttribute('data-field-type') || 'text';

      if (fieldType === 'phone') {
        input.addEventListener('input', function () {
          var raw = input.value;
          if (raw === '+' || raw === '+7') {
            input.value = '';
          } else {
            input.value = formatPhone(raw);
          }
          setFieldError(fieldWrap, '');
        });
        input.addEventListener('keydown', function (e) {
          if (e.key === 'Backspace' && (input.value === '+7' || input.value === '+7 (')) {
            e.preventDefault();
            input.value = '';
          }
        });
      } else {
        input.addEventListener('input', function () {
          setFieldError(fieldWrap, '');
        });
      }
    });

    form.querySelectorAll('[data-lf-checkbox]').forEach(function (checkbox) {
      var consentWrap = checkbox.closest('[data-lf-consent]');
      checkbox.addEventListener('change', function () {
        setConsentError(consentWrap, '');
      });
    });

    form.querySelectorAll('.lf-consent-link').forEach(function (link) {
      link.addEventListener('click', function (e) {
        var href = link.getAttribute('href') || '';
        if (!href || href.charAt(0) === '#') {
          e.preventDefault();
        }
        e.stopPropagation();
      });
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var firstInvalid = null;
      var hasErrors = false;
      var payload = {};

      form.querySelectorAll('[data-lf-input]').forEach(function (input) {
        var fieldWrap = input.closest('[data-lf-field]');
        var fieldType = input.getAttribute('data-field-type') || 'text';
        var isReq = input.getAttribute('data-required') === 'true';
        var err = validateField(fieldType, isReq, input.value);
        setFieldError(fieldWrap, err);
        if (err) {
          hasErrors = true;
          if (!firstInvalid) firstInvalid = input;
        } else {
          payload[input.name || fieldType] = String(input.value || '').trim();
        }
      });

      form.querySelectorAll('[data-lf-checkbox]').forEach(function (checkbox) {
        var consentWrap = checkbox.closest('[data-lf-consent]');
        var isReq = checkbox.getAttribute('data-required') === 'true';
        var err = isReq && !checkbox.checked ? 'Необходимо подтвердить согласие' : '';
        setConsentError(consentWrap, err);
        if (err) {
          hasErrors = true;
          if (!firstInvalid) firstInvalid = checkbox;
        }
      });

      if (hasErrors) {
        if (firstInvalid && typeof firstInvalid.focus === 'function') {
          firstInvalid.focus();
        }
        return;
      }

      try {
        window.dispatchEvent(new CustomEvent('lb:lead-submitted', { detail: payload }));
      } catch (_err) {}

      if (redirectUrl) {
        window.open(redirectUrl, '_blank', 'noopener,noreferrer');
      }

      form.setAttribute('hidden', '');
      if (successBox) {
        successBox.removeAttribute('hidden');
      }
    });

    if (resetBtn) {
      resetBtn.addEventListener('click', function () {
        form.reset();
        form.querySelectorAll('[data-lf-field]').forEach(function (fw) {
          setFieldError(fw, '');
        });
        form.querySelectorAll('[data-lf-consent]').forEach(function (cw) {
          setConsentError(cw, '');
        });
        if (successBox) successBox.setAttribute('hidden', '');
        form.removeAttribute('hidden');
      });
    }
  });
})();
`;
