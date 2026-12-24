import { useEffect, useRef, useState, type ReactNode } from 'react';
import { PromoSection } from '../../../../../core/PromoSection';
import type {
  PromoBlock,
  PromoElementId,
  PromoTextId,
  Size,
} from '../../../../../core/types';
import { BlockToolbar } from '../../components/BlockToolbar';
import { ResizableElement } from '../../components/ResizableElement';
import { RichText } from '../../editor/RichText';
import { useBuilderStore, type DeviceMode } from '../../store/builderStore';
import '../../../../../core/promo.css';

const TEXT_SIZES_BY_DEVICE: Record<DeviceMode, Record<PromoTextId, number>> = {
  desktop: {
    eyebrow: 13,
    title: 34,
    description: 17,
  },
  tablet: {
    eyebrow: 13,
    title: 30,
    description: 17,
  },
  mobile: {
    eyebrow: 13,
    title: 26,
    description: 17,
  },
};

const MIN_SIZE: Record<PromoElementId, Size> = {
  card: { width: 280, height: 180 },
};

interface Props {
  block: PromoBlock;
  index: number;
  total: number;
}

export function PromoBlockView({ block, index, total }: Props) {
  const selected = useBuilderStore((s) => s.selectedBlockId === block.id);
  const preview = useBuilderStore((s) => s.preview);
  const device = useBuilderStore((s) => s.device);
  const selectBlock = useBuilderStore((s) => s.selectBlock);
  const updateContent = useBuilderStore((s) => s.updateContent);
  const setElementBox = useBuilderStore((s) => s.setElementBox);

  const [editingKey, setEditingKey] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<number | null>(null);
  const interactive = !preview;
  const boundsSelector = `[data-block-id="${CSS.escape(block.id)}"]`;

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const handleCopy = () => {
    const value = block.code.trim();
    if (!value) return;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(value).catch(() => {});
    }
    setCopied(true);
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }
    timerRef.current = window.setTimeout(() => {
      setCopied(false);
    }, 1800);
  };

  const isCardEditing =
    editingKey === 'eyebrow' || editingKey === 'title' || editingKey === 'description';

  const renderElement = (
    id: PromoElementId,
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
      disabled={!interactive || isCardEditing}
      raised={isCardEditing}
      onChange={(box) => setElementBox(block.id, id, box)}
    >
      {node}
    </ResizableElement>
  );

  const renderText = (id: PromoTextId, className: string) => (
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
      <PromoSection
        block={block}
        renderText={renderText}
        renderElement={renderElement}
        editorMode={interactive}
        copied={copied}
        onCopy={handleCopy}
        toolbar={
          selected && interactive ? (
            <BlockToolbar block={block} index={index} total={total} />
          ) : null
        }
      />
    </div>
  );
}
