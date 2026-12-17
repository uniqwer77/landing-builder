import { postJson } from './client';
import type { CreateLandingRequest, DraftView } from './types';

interface RawDraftView extends Omit<DraftView, 'revision' | 'publishedRevision'> {
  revision: number | string;
  publishedRevision: number | string | null;
}

/** POST /api/landings — создаёт черновик лендинга на бэкенде. */
export async function createLanding(payload: CreateLandingRequest): Promise<DraftView> {
  const raw = await postJson<RawDraftView>('/api/landings', payload);
  return {
    ...raw,
    revision: Number(raw.revision),
    publishedRevision: raw.publishedRevision === null ? null : Number(raw.publishedRevision),
  };
}
