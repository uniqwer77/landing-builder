import type { LeadFormBlock, LeadFormConsent, LeadFormField } from './types';

export const DEFAULT_LEAD_FORM_PERKS: string[] = [
  '<p>Бесплатный вводный урок</p>',
  '<p>Подбор тарифа и рассрочки</p>',
  '<p>Карьерная консультация</p>',
];

export const createDefaultLeadFormFields = (): LeadFormField[] => [
  {
    id: 'name',
    type: 'name',
    label: 'Имя',
    placeholder: 'Как к вам обращаться?',
    required: true,
    enabled: true,
  },
  {
    id: 'phone',
    type: 'phone',
    label: 'Телефон',
    placeholder: '+7 (___) ___-__-__',
    required: true,
    enabled: true,
  },
  {
    id: 'email',
    type: 'email',
    label: 'Email',
    placeholder: 'you@example.com',
    required: false,
    enabled: true,
  },
];

export const createDefaultLeadFormConsents = (): LeadFormConsent[] => [
  {
    id: 'privacy',
    text: 'Я согласен(на) на обработку персональных данных и принимаю',
    linkText: 'Политику конфиденциальности',
    linkHref: '#privacy',
    required: true,
    enabled: true,
    defaultChecked: false,
  },
  {
    id: 'marketing',
    text: 'Я согласен(на) на',
    linkText: 'получение рекламно-информационной рассылки',
    linkHref: '#marketing',
    required: false,
    enabled: true,
    defaultChecked: false,
  },
];

export const createLeadForm = (): LeadFormBlock => ({
  id: crypto.randomUUID(),
  type: 'leadForm',
  layout: 'split',
  theme: 'dark',
  spacing: 'normal',
  showEyebrow: true,
  showPerks: true,
  showPrivacyNote: true,
  content: {
    eyebrow: '<p>Бесплатная консультация</p>',
    title: '<p>Запишитесь на курс</p>',
    subtitle:
      '<p>Оставьте заявку — менеджер свяжется в течение 15 минут, ответит на вопросы и подберёт удобный тариф.</p>',
    formTitle: '<p>Запишитесь на курс</p>',
    formSubtitle: '<p>Заполните форму — это займёт 30 секунд</p>',
    submitButton: '<p>Отправить заявку</p>',
    privacyNote: '<p>Нажимая кнопку, вы соглашаетесь с политикой конфиденциальности.</p>',
  },
  perks: [...DEFAULT_LEAD_FORM_PERKS],
  fields: createDefaultLeadFormFields(),
  consents: createDefaultLeadFormConsents(),
  successTitle: 'Заявка отправлена!',
  successMessage: 'Спасибо! Менеджер свяжется с вами в течение 15 минут и ответит на все вопросы.',
  redirectUrl: '',
  offsets: {},
  sizes: {},
  hidden: false,
});
