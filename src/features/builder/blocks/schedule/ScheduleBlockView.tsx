import { useState, type ReactNode } from 'react';
import {
  ScheduleSection,
  type ScheduleItemField,
} from '../../../../../core/ScheduleSection';
import type {
  ScheduleBlock,
  ScheduleElementId,
  ScheduleItem,
  ScheduleTextId,
  Size,
} from '../../../../../core/types';
import { BlockToolbar } from '../../components/BlockToolbar';
import { ResizableElement } from '../../components/ResizableElement';
import { RichText } from '../../editor/RichText';
import { useBuilderStore, type DeviceMode } from '../../store/builderStore';
import '../../../../../core/schedule.css';

const TEXT_SIZES_BY_DEVICE: Record<DeviceMode, Record<ScheduleTextId, number>> = {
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

const MIN_SIZE: Record<ScheduleElementId, Size> = {
  title: { width: 160, height: 32 },
  subtitle: { width: 180, height: 28 },
  items: { width: 240, height: 140 },
};

const ITEM_FIELD_SIZES: Record<ScheduleItemField, number> = {
  time: 20,
  title: 19,
  description: 15,
  tag: 12,
};

interface Props {
  block: ScheduleBlock;
  index: number;
  total: number;
}

export function ScheduleBlockView({ block, index, total }: Props) {
  const selected = useBuilderStore((s) => s.selectedBlockId === block.id);
  const preview = useBuilderStore((s) => s.preview);
  const device = useBuilderStore((s) => s.device);
  const selectBlock = useBuilderStore((s) => s.selectBlock);
  const updateContent = useBuilderStore((s) => s.updateContent);
  const updateScheduleItem = useBuilderStore((s) => s.updateScheduleItem);
  const setElementBox = useBuilderStore((s) => s.setElementBox);

  const [editingKey, setEditingKey] = useState<string | null>(null);
  const interactive = !preview;
  const boundsSelector = `[data-block-id="${CSS.escape(block.id)}"]`;

  const isElementEditing = (id: ScheduleElementId): boolean => {
    if (!editingKey) return false;
    if (editingKey === id) return true;
    if (id === 'items' && editingKey.startsWith('scItem:')) return true;
    return false;
  };

  const renderElement = (
    id: ScheduleElementId,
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

  const renderText = (id: ScheduleTextId, className: string) => (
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
    item: ScheduleItem,
    field: ScheduleItemField,
    className: string,
  ) => {
    const key = `scItem:${item.id}:${field}`;
    return (
      <RichText
        key={key}
        value={item[field]}
        onChange={(html) =>
          updateScheduleItem(
            block.id,
            item.id,
            { [field]: html },
            `schedule:item:${field}:${block.id}:${item.id}`,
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
      <ScheduleSection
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
