import { useState, type ReactNode } from 'react';
import {
  AudienceSection,
  type AudienceItemField,
} from '../../../../../core/AudienceSection';
import type {
  AudienceBlock,
  AudienceElementId,
  AudienceItem,
  AudienceTextId,
  Size,
} from '../../../../../core/types';
import { BlockToolbar } from '../../components/BlockToolbar';
import { ResizableElement } from '../../components/ResizableElement';
import { RichText } from '../../editor/RichText';
import { useBuilderStore, type DeviceMode } from '../../store/builderStore';
import '../../../../../core/audience.css';

const TEXT_SIZES_BY_DEVICE: Record<DeviceMode, Record<AudienceTextId, number>> = {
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

const MIN_SIZE: Record<AudienceElementId, Size> = {
  title: { width: 160, height: 32 },
  subtitle: { width: 180, height: 28 },
  items: { width: 240, height: 140 },
};

const ITEM_FIELD_SIZES: Record<AudienceItemField, number> = {
  tag: 12,
  title: 21,
  text: 15,
};

interface Props {
  block: AudienceBlock;
  index: number;
  total: number;
}

export function AudienceBlockView({ block, index, total }: Props) {
  const selected = useBuilderStore((s) => s.selectedBlockId === block.id);
  const preview = useBuilderStore((s) => s.preview);
  const device = useBuilderStore((s) => s.device);
  const selectBlock = useBuilderStore((s) => s.selectBlock);
  const updateContent = useBuilderStore((s) => s.updateContent);
  const updateAudienceItem = useBuilderStore((s) => s.updateAudienceItem);
  const setElementBox = useBuilderStore((s) => s.setElementBox);

  const [editingKey, setEditingKey] = useState<string | null>(null);
  const interactive = !preview;
  const boundsSelector = `[data-block-id="${CSS.escape(block.id)}"]`;

  const isElementEditing = (id: AudienceElementId): boolean => {
    if (!editingKey) return false;
    if (editingKey === id) return true;
    if (id === 'items' && editingKey.startsWith('auItem:')) return true;
    return false;
  };

  const renderElement = (
    id: AudienceElementId,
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

  const renderText = (id: AudienceTextId, className: string) => (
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

  const renderItemField = (
    item: AudienceItem,
    field: AudienceItemField,
    className: string,
  ) => {
    const key = `auItem:${item.id}:${field}`;
    return (
      <RichText
        key={key}
        value={item[field]}
        onChange={(html) =>
          updateAudienceItem(
            block.id,
            item.id,
            { [field]: html },
            `audience:item:${field}:${block.id}:${item.id}`,
          )
        }
        editable={interactive}
        editing={interactive && editingKey === key}
        onEditingChange={(e) => setEditingKey(e ? key : null)}
        baseSize={ITEM_FIELD_SIZES[field]}
        className={className}
      />
    );
  };

  return (
    <div data-selected={selected && interactive} onPointerDown={() => selectBlock(block.id)}>
      <AudienceSection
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
