import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { sanitizeSiteStyle } from '../../../../core/siteStyle';
import type { LandingBlock, SiteStyle } from '../../../../core/types';
import { createLanding as createLandingOnServer } from '../../../api/landings';
import { useBuilderStore } from '../../builder/store/builderStore';
import { decodeLandingCode, toLandingDocument } from '../codec';
import { createDefaultSiteStyle, createSeedLandings, createStarterBlocks } from '../mockLandings';
import { buildLandingSlug } from '../slug';
import type { LandingKind, LandingRecord } from '../types';

interface DeletedSnapshot {
  landing: LandingRecord;
  index: number;
}

interface LandingsState {
  landings: LandingRecord[];
  activeLandingId: string | null;
  recentlyDeleted: DeletedSnapshot | null;

  openLanding: (id: string) => void;
  closeLanding: () => void;
  createLanding: (payload: { kind: LandingKind; title: string; openInBuilder?: boolean }) => LandingRecord;
  importLandingFromCode: (rawCode: string, openInBuilder?: boolean) => LandingRecord;
  duplicateLanding: (id: string) => LandingRecord | null;
  deleteLanding: (id: string) => LandingRecord | null;
  restoreDeletedLanding: () => void;
  clearDeletedSnapshot: () => void;
  renameLanding: (id: string, title: string) => void;
  syncActiveLandingBlocks: (blocks: LandingBlock[], siteStyle?: SiteStyle) => void;
}

function cloneBlocksWithFreshIds(blocks: LandingBlock[]): LandingBlock[] {
  return blocks.map((b) => ({
    ...structuredClone(b),
    id: crypto.randomUUID(),
  }));
}

