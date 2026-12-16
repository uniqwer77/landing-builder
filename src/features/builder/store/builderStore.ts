import { create } from 'zustand';
import { devtools } from 'zustand/middleware';
import {
  DEFAULT_SITE_STYLE,
  getDefaultTextColor,
  normalizeHexColor,
  sanitizeSiteStyle,
} from '../../../../core/siteStyle';
import type {
  CoverBlock,
  ElementBox,
  ElementId,
  Offset,
  SiteStyle,
  Size,
  TextId,
} from '../../../../core/types';
import type { BlockType } from '../leftSidebar/catalog';
import { createBlock } from '../blocks/createBlock';
import { pushHistory, redoHistory, resetCoalescing, undoHistory } from './history';

type BlockPatch = Partial<Omit<CoverBlock, 'id' | 'type'>>;

interface BuilderSnapshot {
  blocks: CoverBlock[];
  siteStyle: SiteStyle;
}

interface BuilderState {
  blocks: CoverBlock[];
  siteStyle: SiteStyle;
  siteStyleOpen: boolean;
  selectedBlockId: string | null;
  preview: boolean;
  past: BuilderSnapshot[];
  future: BuilderSnapshot[];

  selectBlock: (id: string | null) => void;
  setPreview: (v: boolean) => void;
  setSiteStyleOpen: (open: boolean) => void;
  toggleSiteStyleOpen: () => void;
  updateSiteStyle: (patch: Partial<SiteStyle>, coalesceKey?: string) => void;
  loadLanding: (blocks: CoverBlock[], siteStyle?: SiteStyle) => void;
  undo: () => void;
  redo: () => void;
  addBlock: (type: BlockType, index?: number) => void;
  updateBlock: (id: string, patch: BlockPatch, coalesceKey?: string) => void;
  updateContent: (id: string, key: TextId, html: string) => void;
  setElementBox: (id: string, el: ElementId, box: ElementBox) => void;
  moveBlock: (id: string, dir: -1 | 1) => void;
  moveBlockTo: (id: string, to: number) => void;
  duplicateBlock: (id: string) => void;
  removeBlock: (id: string) => void;
  toggleBlockHidden: (id: string) => void;
}

const patchBlock = (blocks: CoverBlock[], id: string, fn: (b: CoverBlock) => CoverBlock) =>
  blocks.map((b) => (b.id === id ? fn(b) : b));

const sameOffset = (a?: Offset, b?: Offset) => (a?.x ?? 0) === (b?.x ?? 0) && (a?.y ?? 0) === (b?.y ?? 0);
const sameSize = (a?: Size, b?: Size) => a?.width === b?.width && a?.height === b?.height;

const sameSiteStyle = (a: SiteStyle, b: SiteStyle) =>
  a.accentColor === b.accentColor &&
  a.textColor === b.textColor &&
  a.backgroundColor === b.backgroundColor &&
  a.headingFont === b.headingFont &&
  a.bodyFont === b.bodyFont &&
  a.borderRadius === b.borderRadius;

function commit(
  s: BuilderState,
  next: Partial<BuilderSnapshot>,
  extra: Partial<BuilderState> = {},
  coalesceKey?: string,
): Partial<BuilderState> {
  const blocks = next.blocks ?? s.blocks;
  const siteStyle = next.siteStyle ?? s.siteStyle;
  return {
    blocks,
    siteStyle,
    ...pushHistory(s, { blocks: s.blocks, siteStyle: s.siteStyle }, coalesceKey),
    ...extra,
  };
}

const validSelection = (blocks: CoverBlock[], id: string | null) =>
  id && blocks.some((b) => b.id === id) ? id : (blocks[0]?.id ?? null);

const initial = createBlock('cover');

