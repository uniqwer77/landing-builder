import { DividerSection } from '../../../../../core/DividerSection';
import type { DividerBlock } from '../../../../../core/types';
import { BlockToolbar } from '../../components/BlockToolbar';
import { useBuilderStore } from '../../store/builderStore';
import '../../../../../core/divider.css';

interface Props {
  block: DividerBlock;
  index: number;
  total: number;
}

export function DividerBlockView({ block, index, total }: Props) {
  const selected = useBuilderStore((s) => s.selectedBlockId === block.id);
  const preview = useBuilderStore((s) => s.preview);
  const selectBlock = useBuilderStore((s) => s.selectBlock);

  const interactive = !preview;

  return (
    <DividerSection
      block={block}
      wrapperProps={{
        'data-block-id': block.id,
        'data-selected': selected && interactive ? 'true' : undefined,
        'data-hidden': block.hidden ? 'true' : undefined,
        onPointerDown: interactive ? () => selectBlock(block.id) : undefined,
      } as React.HTMLAttributes<HTMLElement>}
    >
      {selected && interactive && (
        <BlockToolbar block={block} index={index} total={total} />
      )}
    </DividerSection>
  );
}
