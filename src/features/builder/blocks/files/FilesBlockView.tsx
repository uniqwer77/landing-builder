import { useState, type ReactNode } from 'react';
import { FilesSection } from '../../../../../core/FilesSection';
import type {
  FilesBlock,
  FilesElementId,
  FilesItem,
  FilesTextId,
  Size,
} from '../../../../../core/types';
import { BlockToolbar } from '../../components/BlockToolbar';
import { ResizableElement } from '../../components/ResizableElement';
import { RichText } from '../../editor/RichText';
import { useBuilderStore, type DeviceMode } from '../../store/builderStore';
import '../../../../../core/files.css';

const TEXT_SIZES_BY_DEVICE: Record<DeviceMode, Record<FilesTextId, number>> = {
  desktop: {
    title: 42,
    subtitle: 16,
  },
  tablet: {
    title: 34,
    subtitle: 16,
  },
  mobile: {
    title: 30,
    subtitle: 16,
  },
};

const MIN_SIZE: Record<FilesElementId, Size> = {
  title: { width: 160, height: 32 },
  subtitle: { width: 180, height: 28 },
  list: { width: 240, height: 80 },
};

interface Props {
  block: FilesBlock;
  index: number;
  total: number;
}

export function FilesBlockView({ block, index, total }: Props) {
  const selected = useBuilderStore((s) => s.selectedBlockId === block.id);
  const preview = useBuilderStore((s) => s.preview);
  const device = useBuilderStore((s) => s.device);
  const selectBlock = useBuilderStore((s) => s.selectBlock);
  const updateContent = useBuilderStore((s) => s.updateContent);
  const updateFilesItem = useBuilderStore((s) => s.updateFilesItem);
  const setElementBox = useBuilderStore((s) => s.setElementBox);

  const [editingKey, setEditingKey] = useState<string | null>(null);
  const interactive = !preview;
  const boundsSelector = `[data-block-id="${CSS.escape(block.id)}"]`;

  const isElementEditing = (id: FilesElementId): boolean => {
    if (!editingKey) return false;
    if (editingKey === id) return true;
    if (id === 'list' && editingKey.startsWith('flItem:')) return true;
    return false;
  };

  const renderElement = (
    id: FilesElementId,
    node: ReactNode,
    extra?: { fullWidth?: boolean; align?: 'left' | 'center' },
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
        align={extra?.align === 'left' ? 'start' : 'center'}
        fullWidth={extra?.fullWidth}
        disabled={!interactive || activeEdit}
        raised={activeEdit}
        onChange={(box) => setElementBox(block.id, id, box)}
      >
        {node}
      </ResizableElement>
    );
  };

  const renderText = (id: FilesTextId, className: string) => (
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
    item: FilesItem,
    field: 'title' | 'meta',
    className: string,
  ) => {
    const key = `flItem:${item.id}:${field}`;
    return (
      <RichText
        key={key}
        value={item[field]}
        onChange={(html) =>
          updateFilesItem(
            block.id,
            item.id,
            { [field]: html },
            `files:item:${field}:${block.id}:${item.id}`,
          )
        }
        editable={interactive}
        editing={interactive && editingKey === key}
        onEditingChange={(e) => setEditingKey(e ? key : null)}
        baseSize={field === 'title' ? 17 : 13}
        className={className}
      />
    );
  };

  return (
    <div data-selected={selected && interactive} onPointerDown={() => selectBlock(block.id)}>
      <FilesSection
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
