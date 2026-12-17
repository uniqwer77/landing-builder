/** Блок в контракте Landing.Api (schemaVersion 1). */
export interface LandingBlockDocument {
  id: string;
  type: string;
  props: Record<string, unknown>;
  hidden?: boolean;
  segments?: string[] | null;
}

/** LandingDocument из Landing.Api: content в запросах и ответах. */
export interface LandingContent {
  name: string;
  type: string;
  theme: Record<string, unknown>;
  blocks: LandingBlockDocument[];
  schemaVersion?: number;
}

/** Тело POST /api/landings. */
export interface CreateLandingRequest {
  slug: string;
  content: LandingContent;
}

/** Ответ POST /api/landings (DraftView из OpenAPI). */
export interface DraftView {
  id: string;
  slug: string;
  revision: number;
  publishedRevision: number | null;
  content: LandingContent;
}