export const useLandingsStore = create<LandingsState>()(
  persist(
    (set, get) => ({
      landings: createSeedLandings(),
      activeLandingId: null,
      recentlyDeleted: null,

      openLanding: (id) => {
        const target = get().landings.find((item) => item.id === id);
        if (!target) return;
        const resolvedStyle = sanitizeSiteStyle(
          target.siteStyle,
          createDefaultSiteStyle(target.kind),
        );
        useBuilderStore
          .getState()
          .loadLanding(structuredClone(target.blocks), structuredClone(resolvedStyle));
        set({ activeLandingId: target.id });
      },

      closeLanding: () => {
        const { activeLandingId, landings } = get();
        if (activeLandingId) {
          const { blocks: currentBlocks, siteStyle: currentStyle } = useBuilderStore.getState();
          const active = landings.find((l) => l.id === activeLandingId);
          if (
            active &&
            (JSON.stringify(active.blocks) !== JSON.stringify(currentBlocks) ||
              JSON.stringify(active.siteStyle) !== JSON.stringify(currentStyle))
          ) {
            set({
              landings: landings.map((l) =>
                l.id === activeLandingId
                  ? {
                      ...l,
                      blocks: structuredClone(currentBlocks),
                      siteStyle: structuredClone(currentStyle),
                      updatedAt: Date.now(),
                    }
                  : l,
              ),
              activeLandingId: null,
            });
            useBuilderStore.getState().setPreview(false);
            useBuilderStore.getState().setSiteStyleOpen(false);
            return;
          }
        }
        useBuilderStore.getState().setPreview(false);
        useBuilderStore.getState().setSiteStyleOpen(false);
        set({ activeLandingId: null });
      },

      createLanding: ({ kind, title, openInBuilder = true }) => {
        const trimmedTitle = title.trim() || 'Новый лендинг';
        const siteStyle = createDefaultSiteStyle(kind);
        const slug = buildLandingSlug(trimmedTitle);
        const newLanding: LandingRecord = {
          id: crypto.randomUUID(),
          kind,
          title: trimmedTitle,
          slug,
          blocks: createStarterBlocks(kind, trimmedTitle),
          siteStyle,
          updatedAt: Date.now(),
        };

        set((s) => ({
          landings: [newLanding, ...s.landings],
          activeLandingId: openInBuilder ? newLanding.id : s.activeLandingId,
        }));

        if (openInBuilder) {
          useBuilderStore
            .getState()
            .loadLanding(structuredClone(newLanding.blocks), structuredClone(siteStyle));
        }

        void createLandingOnServer({
          slug,
          content: toLandingDocument(newLanding),
        })
          .then((draft) => {
            set((s) => ({
              landings: s.landings.map((item) =>
                item.id === newLanding.id
                  ? {
                      ...item,
                      serverId: draft.id,
                      slug: draft.slug,
                      revision: draft.revision,
                      publishedRevision: draft.publishedRevision,
                    }
                  : item,
              ),
            }));
          })
          .catch((error: unknown) => {
            console.warn(
              'POST /api/landings недоступен, лендинг сохранён только локально:',
              error,
            );
          });

        return newLanding;
      },

      importLandingFromCode: (rawCode, openInBuilder = false) => {
        const decoded = decodeLandingCode(rawCode);
        const imported: LandingRecord = {
          id: crypto.randomUUID(),
          kind: decoded.kind,
          title: decoded.title,
          blocks: decoded.blocks,
          siteStyle: decoded.siteStyle,
          updatedAt: Date.now(),
        };

        set((s) => ({
          landings: [imported, ...s.landings],
          activeLandingId: openInBuilder ? imported.id : s.activeLandingId,
        }));

        if (openInBuilder) {
          useBuilderStore
            .getState()
            .loadLanding(structuredClone(imported.blocks), structuredClone(imported.siteStyle));
        }

        return imported;
      },

      duplicateLanding: (id) => {
        const { landings } = get();
        const index = landings.findIndex((item) => item.id === id);
        if (index === -1) return null;

        const source = landings[index];
        const copy: LandingRecord = {
          id: crypto.randomUUID(),
          kind: source.kind,
          title: `${source.title} (копия)`,
          blocks: cloneBlocksWithFreshIds(source.blocks),
          siteStyle: source.siteStyle
            ? structuredClone(source.siteStyle)
            : createDefaultSiteStyle(source.kind),
          updatedAt: Date.now(),
        };

        const next = [...landings];
        next.splice(index + 1, 0, copy);
        set({ landings: next });
        return copy;
      },

      deleteLanding: (id) => {
        const { landings, activeLandingId } = get();
        const index = landings.findIndex((item) => item.id === id);
        if (index === -1) return null;

        const target = landings[index];
        set({
          landings: landings.filter((item) => item.id !== id),
          activeLandingId: activeLandingId === id ? null : activeLandingId,
          recentlyDeleted: { landing: target, index },
        });
        return target;
      },

      restoreDeletedLanding: () => {
        const { recentlyDeleted, landings } = get();
        if (!recentlyDeleted) return;
        if (landings.some((l) => l.id === recentlyDeleted.landing.id)) {
          set({ recentlyDeleted: null });
          return;
        }
        const next = [...landings];
        const insertAt = Math.min(recentlyDeleted.index, next.length);
        next.splice(insertAt, 0, recentlyDeleted.landing);
        set({ landings: next, recentlyDeleted: null });
      },

      clearDeletedSnapshot: () => set({ recentlyDeleted: null }),

      renameLanding: (id, title) => {
        const trimmed = title.trim();
        if (!trimmed) return;
        set((s) => ({
          landings: s.landings.map((item) =>
            item.id === id
              ? { ...item, title: trimmed, updatedAt: Date.now() }
              : item,
          ),
        }));
      },

      syncActiveLandingBlocks: (blocks, siteStyle) => {
        const { activeLandingId, landings } = get();
        if (!activeLandingId) return;
        const active = landings.find((l) => l.id === activeLandingId);
        if (!active) return;

        const nextStyle = siteStyle ?? active.siteStyle;
        if (
          JSON.stringify(active.blocks) === JSON.stringify(blocks) &&
          JSON.stringify(active.siteStyle) === JSON.stringify(nextStyle)
        ) {
          return;
        }

        set({
          landings: landings.map((item) =>
            item.id === activeLandingId
              ? {
                  ...item,
                  blocks: structuredClone(blocks),
                  siteStyle: nextStyle ? structuredClone(nextStyle) : undefined,
                  updatedAt: Date.now(),
                }
              : item,
          ),
        });
      },
    }),
    {
      name: 'landing-builder:landings-v1',
      partialize: (state) => ({
        landings: state.landings,
      }),
    },
  ),
);
