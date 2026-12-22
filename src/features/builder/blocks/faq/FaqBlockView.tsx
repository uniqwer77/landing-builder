import { useState, type ReactNode } from 'react';
import { FaqSection, type FaqItemField } from '../../../../../core/FaqSection';
import type {
  FaqBlock,
  FaqElementId,
  FaqItem,
  FaqTextId,
  Size,
} from '../../../../../core/types';
import { BlockToolbar } from '../../components/BlockToolbar';
import { ResizableElement } from '../../components/ResizableElement';
import { RichText } from '../../editor/RichText';
import { useBuilderStore, type DeviceMode } from '../../store/builderStore';
import '../../../../../core/faq.css';

const TEXT_SIZES_BY_DEVICE: Record<DeviceMode, Record<FaqTextId, number>> = {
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

const MIN_SIZE: Record<FaqElementId, Size> = {
  eyebrow: { width: 64, height: 20 },
  title: { width: 160, height: 32 },
  subtitle: { width: 180, height: 24 },
  list: { width: 280, height: 140 },
};

interface Props {
  block: FaqBlock;
  index: number;
  total: number;
}

export function FaqBlockView({ block, index, total }: Props) {
  const selected = useBuilderStore((s) => s.selectedBlockId === block.id);
  const preview = useBuilderStore((s) => s.preview);
  const device = useBuilderStore((s) => s.device);
  const selectBlock = useBuilderStore((s) => s.selectBlock);
  const updateContent = useBuilderStore((s) => s.updateContent);
  const updateFaqItem = useBuilderStore((s) => s.updateFaqItem);
  const setElementBox = useBuilderStore((s) => s.setElementBox);

  const [editingKey, setEditingKey] = useState<string | null>(null);
  const interactive = !preview;
  const boundsSelector = `[data-block-id="${CSS.escape(block.id)}"]`;

  const editingItemId =
    editingKey && editingKey.startsWith('faq:') ? editingKey.split(':')[1] ?? null : null;

  const isElementEditing = (id: FaqElementId): boolean => {
    if (!editingKey) return false;
    if (editingKey === id) return true;
    if (id === 'list' && editingKey.startsWith('faq:')) return true;
    return false;
  };

  const renderElement = (
    id: FaqElementId,
    node: ReactNode,
    extra?: { fullWidth?: boolean; lockAspectRatio?: boolean },
  ) => {
    const activeEdit = isElementEditing(id);
    const align = block.layout === 'split' && id !== 'list' ? 'start' : 'center';
    return (
      <ResizableElement
        elementId={id}
        bounds={boundsSelector}
        offset={block.offsets[id]}
        size={block.sizes[id]}
        minWidth={MIN_SIZE[id].width}
        minHeight={MIN_SIZE[id].height}
        align={align}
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

  const renderText = (id: FaqTextId, className: string) => (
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

  const getItemFieldSize = (field: FaqItemField): number => {
    if (field === 'question') {
      return device === 'mobile' ? 16 : 18;
    }
    return device === 'mobile' ? 14.5 : 15.5;
  };

  const renderItemField = (
    item: FaqItem,
    field: FaqItemField,
    className: string,
  ) => {
    const key = `faq:${item.id}:${field}`;
    return (
      <RichText
        key={key}
        value={item[field]}
        onChange={(html) =>
          updateFaqItem(
            block.id,
            item.id,
            { [field]: html },
            `faq:item:${field}:${block.id}:${item.id}`,
          )
        }
        editable={interactive}
        editing={interactive && editingKey === key}
        onEditingChange={(e) => setEditingKey(e ? key : null)}
        baseSize={getItemFieldSize(field)}
        className={className}
      />
    );
  };

  return (
    <div data-selected={selected && interactive} onPointerDown={() => selectBlock(block.id)}>
      <FaqSection
        block={block}
        editorMode={interactive}
        editingItemId={editingItemId}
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
