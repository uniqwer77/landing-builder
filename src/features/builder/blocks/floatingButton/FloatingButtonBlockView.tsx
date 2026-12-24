import type { ReactNode } from 'react';
import { FloatingButtonSection } from '../../../../../core/FloatingButtonSection';
import type {
  FloatingButtonBlock,
  FloatingButtonElementId,
  Size,
} from '../../../../../core/types';
import { BlockToolbar } from '../../components/BlockToolbar';
import { ResizableElement } from '../../components/ResizableElement';
import { useBuilderStore } from '../../store/builderStore';
import '../../../../../core/floatingButton.css';

const MIN_SIZE: Record<FloatingButtonElementId, Size> = {
  button: { width: 48, height: 48 },
};

interface Props {
  block: FloatingButtonBlock;
  index: number;
  total: number;
}

export function FloatingButtonBlockView({ block, index, total }: Props) {
  const selected = useBuilderStore((s) => s.selectedBlockId === block.id);
  const preview = useBuilderStore((s) => s.preview);
  const selectBlock = useBuilderStore((s) => s.selectBlock);
  const setElementBox = useBuilderStore((s) => s.setElementBox);

  const interactive = !preview;
  const boundsSelector = `[data-block-id="${CSS.escape(block.id)}"]`;

  const renderElement = (
    id: FloatingButtonElementId,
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
      align={block.position === 'right' ? 'right' : 'left'}
      fullWidth={extra?.fullWidth}
      disabled={!interactive}
      onChange={(box) => setElementBox(block.id, id, box)}
    >
      {node}
    </ResizableElement>
  );

  return (
    <div
      className="cv-block-frame"
      data-selected={selected && interactive ? 'true' : undefined}
      onPointerDown={() => interactive && selectBlock(block.id)}
    >
      <FloatingButtonSection
        block={block}
        renderElement={renderElement}
        editorMode
        toolbar={
          selected && interactive ? (
            <BlockToolbar block={block} index={index} total={total} />
          ) : null
        }
      />
    </div>
  );
}
