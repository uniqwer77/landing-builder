import { useState, type ReactNode } from 'react';
import { CoursesSection, type CoursesItemField } from '../../../../../core/CoursesSection';
import type {
  CoursesBlock,
  CoursesElementId,
  CoursesItem,
  CoursesTextId,
  Size,
} from '../../../../../core/types';
import { BlockToolbar } from '../../components/BlockToolbar';
import { ResizableElement } from '../../components/ResizableElement';
import { RichText } from '../../editor/RichText';
import { useBuilderStore, type DeviceMode } from '../../store/builderStore';
import '../../../../../core/courses.css';

const TEXT_SIZES_BY_DEVICE: Record<DeviceMode, Record<CoursesTextId, number>> = {
  desktop: {
    eyebrow: 13,
    title: 42,
    subtitle: 18,
  },
  tablet: {
    eyebrow: 13,
    title: 36,
    subtitle: 17,
  },
  mobile: {
    eyebrow: 13,
    title: 30,
    subtitle: 15,
  },
};

const ITEM_FIELD_SIZES: Record<CoursesItemField, number> = {
  tag: 12,
  title: 21,
  description: 15,
  lessons: 13.5,
  hours: 13.5,
};

const MIN_SIZE: Record<CoursesElementId, Size> = {
  eyebrow: { width: 64, height: 20 },
  title: { width: 160, height: 32 },
  subtitle: { width: 180, height: 24 },
  list: { width: 280, height: 120 },
};

interface Props {
  block: CoursesBlock;
  index: number;
  total: number;
}

export function CoursesBlockView({ block, index, total }: Props) {
  const selected = useBuilderStore((s) => s.selectedBlockId === block.id);
  const preview = useBuilderStore((s) => s.preview);
  const device = useBuilderStore((s) => s.device);
  const selectBlock = useBuilderStore((s) => s.selectBlock);
  const updateContent = useBuilderStore((s) => s.updateContent);
  const updateCoursesItem = useBuilderStore((s) => s.updateCoursesItem);
  const setElementBox = useBuilderStore((s) => s.setElementBox);

  const [editingKey, setEditingKey] = useState<string | null>(null);
  const interactive = !preview;
  const boundsSelector = `[data-block-id="${CSS.escape(block.id)}"]`;

  const isElementEditing = (id: CoursesElementId): boolean => {
    if (!editingKey) return false;
    if (editingKey === id) return true;
    if (id === 'list' && editingKey.startsWith('crs:')) return true;
    return false;
  };

  const renderElement = (
    id: CoursesElementId,
    node: ReactNode,
    extra?: { fullWidth?: boolean; lockAspectRatio?: boolean },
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
        lockAspectRatio={extra?.lockAspectRatio}
        disabled={!interactive || activeEdit}
        raised={activeEdit}
        onChange={(box) => setElementBox(block.id, id, box)}
      >
        {node}
      </ResizableElement>
    );
  };

  const renderText = (id: CoursesTextId, className: string) => (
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
    item: CoursesItem,
    field: CoursesItemField,
    className: string,
  ) => {
    const key = `crs:${item.id}:${field}`;
    const baseSize = ITEM_FIELD_SIZES[field];

    return (
      <RichText
        key={key}
        value={item[field]}
        onChange={(html) =>
          updateCoursesItem(
            block.id,
            item.id,
            { [field]: html },
            `courses:item:${field}:${block.id}:${item.id}`,
          )
        }
        editable={interactive}
        editing={interactive && editingKey === key}
        onEditingChange={(e) => setEditingKey(e ? key : null)}
        baseSize={baseSize}
        className={className}
      />
    );
  };

  return (
    <div data-selected={selected && interactive} onPointerDown={() => selectBlock(block.id)}>
      <CoursesSection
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
