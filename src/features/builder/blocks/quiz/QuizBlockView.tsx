import { useState, type ReactNode } from 'react';
import { QuizSection } from '../../../../../core/QuizSection';
import type {
  QuizBlock,
  QuizElementId,
  QuizTextId,
  Size,
} from '../../../../../core/types';
import { BlockToolbar } from '../../components/BlockToolbar';
import { ResizableElement } from '../../components/ResizableElement';
import { RichText } from '../../editor/RichText';
import { useBuilderStore, type DeviceMode } from '../../store/builderStore';
import '../../../../../core/quiz.css';

const TEXT_SIZES_BY_DEVICE: Record<DeviceMode, Record<QuizTextId, number>> = {
  desktop: {
    eyebrow: 13,
    title: 42,
    subtitle: 18,
    finalTitle: 26,
    finalText: 16,
    finalButton: 16.5,
    doneTitle: 26,
    doneText: 16,
  },
  tablet: {
    eyebrow: 13,
    title: 36,
    subtitle: 17,
    finalTitle: 24,
    finalText: 16,
    finalButton: 16.5,
    doneTitle: 24,
    doneText: 16,
  },
  mobile: {
    eyebrow: 13,
    title: 30,
    subtitle: 15,
    finalTitle: 22,
    finalText: 15,
    finalButton: 16,
    doneTitle: 22,
    doneText: 15,
  },
};

const MIN_SIZE: Record<QuizElementId, Size> = {
  eyebrow: { width: 80, height: 20 },
  title: { width: 180, height: 34 },
  subtitle: { width: 180, height: 28 },
  bullets: { width: 200, height: 60 },
  card: { width: 260, height: 260 },
};

interface Props {
  block: QuizBlock;
  index: number;
  total: number;
}

export function QuizBlockView({ block, index, total }: Props) {
  const selected = useBuilderStore((s) => s.selectedBlockId === block.id);
  const preview = useBuilderStore((s) => s.preview);
  const device = useBuilderStore((s) => s.device);
  const selectBlock = useBuilderStore((s) => s.selectBlock);
  const updateContent = useBuilderStore((s) => s.updateContent);
  const setElementBox = useBuilderStore((s) => s.setElementBox);

  const [editingKey, setEditingKey] = useState<string | null>(null);
  const interactive = !preview;
  const boundsSelector = `[data-block-id="${CSS.escape(block.id)}"]`;

  const isElementEditing = (id: QuizElementId): boolean => {
    if (!editingKey) return false;
    if (editingKey === id) return true;
    if (
      id === 'card' &&
      (editingKey === 'finalTitle' ||
        editingKey === 'finalText' ||
        editingKey === 'finalButton' ||
        editingKey === 'doneTitle' ||
        editingKey === 'doneText')
    ) {
      return true;
    }
    return false;
  };

  const renderElement = (
    id: QuizElementId,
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
        align={block.layout === 'split' ? 'left' : 'center'}
        fullWidth={extra?.fullWidth}
        disabled={!interactive || activeEdit}
        raised={activeEdit}
        onChange={(box) => setElementBox(block.id, id, box)}
      >
        {node}
      </ResizableElement>
    );
  };

  const renderText = (id: QuizTextId, className: string) => (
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
      <QuizSection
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
