import { useState, type ReactNode } from 'react';
import { ContactsSection } from '../../../../../core/ContactsSection';
import type {
  ContactsBlock,
  ContactsElementId,
  ContactsTextId,
  Size,
} from '../../../../../core/types';
import { BlockToolbar } from '../../components/BlockToolbar';
import { ResizableElement } from '../../components/ResizableElement';
import { RichText } from '../../editor/RichText';
import { useBuilderStore, type DeviceMode } from '../../store/builderStore';
import '../../../../../core/contacts.css';

const TEXT_SIZES_BY_DEVICE: Record<DeviceMode, Record<ContactsTextId, number>> = {
  desktop: {
    eyebrow: 13,
    title: 42,
    subtitle: 18,
    brandName: 24,
    brandTagline: 12.5,
  },
  tablet: {
    eyebrow: 13,
    title: 36,
    subtitle: 17,
    brandName: 24,
    brandTagline: 12.5,
  },
  mobile: {
    eyebrow: 13,
    title: 30,
    subtitle: 15,
    brandName: 24,
    brandTagline: 12.5,
  },
};

const MIN_SIZE: Record<ContactsElementId, Size> = {
  eyebrow: { width: 80, height: 20 },
  title: { width: 160, height: 32 },
  subtitle: { width: 180, height: 24 },
  content: { width: 260, height: 80 },
};

interface Props {
  block: ContactsBlock;
  index: number;
  total: number;
}

export function ContactsBlockView({ block, index, total }: Props) {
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
    id: ContactsElementId,
    node: ReactNode,
    extra?: { fullWidth?: boolean; lockAspectRatio?: boolean },
  ) => {
    const activeEdit = editingKey === id;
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

  const renderText = (id: ContactsTextId, className: string) => (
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
      <ContactsSection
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
