import { useState, type ReactNode } from 'react';
import { CalculatorSection } from '../../../../../core/CalculatorSection';
import type {
  CalculatorBlock,
  CalculatorElementId,
  CalculatorTextId,
  Size,
} from '../../../../../core/types';
import { BlockToolbar } from '../../components/BlockToolbar';
import { ResizableElement } from '../../components/ResizableElement';
import { RichText } from '../../editor/RichText';
import { useBuilderStore, type DeviceMode } from '../../store/builderStore';
import '../../../../../core/calculator.css';

const TEXT_SIZES_BY_DEVICE: Record<DeviceMode, Record<CalculatorTextId, number>> = {
  desktop: {
    title: 42,
    subtitle: 18,
    sliderLabel: 15,
    resultLabel: 13,
    buttonText: 16.5,
  },
  tablet: {
    title: 36,
    subtitle: 17,
    sliderLabel: 15,
    resultLabel: 13,
    buttonText: 16.5,
  },
  mobile: {
    title: 30,
    subtitle: 15,
    sliderLabel: 15,
    resultLabel: 13,
    buttonText: 16.5,
  },
};

const MIN_SIZE: Record<CalculatorElementId, Size> = {
  title: { width: 180, height: 34 },
  subtitle: { width: 180, height: 26 },
  card: { width: 280, height: 220 },
};

interface Props {
  block: CalculatorBlock;
  index: number;
  total: number;
}

export function CalculatorBlockView({ block, index, total }: Props) {
  const selected = useBuilderStore((s) => s.selectedBlockId === block.id);
  const preview = useBuilderStore((s) => s.preview);
  const device = useBuilderStore((s) => s.device);
  const selectBlock = useBuilderStore((s) => s.selectBlock);
  const updateContent = useBuilderStore((s) => s.updateContent);
  const setElementBox = useBuilderStore((s) => s.setElementBox);

  const [editingKey, setEditingKey] = useState<string | null>(null);
  const interactive = !preview;
  const boundsSelector = `[data-block-id="${CSS.escape(block.id)}"]`;

  const isElementEditing = (id: CalculatorElementId): boolean => {
    if (!editingKey) return false;
    if (editingKey === id) return true;
    if (
      id === 'card' &&
      (editingKey === 'sliderLabel' ||
        editingKey === 'resultLabel' ||
        editingKey === 'buttonText')
    ) {
      return true;
    }
    return false;
  };

  const renderElement = (
    id: CalculatorElementId,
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
        align="center"
        fullWidth={extra?.fullWidth}
        disabled={!interactive || activeEdit}
        raised={activeEdit}
        onChange={(box) => setElementBox(block.id, id, box)}
      >
        {node}
      </ResizableElement>
    );
  };

  const renderText = (id: CalculatorTextId, className: string) => (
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
      <CalculatorSection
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