export const useBuilderStore = create<BuilderState>()(
  devtools(
    (set) => ({
      blocks: [initial],
      siteStyle: { ...DEFAULT_SITE_STYLE },
      siteStyleOpen: false,
      selectedBlockId: initial.id,
      preview: false,
      past: [],
      future: [],

      selectBlock: (id) =>
        set(
          (s) => ({
            selectedBlockId: id,
            siteStyleOpen: id !== null ? false : s.siteStyleOpen,
          }),
          undefined,
          'selectBlock',
        ),
      setPreview: (preview) => set({ preview }, undefined, 'setPreview'),
      setSiteStyleOpen: (siteStyleOpen) => set({ siteStyleOpen }, undefined, 'setSiteStyleOpen'),
      toggleSiteStyleOpen: () =>
        set((s) => ({ siteStyleOpen: !s.siteStyleOpen }), undefined, 'toggleSiteStyleOpen'),

      updateSiteStyle: (patch, coalesceKey) =>
        set(
          (s) => {
            const merged: Partial<SiteStyle> = { ...s.siteStyle, ...patch };
            if (patch.backgroundColor !== undefined && patch.textColor === undefined) {
              const nextBg = normalizeHexColor(patch.backgroundColor, s.siteStyle.backgroundColor);
              const prevAutoText = getDefaultTextColor(s.siteStyle.backgroundColor);
              const nextAutoText = getDefaultTextColor(nextBg);
              if (
                prevAutoText !== nextAutoText &&
                s.siteStyle.textColor.toUpperCase() === prevAutoText
              ) {
                merged.textColor = nextAutoText;
              }
            }
            const nextStyle = sanitizeSiteStyle(merged, s.siteStyle);
            if (sameSiteStyle(s.siteStyle, nextStyle)) return s;
            return commit(s, { siteStyle: nextStyle }, {}, coalesceKey);
          },
          undefined,
          { type: 'updateSiteStyle', patch },
        ),

      loadLanding: (blocks, siteStyle) => {
        resetCoalescing(); // первая правка нового лендинга не должна слиться со старой
        set(
          {
            blocks,
            siteStyle: sanitizeSiteStyle(siteStyle, DEFAULT_SITE_STYLE),
            siteStyleOpen: false,
            selectedBlockId: blocks[0]?.id ?? null,
            preview: false,
            past: [],
            future: [],
          },
          undefined,
          'loadLanding',
        );
      },

      undo: () =>
        set(
          (s) => {
            const r = undoHistory(s, { blocks: s.blocks, siteStyle: s.siteStyle });
            if (!r) return s;
            return {
              blocks: r.present.blocks,
              siteStyle: r.present.siteStyle,
              ...r.history,
              selectedBlockId: validSelection(r.present.blocks, s.selectedBlockId),
            };
          },
          undefined,
          'undo',
        ),

      redo: () =>
        set(
          (s) => {
            const r = redoHistory(s, { blocks: s.blocks, siteStyle: s.siteStyle });
            if (!r) return s;
            return {
              blocks: r.present.blocks,
              siteStyle: r.present.siteStyle,
              ...r.history,
              selectedBlockId: validSelection(r.present.blocks, s.selectedBlockId),
            };
          },
          undefined,
          'redo',
        ),

      addBlock: (type, index) =>
        set(
          (s) => {
            const block = createBlock(type);
            const at = Math.min(index ?? s.blocks.length, s.blocks.length);
            const next = [...s.blocks.slice(0, at), block, ...s.blocks.slice(at)];
            return { ...commit(s, { blocks: next }), selectedBlockId: block.id };
          },
          undefined,
          'addBlock',
        ),

      updateBlock: (id, patch, coalesceKey) =>
        set(
          (s) =>
            commit(
              s,
              { blocks: patchBlock(s.blocks, id, (b) => ({ ...b, ...patch })) },
              {},
              coalesceKey,
            ),
          undefined,
          { type: 'updateBlock', id, patch },
        ),

      updateContent: (id, key, html) =>
        set(
          (s) => {
            if (s.blocks.find((b) => b.id === id)?.content[key] === html) return s;
            return commit(
              s,
              {
                blocks: patchBlock(s.blocks, id, (b) => ({
                  ...b,
                  content: { ...b.content, [key]: html },
                })),
              },
              {},
              `content:${id}:${key}`,
            );
          },
          undefined,
          { type: 'updateContent', id, key },
        ),

      setElementBox: (id, el, box) =>
        set(
          (s) => {
            const block = s.blocks.find((b) => b.id === id);
            if (!block) return s;
            const offset = box.offset ?? block.offsets[el];
            const size = box.size ?? block.sizes[el];
            // Жест без реальных изменений не должен попадать в историю
            if (sameOffset(block.offsets[el], offset) && sameSize(block.sizes[el], size)) return s;
            return commit(s, {
              blocks: patchBlock(s.blocks, id, (b) => ({
                ...b,
                offsets: offset ? { ...b.offsets, [el]: offset } : b.offsets,
                sizes: size ? { ...b.sizes, [el]: size } : b.sizes,
              })),
            });
          },
          undefined,
          { type: 'setElementBox', id, el, box },
        ),

      moveBlock: (id, dir) =>
        set(
          (s) => {
            const i = s.blocks.findIndex((b) => b.id === id);
            const j = i + dir;
            if (i < 0 || j < 0 || j >= s.blocks.length) return s;
            const next = [...s.blocks];
            [next[i], next[j]] = [next[j], next[i]];
            return commit(s, { blocks: next });
          },
          undefined,
          { type: 'moveBlock', id, dir },
        ),

      moveBlockTo: (id, to) =>
        set(
          (s) => {
            const from = s.blocks.findIndex((b) => b.id === id);
            if (from < 0) return s;
            const target = to > from ? to - 1 : to;
            if (target === from) return s;
            const next = [...s.blocks];
            const [item] = next.splice(from, 1);
            next.splice(target, 0, item);
            return commit(s, { blocks: next });
          },
          undefined,
          'moveBlockTo',
        ),

      duplicateBlock: (id) =>
        set(
          (s) => {
            const i = s.blocks.findIndex((b) => b.id === id);
            if (i < 0) return s;
            const copy: CoverBlock = { ...structuredClone(s.blocks[i]), id: crypto.randomUUID() };
            const next = [...s.blocks];
            next.splice(i + 1, 0, copy);
            return commit(s, { blocks: next }, { selectedBlockId: copy.id });
          },
          undefined,
          { type: 'duplicateBlock', id },
        ),

      removeBlock: (id) =>
        set(
          (s) => {
            const blocks = s.blocks.filter((b) => b.id !== id);
            const selectedBlockId =
              s.selectedBlockId === id ? (blocks[0]?.id ?? null) : s.selectedBlockId;
            return commit(s, { blocks }, { selectedBlockId });
          },
          undefined,
          { type: 'removeBlock', id },
        ),

      toggleBlockHidden: (id) =>
        set(
          (s) => {
            if (!s.blocks.some((b) => b.id === id)) return s;
            return commit(s, {
              blocks: patchBlock(s.blocks, id, (b) => ({ ...b, hidden: !b.hidden })),
            });
          },
          undefined,
          { type: 'toggleBlockHidden', id },
        ),
    }),
    {
      name: 'LandingBuilder',
      enabled: import.meta.env.DEV,
    },
  ),
);
