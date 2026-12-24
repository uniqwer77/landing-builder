import type { CertificateBlock, CertificateLayout } from '../../../../../core/types';

export type CertificatePresetId = CertificateLayout;

export interface CertificatePreset {
  id: CertificatePresetId;
  label: string;
  layout: CertificateLayout;
}

export const CERTIFICATE_PRESETS: CertificatePreset[] = [
  { id: 'right', label: 'Фото справа', layout: 'right' },
  { id: 'left', label: 'Фото слева', layout: 'left' },
  { id: 'center', label: 'По центру', layout: 'center' },
];

export function findCertificatePreset(
  block: Pick<CertificateBlock, 'layout'>,
): CertificatePreset | undefined {
  return CERTIFICATE_PRESETS.find((p) => p.layout === block.layout);
}

export function getCertificatePresetLabel(
  block: Pick<CertificateBlock, 'layout'>,
): string {
  return findCertificatePreset(block)?.label ?? 'Фото справа';
}

export function buildCertificatePresetPatch(
  preset: CertificatePreset,
): Partial<Omit<CertificateBlock, 'id' | 'type'>> {
  return {
    layout: preset.layout,
  };
}
