import { useState, type ReactNode } from 'react';
import { GuaranteeSection } from '../../../../../core/GuaranteeSection';
import type {
  GuaranteeBlock,
  GuaranteeElementId,
  GuaranteeTextId,
  Size,
} from '../../../../../core/types';
import { BlockToolbar } from '../../components/BlockToolbar';
import { ResizableElement } from '../../components/ResizableElement';
import { RichText } from '../../editor/RichText';
import { useBuilderStore, type DeviceMode } from '../../store/builderStore';
import '../../../../../core/guarantee.css';

const TEXT_SIZES_BY_DEVICE: Record<DeviceMode, Record<GuaranteeTextId, number>> = {
  desktop: {
    title: 32,
    description: 16.5,
  },
  tablet: {
    title: 28,
    description: 16,
  },
  mobile: {
    title: 25,
    description: 16.5,
  },
};

const MIN_SIZE: Record<GuaranteeElementId, Size> = {
  card: { width: 280, height: 140 },
};

interface Props {
  block: GuaranteeBlock;
  index: number;
  total: number;
}

export function GuaranteeBlockView({ block, index, total }: Props) {
  const selected = useBuilderStore((s) => s.selectedBlockId === block.id);
  const preview = useBuilderStore((s) => s.preview);
  const device = useBuilderStore((s) => s.device);
  const selectBlock = useBuilderStore((s) => s.selectBlock);
  const updateContent = useBuilderStore((s) => s.updateContent);
  const setElementBox = useBuilderStore((s) => s.setElementBox);

  const [editingKey, setEditingKey] = useState<string | null>(null);
  const interactive = !preview;
  const boundsSelector = `[data-block-id="${CSS.escape(block.id)}"]`;

  const isCardEditing = editingKey === 'title' || editingKey === 'description';

  const renderElement = (
    id: GuaranteeElementId,
    node: ReactNode,
    extra?: { fullWidth?: boolean },
  ) => (
    <ResizableElement
      elementId={id}
      bounds={boundsSelector}
      offset={block.offsets[id]}
      size={block.sizes[id]}
      minWidth={MIN_SIZE[id].width}
      minHeight={MIN_SIZE[id].height}
      align="center"
      fullWidth={extra?.fullWidth}
      disabled={!interactive || isCardEditing}
      raised={isCardEditing}
      onChange={(box) => setElementBox(block.id, id, box)}
    >
      {node}
    </ResizableElement>
  );

  const renderText = (id: GuaranteeTextId, className: string) => (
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
    <div
      className="cv-block-frame"
      data-selected={selected && interactive ? 'true' : undefined}
      onPointerDown={() => interactive && selectBlock(block.id)}
    >
      <GuaranteeSection
        block={block}
        renderText={renderText}
        renderElement={renderElement}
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
