import { useState, type ReactNode } from 'react';
import { SalariesSection } from '../../../../../core/SalariesSection';
import type {
  SalariesBlock,
  SalariesElementId,
  SalariesTextId,
  Size,
} from '../../../../../core/types';
import { BlockToolbar } from '../../components/BlockToolbar';
import { ResizableElement } from '../../components/ResizableElement';
import { RichText } from '../../editor/RichText';
import { useBuilderStore, type DeviceMode } from '../../store/builderStore';
import '../../../../../core/salaries.css';

const TEXT_SIZES_BY_DEVICE: Record<DeviceMode, Record<SalariesTextId, number>> = {
  desktop: {
    title: 42,
    subtitle: 16.5,
  },
  tablet: {
    title: 36,
    subtitle: 16,
  },
  mobile: {
    title: 30,
    subtitle: 15.5,
  },
};

const MIN_SIZE: Record<SalariesElementId, Size> = {
  title: { width: 200, height: 40 },
  subtitle: { width: 180, height: 28 },
  list: { width: 260, height: 120 },
};

interface Props {
  block: SalariesBlock;
  index: number;
  total: number;
}

export function SalariesBlockView({ block, index, total }: Props) {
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
    id: SalariesElementId,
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
      disabled={!interactive || editingKey === id}
      raised={editingKey === id}
      onChange={(box) => setElementBox(block.id, id, box)}
    >
      {node}
    </ResizableElement>
  );

  const renderText = (id: SalariesTextId, className: string) => (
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
      <SalariesSection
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
