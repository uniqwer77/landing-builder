import { useState, type ReactNode } from 'react';
import { FullImageSection } from '../../../../../core/FullImageSection';
import type {
  FullImageBlock,
  FullImageElementId,
  FullImageTextId,
  Size,
} from '../../../../../core/types';
import { BlockToolbar } from '../../components/BlockToolbar';
import { ResizableElement } from '../../components/ResizableElement';
import { RichText } from '../../editor/RichText';
import { useBuilderStore, type DeviceMode } from '../../store/builderStore';
import '../../../../../core/fullImage.css';

const TEXT_SIZES_BY_DEVICE: Record<DeviceMode, Record<FullImageTextId, number>> = {
  desktop: {
    eyebrow: 13,
    title: 40,
    subtitle: 18,
    buttonText: 16.5,
  },
  tablet: {
    eyebrow: 13,
    title: 34,
    subtitle: 18,
    buttonText: 16.5,
  },
  mobile: {
    eyebrow: 13,
    title: 26,
    subtitle: 18,
    buttonText: 16.5,
  },
};

const MIN_SIZE: Record<FullImageElementId, Size> = {
  eyebrow: { width: 80, height: 20 },
  title: { width: 160, height: 32 },
  subtitle: { width: 160, height: 24 },
  button: { width: 140, height: 44 },
};

interface Props {
  block: FullImageBlock;
  index: number;
  total: number;
}

export function FullImageBlockView({ block, index, total }: Props) {
  const selected = useBuilderStore((s) => s.selectedBlockId === block.id);
  const preview = useBuilderStore((s) => s.preview);
  const device = useBuilderStore((s) => s.device);
  const selectBlock = useBuilderStore((s) => s.selectBlock);
  const updateContent = useBuilderStore((s) => s.updateContent);
  const setElementBox = useBuilderStore((s) => s.setElementBox);

  const [editingId, setEditingId] = useState<FullImageTextId | null>(null);
  const interactive = !preview;
  const boundsSelector = `[data-block-id="${CSS.escape(block.id)}"]`;

  const isElementEditing = (id: FullImageElementId): boolean => {
    if (!editingId) return false;
    if (id === 'button') return editingId === 'buttonText';
    return editingId === id;
  };

  const renderElement = (
    id: FullImageElementId,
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
        align={block.align === 'center' ? 'center' : 'start'}
        fullWidth={extra?.fullWidth}
        disabled={!interactive || activeEdit}
        raised={activeEdit}
        onChange={(box) => setElementBox(block.id, id, box)}
      >
        {node}
      </ResizableElement>
    );
  };

  const renderText = (id: FullImageTextId, className: string) => (
    <RichText
      value={block.content[id]}
      onChange={(html) => updateContent(block.id, id, html)}
      editable={interactive}
      editing={interactive && editingId === id}
      onEditingChange={(e) => setEditingId(e ? id : null)}
      baseSize={TEXT_SIZES_BY_DEVICE[device][id]}
      className={className}
    />
  );

  return (
    <div
      className="cv-block-frame"
      data-selected={selected && interactive ? 'true' : undefined}
      onPointerDown={() => interactive && selectBlock(block.id)}
    >
      <FullImageSection
        block={block}
        renderElement={renderElement}
        renderText={renderText}
        editorMode={interactive}
        toolbar={
          selected && interactive ? (
            <BlockToolbar block={block} index={index} total={total} />
          ) : null
        }
      />
    </div>
  );
}
