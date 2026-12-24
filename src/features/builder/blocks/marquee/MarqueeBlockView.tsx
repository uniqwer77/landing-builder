import { useState, type ReactNode } from 'react';
import { MarqueeSection } from '../../../../../core/MarqueeSection';
import type {
  MarqueeBlock,
  MarqueeElementId,
  MarqueeItem,
  Size,
} from '../../../../../core/types';
import { BlockToolbar } from '../../components/BlockToolbar';
import { ResizableElement } from '../../components/ResizableElement';
import { useBuilderStore } from '../../store/builderStore';
import '../../../../../core/marquee.css';

const MIN_SIZE: Record<MarqueeElementId, Size> = {
  track: { width: 240, height: 54 },
};

interface Props {
  block: MarqueeBlock;
  index: number;
  total: number;
}

export function MarqueeBlockView({ block, index, total }: Props) {
  const selected = useBuilderStore((s) => s.selectedBlockId === block.id);
  const preview = useBuilderStore((s) => s.preview);
  const selectBlock = useBuilderStore((s) => s.selectBlock);
  const updateMarqueeItem = useBuilderStore((s) => s.updateMarqueeItem);
  const setElementBox = useBuilderStore((s) => s.setElementBox);

  const [editingItemId, setEditingItemId] = useState<string | null>(null);
  const [draftText, setDraftText] = useState('');

  const interactive = !preview;
  const boundsSelector = `[data-block-id="${CSS.escape(block.id)}"]`;
  const isEditing = interactive && editingItemId !== null;

  const commitInlineEdit = () => {
    if (!editingItemId) return;
    const trimmed = draftText.trim();
    if (trimmed) {
      updateMarqueeItem(
        block.id,
        editingItemId,
        trimmed,
        `marquee:item:${block.id}:${editingItemId}`,
      );
    }
    setEditingItemId(null);
  };

  const renderItem = (item: MarqueeItem, duplicate: boolean) => {
    if (interactive && !duplicate && editingItemId === item.id) {
      return (
        <input
          type="text"
          className="mq-inline-input"
          value={draftText}
          autoFocus
          size={Math.max(8, draftText.length + 1)}
          onPointerDown={(e) => e.stopPropagation()}
          onChange={(e) => setDraftText(e.target.value)}
          onBlur={commitInlineEdit}
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              e.preventDefault();
              commitInlineEdit();
            } else if (e.key === 'Escape') {
              e.preventDefault();
              setEditingItemId(null);
            }
          }}
        />
      );
    }

    if (!interactive || duplicate) {
      return <span className="mq-text">{item.text || 'Тезис'}</span>;
    }

    return (
      <span
        className="mq-text mq-editable-inline"
        title="Двойной клик — редактировать тезис"
        onDoubleClick={(e) => {
          e.stopPropagation();
          setEditingItemId(item.id);
          setDraftText(item.text);
        }}
      >
        {item.text || 'Тезис'}
      </span>
    );
  };

  const renderElement = (
    id: MarqueeElementId,
    node: ReactNode,
    extra?: { fullWidth?: boolean; align?: 'start' | 'center' },
  ) => (
    <ResizableElement
      elementId={id}
      bounds={boundsSelector}
      offset={block.offsets[id]}
      size={block.sizes[id]}
      minWidth={MIN_SIZE[id].width}
      minHeight={MIN_SIZE[id].height}
      align={extra?.align ?? 'center'}
      fullWidth={extra?.fullWidth}
      disabled={!interactive || isEditing}
      raised={isEditing}
      onChange={(box) => setElementBox(block.id, id, box)}
    >
      {node}
    </ResizableElement>
  );

  return (
    <div data-selected={selected && interactive} onPointerDown={() => selectBlock(block.id)}>
      <MarqueeSection
        block={block}
        paused={isEditing}
        toolbar={
          selected &&
          interactive && <BlockToolbar block={block} index={index} total={total} />
        }
        renderItem={renderItem}
        renderElement={renderElement}
      />
    </div>
  );
}
