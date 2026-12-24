import { EyeOff } from 'lucide-react';
import { HtmlSection } from '../../../../../core/HtmlSection';
import type { HtmlBlock } from '../../../../../core/types';
import { BlockToolbar } from '../../components/BlockToolbar';
import { useBuilderStore } from '../../store/builderStore';
import '../../../../../core/html.css';

interface Props {
  block: HtmlBlock;
  index: number;
  total: number;
}

export function HtmlBlockView({ block, index, total }: Props) {
  const selected = useBuilderStore((s) => s.selectedBlockId === block.id);
  const preview = useBuilderStore((s) => s.preview);
  const selectBlock = useBuilderStore((s) => s.selectBlock);

  const interactive = !preview;

  return (
    <HtmlSection
      block={block}
      showEmptyPlaceholder
      wrapperProps={{
        'data-block-id': block.id,
        'data-selected': selected && interactive ? 'true' : undefined,
        'data-hidden': block.hidden ? 'true' : undefined,
        onPointerDown: interactive ? () => selectBlock(block.id) : undefined,
      } as React.HTMLAttributes<HTMLElement>}
    >
      {block.hidden && interactive && (
        <span className="ht-hidden-badge">
          <EyeOff size={12} /> Скрыт в превью
        </span>
      )}

      {selected && interactive && (
        <BlockToolbar block={block} index={index} total={total} />
      )}
    </HtmlSection>
  );
}
