import { useState, type ReactNode } from 'react';
import {
  BeforeAfterSection,
  type BeforeAfterSide,
} from '../../../../../core/BeforeAfterSection';
import type {
  BeforeAfterBlock,
  BeforeAfterElementId,
  BeforeAfterItem,
  BeforeAfterTextId,
  Size,
} from '../../../../../core/types';
import { BlockToolbar } from '../../components/BlockToolbar';
import { ResizableElement } from '../../components/ResizableElement';
import { RichText } from '../../editor/RichText';
import { useBuilderStore, type DeviceMode } from '../../store/builderStore';
import '../../../../../core/beforeAfter.css';

const TEXT_SIZES_BY_DEVICE: Record<DeviceMode, Record<BeforeAfterTextId, number>> = {
  desktop: {
    title: 42,
    subtitle: 17,
    leftTitle: 22,
    rightTitle: 22,
  },
  tablet: {
    title: 34,
    subtitle: 17,
    leftTitle: 22,
    rightTitle: 22,
  },
  mobile: {
    title: 30,
    subtitle: 17,
    leftTitle: 22,
    rightTitle: 22,
  },
};

const MIN_SIZE: Record<BeforeAfterElementId, Size> = {
  title: { width: 160, height: 32 },
  subtitle: { width: 180, height: 28 },
  comparison: { width: 240, height: 140 },
};

interface Props {
  block: BeforeAfterBlock;
  index: number;
  total: number;
}

export function BeforeAfterBlockView({ block, index, total }: Props) {
  const selected = useBuilderStore((s) => s.selectedBlockId === block.id);
  const preview = useBuilderStore((s) => s.preview);
  const device = useBuilderStore((s) => s.device);
  const selectBlock = useBuilderStore((s) => s.selectBlock);
  const updateContent = useBuilderStore((s) => s.updateContent);
  const updateBeforeAfterItem = useBuilderStore((s) => s.updateBeforeAfterItem);
  const setElementBox = useBuilderStore((s) => s.setElementBox);

  const [editingKey, setEditingKey] = useState<string | null>(null);
  const interactive = !preview;
  const boundsSelector = `[data-block-id="${CSS.escape(block.id)}"]`;

  const isElementEditing = (id: BeforeAfterElementId): boolean => {
    if (!editingKey) return false;
    if (editingKey === id) return true;
    if (
      id === 'comparison' &&
      (editingKey === 'leftTitle' ||
        editingKey === 'rightTitle' ||
        editingKey.startsWith('baItem:'))
    ) {
      return true;
    }
    return false;
  };

  const renderElement = (
    id: BeforeAfterElementId,
    node: ReactNode,
    extra?: { fullWidth?: boolean },
  ) => {
    const activeEdit = isElementEditing(id);
    return (
      <ResizableElement
        elementId={id}
        bounds={boundsSelector}
        offset={block.offsets[id]}
        size={block.sizes[id]}
        minWidth={MIN_SIZE[id].width}
        minHeight={MIN_SIZE[id].height}
        align="center"
        fullWidth={extra?.fullWidth}
        disabled={!interactive || activeEdit}
        raised={activeEdit}
        onChange={(box) => setElementBox(block.id, id, box)}
      >
        {node}
      </ResizableElement>
    );
  };

  const renderText = (id: BeforeAfterTextId, className: string) => {
    const baseSize =
      (id === 'leftTitle' || id === 'rightTitle') && block.layout === 'rows'
        ? 20
        : TEXT_SIZES_BY_DEVICE[device][id];

    return (
      <RichText
        value={block.content[id]}
        onChange={(html) => updateContent(block.id, id, html)}
        editable={interactive}
        editing={interactive && editingKey === id}
        onEditingChange={(e) => setEditingKey(e ? id : null)}
        baseSize={baseSize}
        className={className}
      />
    );
  };

  const renderItemText = (
    side: BeforeAfterSide,
    item: BeforeAfterItem,
    className: string,
  ) => {
    const key = `baItem:${side}:${item.id}`;
    return (
      <RichText
        key={key}
        value={item.text}
        onChange={(html) =>
          updateBeforeAfterItem(
            block.id,
            side,
            item.id,
            html,
            `beforeAfter:item:${side}:${block.id}:${item.id}`,
          )
        }
        editable={interactive}
        editing={interactive && editingKey === key}
        onEditingChange={(e) => setEditingKey(e ? key : null)}
        baseSize={block.layout === 'rows' ? 13 : 16}
        className={className}
      />
    );
  };

  return (
    <div data-selected={selected && interactive} onPointerDown={() => selectBlock(block.id)}>
      <BeforeAfterSection
        block={block}
        editorMode={interactive}
        toolbar={
          selected &&
          interactive && <BlockToolbar block={block} index={index} total={total} />
        }
        renderElement={renderElement}
        renderText={renderText}
        renderItemText={renderItemText}
      />
    </div>
  );
}
