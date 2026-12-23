import { useState } from 'react';
import { PopupSection } from '../../../../../core/PopupSection';
import type { PopupBlock, PopupTextId } from '../../../../../core/types';
import { BlockToolbar } from '../../components/BlockToolbar';
import { RichText } from '../../editor/RichText';
import { useBuilderStore } from '../../store/builderStore';
import '../../../../../core/popup.css';

const TEXT_BASE_SIZES: Record<PopupTextId, number> = {
  title: 26,
  text: 15,
  buttonText: 15,
  note: 11.5,
};

interface Props {
  block: PopupBlock;
  index: number;
  total: number;
}

export function PopupBlockView({ block, index, total }: Props) {
  const selected = useBuilderStore((s) => s.selectedBlockId === block.id);
  const preview = useBuilderStore((s) => s.preview);
  const selectBlock = useBuilderStore((s) => s.selectBlock);
  const updateContent = useBuilderStore((s) => s.updateContent);

  const [editingKey, setEditingKey] = useState<PopupTextId | null>(null);
  const interactive = !preview;

  const renderText = (id: PopupTextId, className: string) => (
    <RichText
      value={block.content[id]}
      onChange={(html) => updateContent(block.id, id, html)}
      editable={interactive}
      editing={interactive && editingKey === id}
      onEditingChange={(editing) => setEditingKey(editing ? id : null)}
      baseSize={TEXT_BASE_SIZES[id]}
      className={className}
    />
  );

  return (
    <PopupSection
      block={block}
      editorMode
      renderText={renderText}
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
    </PopupSection>
  );
}
