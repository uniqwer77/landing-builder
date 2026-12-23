import { useState, type ReactNode } from 'react';
import { SubscribeSection } from '../../../../../core/SubscribeSection';
import type {
  Size,
  SubscribeBlock,
  SubscribeElementId,
  SubscribeTextId,
} from '../../../../../core/types';
import { BlockToolbar } from '../../components/BlockToolbar';
import { ResizableElement } from '../../components/ResizableElement';
import { RichText } from '../../editor/RichText';
import { useBuilderStore, type DeviceMode } from '../../store/builderStore';
import '../../../../../core/subscribe.css';

const TEXT_SIZES_BY_DEVICE: Record<DeviceMode, Record<SubscribeTextId, number>> = {
  desktop: {
    title: 34,
    description: 17,
    buttonText: 16.5,
    note: 12.5,
  },
  tablet: {
    title: 30,
    description: 17,
    buttonText: 16.5,
    note: 12.5,
  },
  mobile: {
    title: 26,
    description: 17,
    buttonText: 16.5,
    note: 12.5,
  },
};

const MIN_SIZE: Record<SubscribeElementId, Size> = {
  title: { width: 160, height: 32 },
  description: { width: 180, height: 26 },
  form: { width: 260, height: 54 },
  note: { width: 140, height: 18 },
};

interface Props {
  block: SubscribeBlock;
  index: number;
  total: number;
}

export function SubscribeBlockView({ block, index, total }: Props) {
  const selected = useBuilderStore((s) => s.selectedBlockId === block.id);
  const preview = useBuilderStore((s) => s.preview);
  const device = useBuilderStore((s) => s.device);
  const selectBlock = useBuilderStore((s) => s.selectBlock);
  const updateContent = useBuilderStore((s) => s.updateContent);
  const setElementBox = useBuilderStore((s) => s.setElementBox);

  const [editingKey, setEditingKey] = useState<string | null>(null);
  const interactive = !preview;
  const boundsSelector = `[data-block-id="${CSS.escape(block.id)}"]`;

  const isElementEditing = (id: SubscribeElementId): boolean => {
    if (!editingKey) return false;
    if (editingKey === id) return true;
    if (id === 'form' && editingKey === 'buttonText') return true;
    return false;
  };

  const renderElement = (
    id: SubscribeElementId,
    node: ReactNode,
    extra?: { fullWidth?: boolean; align?: 'start' | 'center' },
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
        align={extra?.align ?? 'center'}
        fullWidth={extra?.fullWidth}
        disabled={!interactive || activeEdit}
        raised={activeEdit}
        onChange={(box) => setElementBox(block.id, id, box)}
      >
        {node}
      </ResizableElement>
    );
  };

  const renderText = (id: SubscribeTextId, className: string) => (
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
      <SubscribeSection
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
