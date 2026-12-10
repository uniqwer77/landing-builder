import type { CoverBlock, SiteStyle } from '../../../core/types';

export type LandingKind = 'course' | 'event' | 'school' | 'catalog';

export interface LandingTypeOption {
  kind: LandingKind;
  label: string;
  description: string;
  defaultTitle: string;
  accentColor: string;
  dialogIcon: string;
  badgeIcon: string;
  submitIcon: string;
}

export interface LandingRecord {
  id: string;
  kind: LandingKind;
  title: string;
  blocks: CoverBlock[];
  siteStyle?: SiteStyle;
  updatedAt: number;
}

export interface LandingPreviewData {
  headlineLines: [string, string];
  subtitle: string;
  ctaLabel: string;
}
