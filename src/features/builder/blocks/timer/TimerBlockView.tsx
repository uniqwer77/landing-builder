import { useState, type ReactNode } from 'react';
import { TimerSection } from '../../../../../core/TimerSection';
import type {
  Size,
  TimerBlock,
  TimerElementId,
  TimerTextId,
} from '../../../../../core/types';
import { BlockToolbar } from '../../components/BlockToolbar';
import { ResizableElement } from '../../components/ResizableElement';
import { RichText } from '../../editor/RichText';
import { useBuilderStore, type DeviceMode } from '../../store/builderStore';
import '../../../../../core/timer.css';

const TEXT_SIZES_BY_DEVICE: Record<DeviceMode, Record<TimerTextId, number>> = {
  desktop: {
    title: 34,
    subtitle: 17,
    buttonText: 16.5,
    expiredText: 17,
  },
  tablet: {
    title: 30,
    subtitle: 17,
    buttonText: 16.5,
    expiredText: 17,
  },
  mobile: {
    title: 26,
    subtitle: 17,
    buttonText: 16.5,
    expiredText: 16,
  },
};

const MIN_SIZE: Record<TimerElementId, Size> = {
  title: { width: 160, height: 32 },
  subtitle: { width: 180, height: 24 },
  timer: { width: 280, height: 84 },
  button: { width: 140, height: 48 },
};

interface Props {
  block: TimerBlock;
  index: number;
  total: number;
}

export function TimerBlockView({ block, index, total }: Props) {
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
    id: TimerElementId,
    node: ReactNode,
    extra?: { fullWidth?: boolean; lockAspectRatio?: boolean },
  ) => {
    const activeEdit =
      editingKey === id ||
      (id === 'button' && editingKey === 'buttonText') ||
      (id === 'timer' && editingKey === 'expiredText');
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

  const renderText = (id: TimerTextId, className: string) => (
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
      <TimerSection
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
