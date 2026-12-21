import { useState, type ReactNode } from 'react';
import { CtaSection } from '../../../../../core/CtaSection';
import type { CtaBlock, CtaElementId, CtaTextId, Size } from '../../../../../core/types';
import { BlockToolbar } from '../../components/BlockToolbar';
import { ResizableElement } from '../../components/ResizableElement';
import { RichText } from '../../editor/RichText';
import { useBuilderStore, type DeviceMode } from '../../store/builderStore';
import '../../../../../core/cta.css';

const TEXT_SIZES_BY_DEVICE: Record<DeviceMode, Record<CtaTextId, number>> = {
  desktop: {
    title: 38,
    subtitle: 18,
    buttonText: 16.5,
  },
  tablet: {
    title: 32,
    subtitle: 18,
    buttonText: 16.5,
  },
  mobile: {
    title: 27,
    subtitle: 18,
    buttonText: 16.5,
  },
};

const MIN_SIZE: Record<CtaElementId, Size> = {
  title: { width: 160, height: 32 },
  subtitle: { width: 180, height: 24 },
  button: { width: 180, height: 54 },
};

interface Props {
  block: CtaBlock;
  index: number;
  total: number;
}

export function CtaBlockView({ block, index, total }: Props) {
  const selected = useBuilderStore((s) => s.selectedBlockId === block.id);
  const preview = useBuilderStore((s) => s.preview);
  const device = useBuilderStore((s) => s.device);
  const selectBlock = useBuilderStore((s) => s.selectBlock);
  const updateContent = useBuilderStore((s) => s.updateContent);
  const setElementBox = useBuilderStore((s) => s.setElementBox);

  const [editingKey, setEditingKey] = useState<CtaTextId | null>(null);
  const interactive = !preview;
  const boundsSelector = `[data-block-id="${CSS.escape(block.id)}"]`;
  const elementAlign = block.layout === 'row' && device !== 'mobile' ? 'start' : 'center';

  const isElementEditing = (id: CtaElementId): boolean => {
    if (!editingKey) return false;
    if (id === 'button') return editingKey === 'buttonText';
    return editingKey === id;
  };

  const renderElement = (
    id: CtaElementId,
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
        align={elementAlign}
        disabled={!interactive || activeEdit}
        raised={activeEdit}
        onChange={(box) => setElementBox(block.id, id, box)}
        {...extra}
      >
        {node}
      </ResizableElement>
    );
  };

  const renderText = (id: CtaTextId, className: string) => (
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
      <CtaSection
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
