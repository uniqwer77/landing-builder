import { useState, type ReactNode } from 'react';
import { MeritsSection } from '../../../../../core/MeritsSection';
import type {
  MeritsBlock,
  MeritsElementId,
  MeritsItem,
  MeritsTextId,
  Size,
} from '../../../../../core/types';
import { BlockToolbar } from '../../components/BlockToolbar';
import { ResizableElement } from '../../components/ResizableElement';
import { RichText } from '../../editor/RichText';
import { useBuilderStore, type DeviceMode } from '../../store/builderStore';
import '../../../../../core/merits.css';

const TEXT_SIZES_BY_DEVICE: Record<DeviceMode, Record<MeritsTextId, number>> = {
  desktop: {
    title: 46,
    subtitle: 16,
    logosLabel: 14,
  },
  tablet: {
    title: 38,
    subtitle: 16,
    logosLabel: 14,
  },
  mobile: {
    title: 32,
    subtitle: 15,
    logosLabel: 14,
  },
};

const ITEM_SIZES_BY_DEVICE: Record<DeviceMode, Record<'heading' | 'text', number>> = {
  desktop: {
    heading: 18,
    text: 18,
  },
  tablet: {
    heading: 17,
    text: 16,
  },
  mobile: {
    heading: 16,
    text: 15,
  },
};

const MIN_SIZE: Record<MeritsElementId, Size> = {
  title: { width: 120, height: 32 },
  subtitle: { width: 160, height: 24 },
  list: { width: 260, height: 84 },
  logos: { width: 260, height: 74 },
};

interface Props {
  block: MeritsBlock;
  index: number;
  total: number;
}

export function MeritsBlockView({ block, index, total }: Props) {
  const selected = useBuilderStore((s) => s.selectedBlockId === block.id);
  const preview = useBuilderStore((s) => s.preview);
  const device = useBuilderStore((s) => s.device);
  const selectBlock = useBuilderStore((s) => s.selectBlock);
  const updateContent = useBuilderStore((s) => s.updateContent);
  const updateMeritsItem = useBuilderStore((s) => s.updateMeritsItem);
  const setElementBox = useBuilderStore((s) => s.setElementBox);

  const [editingKey, setEditingKey] = useState<string | null>(null);
  const interactive = !preview;
  const boundsSelector = `[data-block-id="${CSS.escape(block.id)}"]`;

  const isElementEditing = (id: MeritsElementId): boolean => {
    if (!editingKey) return false;
    if (editingKey === id) return true;
    if (id === 'list' && editingKey.startsWith('merit:')) return true;
    if (id === 'logos' && editingKey === 'logosLabel') return true;
    return false;
  };

  const renderElement = (
    id: MeritsElementId,
    node: ReactNode,
    extra?: { fullWidth?: boolean; lockAspectRatio?: boolean; align?: 'left' | 'center' },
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
        align={extra?.align === 'center' ? 'center' : 'start'}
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

  const renderText = (id: MeritsTextId, className: string) => {
    const baseSize =
      id === 'title' && block.titlePosition === 'top'
        ? device === 'desktop'
          ? 42
          : device === 'tablet'
            ? 36
            : 30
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

  const renderItemField = (
    item: MeritsItem,
    field: 'heading' | 'text',
    className: string,
  ) => {
    const key = `merit:${item.id}:${field}`;
    const baseSize =
      field === 'text' && block.cardStyle !== 'cards' && device === 'desktop'
        ? 16
        : ITEM_SIZES_BY_DEVICE[device][field];

    return (
      <RichText
        key={key}
        value={item[field]}
        onChange={(html) =>
          updateMeritsItem(
            block.id,
            item.id,
            { [field]: html },
            `merits:item:${field}:${block.id}:${item.id}`,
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
      <MeritsSection
        block={block}
        editorMode={interactive}
        editingKey={interactive ? editingKey : null}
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
