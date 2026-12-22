import { useState, type ReactNode } from 'react';
import { TextColsSection } from '../../../../../core/TextColsSection';
import type {
  Size,
  TextColsBlock,
  TextColsElementId,
  TextColsItem,
  TextColsTextId,
} from '../../../../../core/types';
import { BlockToolbar } from '../../components/BlockToolbar';
import { ResizableElement } from '../../components/ResizableElement';
import { RichText } from '../../editor/RichText';
import { useBuilderStore, type DeviceMode } from '../../store/builderStore';
import '../../../../../core/textCols.css';

const TEXT_SIZES_BY_DEVICE: Record<DeviceMode, Record<TextColsTextId, number>> = {
  desktop: {
    title: 42,
    subtitle: 18,
    quote: 34,
    authorName: 15.5,
    authorRole: 13.5,
  },
  tablet: {
    title: 36,
    subtitle: 17,
    quote: 28,
    authorName: 15.5,
    authorRole: 13.5,
  },
  mobile: {
    title: 30,
    subtitle: 15,
    quote: 24,
    authorName: 15.5,
    authorRole: 13.5,
  },
};

const QUOTE_LG_SIZE_BY_DEVICE: Record<DeviceMode, number> = {
  desktop: 46,
  tablet: 36,
  mobile: 24,
};

const MIN_SIZE: Record<TextColsElementId, Size> = {
  title: { width: 160, height: 32 },
  subtitle: { width: 180, height: 24 },
  grid: { width: 280, height: 100 },
  quoteCard: { width: 280, height: 120 },
};

interface Props {
  block: TextColsBlock;
  index: number;
  total: number;
}

export function TextColsBlockView({ block, index, total }: Props) {
  const selected = useBuilderStore((s) => s.selectedBlockId === block.id);
  const preview = useBuilderStore((s) => s.preview);
  const device = useBuilderStore((s) => s.device);
  const selectBlock = useBuilderStore((s) => s.selectBlock);
  const updateContent = useBuilderStore((s) => s.updateContent);
  const updateTextColsItem = useBuilderStore((s) => s.updateTextColsItem);
  const setElementBox = useBuilderStore((s) => s.setElementBox);

  const [editingKey, setEditingKey] = useState<string | null>(null);
  const interactive = !preview;
  const boundsSelector = `[data-block-id="${CSS.escape(block.id)}"]`;

  const isElementEditing = (id: TextColsElementId): boolean => {
    if (!editingKey) return false;
    if (editingKey === id) return true;
    if (id === 'grid' && editingKey.startsWith('tc:')) return true;
    if (
      id === 'quoteCard' &&
      (editingKey === 'quote' || editingKey === 'authorName' || editingKey === 'authorRole')
    ) {
      return true;
    }
    return false;
  };

  const renderElement = (
    id: TextColsElementId,
    node: ReactNode,
    extra?: { fullWidth?: boolean; lockAspectRatio?: boolean },
  ) => {
    const activeEdit = isElementEditing(id);
    const align =
      ((id === 'title' || id === 'subtitle') && block.headAlign === 'center') ||
      (id === 'quoteCard' && block.quoteAlign === 'center')
        ? 'center'
        : 'start';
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

  const renderText = (id: TextColsTextId, className: string) => {
    const baseSize =
      id === 'quote' && block.quoteSize === 'lg'
        ? QUOTE_LG_SIZE_BY_DEVICE[device]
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
    item: TextColsItem,
    field: 'title' | 'text',
    className: string,
  ) => {
    const key = `tc:${item.id}:${field}`;
    const baseSize = field === 'title' ? 21 : 16;

    return (
      <RichText
        key={key}
        value={item[field]}
        onChange={(html) =>
          updateTextColsItem(
            block.id,
            item.id,
            { [field]: html },
            `textCols:item:${field}:${block.id}:${item.id}`,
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
      <TextColsSection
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
