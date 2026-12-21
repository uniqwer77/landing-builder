import { useState, type ReactNode } from 'react';
import { HeadingSection } from '../../../../../core/HeadingSection';
import type {
  HeadingBlock,
  HeadingElementId,
  HeadingTextId,
  Size,
} from '../../../../../core/types';
import { BlockToolbar } from '../../components/BlockToolbar';
import { ResizableElement } from '../../components/ResizableElement';
import { RichText } from '../../editor/RichText';
import { useBuilderStore, type DeviceMode } from '../../store/builderStore';
import '../../../../../core/heading.css';

const TEXT_SIZES_BY_DEVICE: Record<DeviceMode, Record<HeadingTextId, number>> = {
  desktop: {
    eyebrow: 13,
    title: 38,
    subtitle: 18,
  },
  tablet: {
    eyebrow: 13,
    title: 34,
    subtitle: 18,
  },
  mobile: {
    eyebrow: 13,
    title: 28,
    subtitle: 18,
  },
};

const BIG_TEXT_SIZES_BY_DEVICE: Record<DeviceMode, Record<HeadingTextId, number>> = {
  desktop: {
    eyebrow: 13,
    title: 64,
    subtitle: 20,
  },
  tablet: {
    eyebrow: 13,
    title: 48,
    subtitle: 20,
  },
  mobile: {
    eyebrow: 13,
    title: 38,
    subtitle: 20,
  },
};

const MIN_SIZE: Record<HeadingElementId, Size> = {
  eyebrow: { width: 64, height: 20 },
  title: { width: 160, height: 32 },
  subtitle: { width: 180, height: 24 },
};

interface Props {
  block: HeadingBlock;
  index: number;
  total: number;
}

export function HeadingBlockView({ block, index, total }: Props) {
  const selected = useBuilderStore((s) => s.selectedBlockId === block.id);
  const preview = useBuilderStore((s) => s.preview);
  const device = useBuilderStore((s) => s.device);
  const selectBlock = useBuilderStore((s) => s.selectBlock);
  const updateContent = useBuilderStore((s) => s.updateContent);
  const setElementBox = useBuilderStore((s) => s.setElementBox);

  const [editingKey, setEditingKey] = useState<HeadingTextId | null>(null);
  const interactive = !preview;
  const boundsSelector = `[data-block-id="${CSS.escape(block.id)}"]`;
  const align = block.align === 'center' ? 'center' : 'start';
  const sizesMap =
    block.layout === 'big' ? BIG_TEXT_SIZES_BY_DEVICE[device] : TEXT_SIZES_BY_DEVICE[device];

  const renderElement = (
    id: HeadingElementId,
    node: ReactNode,
    extra?: { fullWidth?: boolean; lockAspectRatio?: boolean },
  ) => {
    const activeEdit = editingKey === id;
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

  const renderText = (id: HeadingTextId, className: string) => (
    <RichText
      value={block.content[id]}
      onChange={(html) => updateContent(block.id, id, html)}
      editable={interactive}
      editing={interactive && editingKey === id}
      onEditingChange={(e) => setEditingKey(e ? id : null)}
      baseSize={sizesMap[id]}
      className={className}
    />
  );

  return (
    <div data-selected={selected && interactive} onPointerDown={() => selectBlock(block.id)}>
      <HeadingSection
        block={block}
        editorMode={interactive}
        toolbar={
          selected &&
          interactive && <BlockToolbar block={block} index={index} total={total} />
        }
        renderElement={renderElement}
        renderText={renderText}
      />
    </div>
  );
}
