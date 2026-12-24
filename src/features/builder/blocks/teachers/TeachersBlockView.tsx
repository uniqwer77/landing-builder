import { useState, type ReactNode } from 'react';
import { TeachersSection } from '../../../../../core/TeachersSection';
import type {
  Size,
  TeachersBlock,
  TeachersElementId,
  TeachersItem,
  TeachersTextId,
} from '../../../../../core/types';
import { BlockToolbar } from '../../components/BlockToolbar';
import { ResizableElement } from '../../components/ResizableElement';
import { RichText } from '../../editor/RichText';
import { useBuilderStore, type DeviceMode } from '../../store/builderStore';
import '../../../../../core/teachers.css';

const TEXT_SIZES_BY_DEVICE: Record<DeviceMode, Record<TeachersTextId, number>> = {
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

const MIN_SIZE: Record<TeachersElementId, Size> = {
  eyebrow: { width: 64, height: 20 },
  title: { width: 160, height: 32 },
  subtitle: { width: 180, height: 24 },
  grid: { width: 280, height: 140 },
};

interface Props {
  block: TeachersBlock;
  index: number;
  total: number;
}

export function TeachersBlockView({ block, index, total }: Props) {
  const selected = useBuilderStore((s) => s.selectedBlockId === block.id);
  const preview = useBuilderStore((s) => s.preview);
  const device = useBuilderStore((s) => s.device);
  const selectBlock = useBuilderStore((s) => s.selectBlock);
  const updateContent = useBuilderStore((s) => s.updateContent);
  const updateTeachersItem = useBuilderStore((s) => s.updateTeachersItem);
  const setElementBox = useBuilderStore((s) => s.setElementBox);

  const [editingKey, setEditingKey] = useState<string | null>(null);
  const interactive = !preview;
  const boundsSelector = `[data-block-id="${CSS.escape(block.id)}"]`;

  const isElementEditing = (id: TeachersElementId): boolean => {
    if (!editingKey) return false;
    if (editingKey === id) return true;
    if (id === 'grid' && editingKey.startsWith('teacher:')) return true;
    return false;
  };

  const renderElement = (
    id: TeachersElementId,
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

  const renderText = (id: TeachersTextId, className: string) => (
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
    item: TeachersItem,
    field: 'name' | 'role' | 'bio',
    className: string,
  ) => {
    const key = `teacher:${item.id}:${field}`;
    const baseSize = field === 'name' ? 20 : field === 'role' ? 13.5 : 14;

    return (
      <RichText
        key={key}
        value={item[field]}
        onChange={(html) =>
          updateTeachersItem(
            block.id,
            item.id,
            { [field]: html },
            `teachers:item:${field}:${block.id}:${item.id}`,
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
      <TeachersSection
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
