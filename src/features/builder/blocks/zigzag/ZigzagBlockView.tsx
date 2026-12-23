import { useState, type ReactNode } from 'react';
import {
  ZigzagSection,
  type ZigzagItemField,
} from '../../../../../core/ZigzagSection';
import type {
  Size,
  ZigzagBlock,
  ZigzagElementId,
  ZigzagItem,
  ZigzagTextId,
} from '../../../../../core/types';
import { BlockToolbar } from '../../components/BlockToolbar';
import { ResizableElement } from '../../components/ResizableElement';
import { RichText } from '../../editor/RichText';
import { useBuilderStore, type DeviceMode } from '../../store/builderStore';
import '../../../../../core/zigzag.css';

const TEXT_SIZES_BY_DEVICE: Record<DeviceMode, Record<ZigzagTextId, number>> = {
  desktop: {
    title: 42,
    subtitle: 17,
  },
  tablet: {
    title: 34,
    subtitle: 17,
  },
  mobile: {
    title: 30,
    subtitle: 17,
  },
};

const MIN_SIZE: Record<ZigzagElementId, Size> = {
  title: { width: 160, height: 32 },
  subtitle: { width: 180, height: 28 },
  list: { width: 240, height: 140 },
};

interface Props {
  block: ZigzagBlock;
  index: number;
  total: number;
}

export function ZigzagBlockView({ block, index, total }: Props) {
  const selected = useBuilderStore((s) => s.selectedBlockId === block.id);
  const preview = useBuilderStore((s) => s.preview);
  const device = useBuilderStore((s) => s.device);
  const selectBlock = useBuilderStore((s) => s.selectBlock);
  const updateContent = useBuilderStore((s) => s.updateContent);
  const updateZigzagItem = useBuilderStore((s) => s.updateZigzagItem);
  const setElementBox = useBuilderStore((s) => s.setElementBox);

  const [editingKey, setEditingKey] = useState<string | null>(null);
  const interactive = !preview;
  const boundsSelector = `[data-block-id="${CSS.escape(block.id)}"]`;

  const isElementEditing = (id: ZigzagElementId): boolean => {
    if (!editingKey) return false;
    if (editingKey === id) return true;
    if (id === 'list' && editingKey.startsWith('zzItem:')) return true;
    return false;
  };

  const renderElement = (
    id: ZigzagElementId,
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

  const renderText = (id: ZigzagTextId, className: string) => (
    <RichText
      value={block.content[id]}
      onChange={(html) => updateContent(block.id, id, html)}
      editable={interactive}
      editing={interactive && editingKey === id}
      onEditingChange={(e) => setEditingKey(e ? id : null)}
      baseSize={TEXT_SIZES_BY_DEVICE[device][id]}
      className={className}
    />
  );

  const getItemTitleSize = (): number => {
    if (device === 'mobile') return 24;
    if (device === 'tablet') return block.layout === 'compact' ? 26 : 30;
    return block.layout === 'compact' ? 22 : 30;
  };

  const renderItemField = (
    item: ZigzagItem,
    field: ZigzagItemField,
    className: string,
  ) => {
    const key = `zzItem:${item.id}:${field}`;
    return (
      <RichText
        key={key}
        value={item[field]}
        onChange={(html) =>
          updateZigzagItem(
            block.id,
            item.id,
            { [field]: html },
            `zigzag:item:${field}:${block.id}:${item.id}`,
          )
        }
        editable={interactive}
        editing={interactive && editingKey === key}
        onEditingChange={(e) => setEditingKey(e ? key : null)}
        baseSize={field === 'title' ? getItemTitleSize() : 17}
        className={className}
      />
    );
  };

  return (
    <div data-selected={selected && interactive} onPointerDown={() => selectBlock(block.id)}>
      <ZigzagSection
        block={block}
        editorMode={interactive}
        toolbar={
          selected &&
          interactive && <BlockToolbar block={block} index={index} total={total} />
        }
        renderElement={renderElement}
        renderText={renderText}
        renderItemField={renderItemField}
      />
    </div>
  );
}
