import type { LandingBlock, SiteStyle } from '../../../core/types';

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
  blocks: LandingBlock[];
  siteStyle?: SiteStyle;
  updatedAt: number;
  /** Поля бэкенда — появляются после POST /api/landings. */
  serverId?: string;
  slug?: string;
  revision?: number;
  publishedRevision?: number | null;
}

export interface LandingPreviewData {
  headlineLines: [string, string];
  subtitle: string;
  ctaLabel: string;
}
