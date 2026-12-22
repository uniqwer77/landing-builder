import { useState, type ReactNode } from 'react';
import { GallerySection } from '../../../../../core/GallerySection';
import type {
  GalleryBlock,
  GalleryElementId,
  GalleryTextId,
  Size,
} from '../../../../../core/types';
import { BlockToolbar } from '../../components/BlockToolbar';
import { ResizableElement } from '../../components/ResizableElement';
import { RichText } from '../../editor/RichText';
import { useBuilderStore, type DeviceMode } from '../../store/builderStore';
import '../../../../../core/gallery.css';

const TEXT_SIZES_BY_DEVICE: Record<DeviceMode, Record<GalleryTextId, number>> = {
  desktop: {
    title: 42,
    subtitle: 18,
  },
  tablet: {
    title: 36,
    subtitle: 17,
  },
  mobile: {
    title: 30,
    subtitle: 15,
  },
};

const MIN_SIZE: Record<GalleryElementId, Size> = {
  title: { width: 160, height: 32 },
  subtitle: { width: 180, height: 24 },
  gallery: { width: 280, height: 140 },
};

interface Props {
  block: GalleryBlock;
  index: number;
  total: number;
}

export function GalleryBlockView({ block, index, total }: Props) {
  const selected = useBuilderStore((s) => s.selectedBlockId === block.id);
  const preview = useBuilderStore((s) => s.preview);
  const device = useBuilderStore((s) => s.device);
  const selectBlock = useBuilderStore((s) => s.selectBlock);
  const updateContent = useBuilderStore((s) => s.updateContent);
  const setElementBox = useBuilderStore((s) => s.setElementBox);

  const [editingKey, setEditingKey] = useState<string | null>(null);
  const interactive = !preview;
  const boundsSelector = `[data-block-id="${CSS.escape(block.id)}"]`;

  const renderElement = (
    id: GalleryElementId,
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

  const renderText = (id: GalleryTextId, className: string) => (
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

  return (
    <div data-selected={selected && interactive} onPointerDown={() => selectBlock(block.id)}>
      <GallerySection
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
