import { useState, type ReactNode } from 'react';
import { FooterSection } from '../../../../../core/FooterSection';
import type {
  FooterBlock,
  FooterElementId,
  FooterTextId,
  Size,
} from '../../../../../core/types';
import { BlockToolbar } from '../../components/BlockToolbar';
import { ResizableElement } from '../../components/ResizableElement';
import { RichText } from '../../editor/RichText';
import { useBuilderStore } from '../../store/builderStore';
import '../../../../../core/footer.css';

const TEXT_SIZES: Record<FooterTextId, number> = {
  brand: 26,
  tagline: 14,
  note: 12.5,
};

const COL_TITLE_BASE_SIZE = 13;
const LINK_BASE_SIZE = 14.5;

const MIN_SIZE: Record<FooterElementId, Size> = {
  brand: { width: 80, height: 32 },
  tagline: { width: 120, height: 22 },
  note: { width: 160, height: 20 },
};

interface Props {
  block: FooterBlock;
  index: number;
  total: number;
}

export function FooterBlockView({ block, index, total }: Props) {
  const selected = useBuilderStore((s) => s.selectedBlockId === block.id);
  const preview = useBuilderStore((s) => s.preview);
  const selectBlock = useBuilderStore((s) => s.selectBlock);
  const updateBlock = useBuilderStore((s) => s.updateBlock);
  const updateContent = useBuilderStore((s) => s.updateContent);
  const setElementBox = useBuilderStore((s) => s.setElementBox);

  const [editingId, setEditingId] = useState<string | null>(null);
  const interactive = !preview;
  const boundsSelector = `[data-block-id="${CSS.escape(block.id)}"]`;

  const renderElement = (
    id: FooterElementId,
    node: ReactNode,
    extra?: { fullWidth?: boolean },
  ) => (
    <ResizableElement
      elementId={id}
      bounds={boundsSelector}
      offset={block.offsets[id]}
      size={block.sizes[id]}
      minWidth={MIN_SIZE[id].width}
      minHeight={MIN_SIZE[id].height}
      align="start"
      fullWidth={extra?.fullWidth}
      disabled={!interactive || editingId === id}
      raised={editingId === id}
      onChange={(box) => setElementBox(block.id, id, box)}
    >
      {node}
    </ResizableElement>
  );

  const renderText = (id: FooterTextId, className: string) => (
    <RichText
      value={block.content[id]}
      onChange={(html) => updateContent(block.id, id, html)}
      editable={interactive}
      editing={interactive && editingId === id}
      onEditingChange={(e) => setEditingId(e ? id : null)}
      baseSize={TEXT_SIZES[id]}
      className={className}
    />
  );

  const renderColumnTitle = (colId: string, title: string, className: string) => {
    const key = `col:${colId}`;
    return (
      <RichText
        value={title}
        onChange={(html) =>
          updateBlock(
            block.id,
            {
              columns: block.columns.map((c) =>
                c.id === colId ? { ...c, title: html } : c,
              ),
            },
            `ft:col:${block.id}:${colId}`,
          )
        }
        editable={interactive}
        editing={interactive && editingId === key}
        onEditingChange={(e) => setEditingId(e ? key : null)}
        baseSize={COL_TITLE_BASE_SIZE}
        className={className}
      />
    );
  };

  const renderLinkLabel = (
    colId: string,
    linkId: string,
    label: string,
    className: string,
  ) => {
    const key = `link:${colId}:${linkId}`;
    return (
      <RichText
        value={label}
        onChange={(html) =>
          updateBlock(
            block.id,
            {
              columns: block.columns.map((c) =>
                c.id === colId
                  ? {
                      ...c,
                      links: c.links.map((l) =>
                        l.id === linkId ? { ...l, label: html } : l,
                      ),
                    }
                  : c,
              ),
            },
            `ft:link:${block.id}:${colId}:${linkId}`,
          )
        }
        editable={interactive}
        editing={interactive && editingId === key}
        onEditingChange={(e) => setEditingId(e ? key : null)}
        baseSize={LINK_BASE_SIZE}
        className={className}
      />
    );
  };

  return (
    <div
      className="cv-block-frame"
      data-selected={selected && interactive ? 'true' : undefined}
      onPointerDown={() => interactive && selectBlock(block.id)}
    >
      <FooterSection
        block={block}
        renderElement={renderElement}
        renderText={renderText}
        renderColumnTitle={renderColumnTitle}
        renderLinkLabel={renderLinkLabel}
        editorMode={interactive}
        toolbar={
          selected && interactive ? (
            <BlockToolbar block={block} index={index} total={total} />
          ) : null
        }
      />
    </div>
  );
}
