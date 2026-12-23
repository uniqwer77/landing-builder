import type { CertificateBlock, CertificatePoint } from './types';

export interface CertificateAccentOption {
  id: string;
  label: string;
  hex: string;
}

export const CERTIFICATE_ACCENT_COLORS: CertificateAccentOption[] = [
  { id: 'coral', label: 'Коралловый', hex: '#FF6A3D' },
  { id: 'blue', label: 'Синий', hex: '#2A6FDB' },
  { id: 'green', label: 'Зелёный', hex: '#1F8A5B' },
  { id: 'purple', label: 'Фиолетовый', hex: '#7C3AED' },
  { id: 'rose', label: 'Малиновый', hex: '#E11D63' },
  { id: 'teal', label: 'Бирюзовый', hex: '#0EA5A5' },
];

export const createDefaultCertificatePoints = (): CertificatePoint[] => [
  {
    id: 'ce-pt-1',
    text: '<p>Именной, с уникальным номером</p>',
  },
  {
    id: 'ce-pt-2',
    text: '<p>Перечень навыков и часов</p>',
  },
  {
    id: 'ce-pt-3',
    text: '<p>Можно проверить по QR-коду</p>',
  },
];

export const createNewCertificatePoint = (index?: number): CertificatePoint => ({
  id: `ce-pt-${crypto.randomUUID().slice(0, 8)}`,
  text: `<p>${index ? `Преимущество документа ${index}` : 'Новый пункт'}</p>`,
});

export const createCertificate = (): CertificateBlock => ({
  id: crypto.randomUUID(),
  type: 'certificate',
  layout: 'right',
  theme: 'dark',
  spacing: 'normal',
  contentWidth: 'normal',
  accentColor: '',
  image: '',
  imagePlaceholder: 'сертификат · образец',
  content: {
    eyebrow: '<p>Документ</p>',
    title: '<p>Сертификат об окончании</p>',
    description:
      '<p>После защиты итогового проекта каждый ученик получает именной сертификат с перечнем освоенных навыков.</p>',
  },
  points: createDefaultCertificatePoints(),
  offsets: {},
  sizes: {},
  hidden: false,
});
