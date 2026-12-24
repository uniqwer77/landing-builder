import { useState, type ReactNode } from 'react';
import { ReviewsSection, type ReviewsItemField } from '../../../../../core/ReviewsSection';
import type {
  ReviewsBlock,
  ReviewsElementId,
  ReviewsItem,
  ReviewsTextId,
  Size,
} from '../../../../../core/types';
import { BlockToolbar } from '../../components/BlockToolbar';
import { ResizableElement } from '../../components/ResizableElement';
import { RichText } from '../../editor/RichText';
import { useBuilderStore, type DeviceMode } from '../../store/builderStore';
import '../../../../../core/reviews.css';

const TEXT_SIZES_BY_DEVICE: Record<DeviceMode, Record<ReviewsTextId, number>> = {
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

const MIN_SIZE: Record<ReviewsElementId, Size> = {
  eyebrow: { width: 64, height: 20 },
  title: { width: 160, height: 32 },
  subtitle: { width: 180, height: 24 },
  grid: { width: 280, height: 140 },
};

interface Props {
  block: ReviewsBlock;
  index: number;
  total: number;
}

export function ReviewsBlockView({ block, index, total }: Props) {
  const selected = useBuilderStore((s) => s.selectedBlockId === block.id);
  const preview = useBuilderStore((s) => s.preview);
  const device = useBuilderStore((s) => s.device);
  const selectBlock = useBuilderStore((s) => s.selectBlock);
  const updateContent = useBuilderStore((s) => s.updateContent);
  const updateReviewsItem = useBuilderStore((s) => s.updateReviewsItem);
  const setElementBox = useBuilderStore((s) => s.setElementBox);

  const [editingKey, setEditingKey] = useState<string | null>(null);
  const interactive = !preview;
  const boundsSelector = `[data-block-id="${CSS.escape(block.id)}"]`;

  const isElementEditing = (id: ReviewsElementId): boolean => {
    if (!editingKey) return false;
    if (editingKey === id) return true;
    if (id === 'grid' && editingKey.startsWith('rev:')) return true;
    return false;
  };

  const renderElement = (
    id: ReviewsElementId,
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

  const renderText = (id: ReviewsTextId, className: string) => (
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

  const getItemFieldSize = (field: ReviewsItemField): number => {
    switch (field) {
      case 'text':
        return block.layout === 'grid2' ? 17 : 15.5;
      case 'name':
        return 14.5;
      case 'role':
        return 12.5;
      case 'sourceLabel':
        return 13;
    }
  };

  const renderItemField = (
    item: ReviewsItem,
    field: ReviewsItemField,
    className: string,
  ) => {
    const key = `rev:${item.id}:${field}`;
    return (
      <RichText
        key={key}
        value={item[field]}
        onChange={(html) =>
          updateReviewsItem(
            block.id,
            item.id,
            { [field]: html },
            `reviews:item:${field}:${block.id}:${item.id}`,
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
      <ReviewsSection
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
