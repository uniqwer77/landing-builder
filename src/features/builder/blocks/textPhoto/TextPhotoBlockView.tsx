import { useState, type ReactNode } from 'react';
import {
  TextPhotoSection,
  type TextPhotoFactField,
} from '../../../../../core/TextPhotoSection';
import type {
  Size,
  TextPhotoBlock,
  TextPhotoElementId,
  TextPhotoFact,
  TextPhotoTextId,
} from '../../../../../core/types';
import { BlockToolbar } from '../../components/BlockToolbar';
import { ResizableElement } from '../../components/ResizableElement';
import { RichText } from '../../editor/RichText';
import { useBuilderStore, type DeviceMode } from '../../store/builderStore';
import '../../../../../core/textPhoto.css';

const TEXT_SIZES_BY_DEVICE: Record<DeviceMode, Record<TextPhotoTextId, number>> = {
  desktop: {
    eyebrow: 13,
    title: 40,
    description: 17,
    buttonText: 16.5,
  },
  tablet: {
    eyebrow: 13,
    title: 34,
    description: 17,
    buttonText: 16.5,
  },
  mobile: {
    eyebrow: 13,
    title: 28,
    description: 17,
    buttonText: 16.5,
  },
};

const MIN_SIZE: Record<TextPhotoElementId, Size> = {
  eyebrow: { width: 64, height: 20 },
  title: { width: 160, height: 32 },
  description: { width: 180, height: 32 },
  facts: { width: 180, height: 56 },
  button: { width: 120, height: 42 },
  media: { width: 180, height: 120 },
};

interface Props {
  block: TextPhotoBlock;
  index: number;
  total: number;
}

export function TextPhotoBlockView({ block, index, total }: Props) {
  const selected = useBuilderStore((s) => s.selectedBlockId === block.id);
  const preview = useBuilderStore((s) => s.preview);
  const device = useBuilderStore((s) => s.device);
  const selectBlock = useBuilderStore((s) => s.selectBlock);
  const updateContent = useBuilderStore((s) => s.updateContent);
  const updateTextPhotoFact = useBuilderStore((s) => s.updateTextPhotoFact);
  const setElementBox = useBuilderStore((s) => s.setElementBox);

  const [editingKey, setEditingKey] = useState<string | null>(null);
  const interactive = !preview;
  const boundsSelector = `[data-block-id="${CSS.escape(block.id)}"]`;

  const isElementEditing = (id: TextPhotoElementId): boolean => {
    if (!editingKey) return false;
    if (editingKey === id) return true;
    if (id === 'button' && editingKey === 'buttonText') return true;
    if (id === 'facts' && editingKey.startsWith('tpFact:')) return true;
    return false;
  };

  const renderElement = (
    id: TextPhotoElementId,
    node: ReactNode,
    extra?: { fullWidth?: boolean; lockAspectRatio?: boolean },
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
        align="start"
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

  const renderText = (id: TextPhotoTextId, className: string) => (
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

  const renderFactField = (
    fact: TextPhotoFact,
    field: TextPhotoFactField,
    className: string,
  ) => {
    const key = `tpFact:${fact.id}:${field}`;
    return (
      <RichText
        key={key}
        value={fact[field]}
        onChange={(html) =>
          updateTextPhotoFact(
            block.id,
            fact.id,
            { [field]: html },
            `textPhoto:fact:${field}:${block.id}:${fact.id}`,
          )
        }
        editable={interactive}
        editing={interactive && editingKey === key}
        onEditingChange={(e) => setEditingKey(e ? key : null)}
        baseSize={field === 'value' ? 32 : 13.5}
        className={className}
      />
    );
  };

  return (
    <div data-selected={selected && interactive} onPointerDown={() => selectBlock(block.id)}>
      <TextPhotoSection
        block={block}
        editorMode={interactive}
        toolbar={
          selected &&
          interactive && <BlockToolbar block={block} index={index} total={total} />
        }
        renderElement={renderElement}
        renderText={renderText}
        renderFactField={renderFactField}
      />
    </div>
  );
}
