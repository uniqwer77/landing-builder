import { useState, type ReactNode } from 'react';
import { CertificateSection } from '../../../../../core/CertificateSection';
import type {
  CertificateBlock,
  CertificateElementId,
  CertificatePoint,
  CertificateTextId,
  Size,
} from '../../../../../core/types';
import { BlockToolbar } from '../../components/BlockToolbar';
import { ResizableElement } from '../../components/ResizableElement';
import { RichText } from '../../editor/RichText';
import { useBuilderStore, type DeviceMode } from '../../store/builderStore';
import '../../../../../core/certificate.css';

const TEXT_SIZES_BY_DEVICE: Record<DeviceMode, Record<CertificateTextId, number>> = {
  desktop: {
    eyebrow: 13,
    title: 38,
    description: 17,
  },
  tablet: {
    eyebrow: 13,
    title: 32,
    description: 17,
  },
  mobile: {
    eyebrow: 13,
    title: 28,
    description: 17,
  },
};

const MIN_SIZE: Record<CertificateElementId, Size> = {
  eyebrow: { width: 64, height: 20 },
  title: { width: 160, height: 32 },
  description: { width: 180, height: 32 },
  points: { width: 180, height: 48 },
  media: { width: 180, height: 120 },
};

interface Props {
  block: CertificateBlock;
  index: number;
  total: number;
}

export function CertificateBlockView({ block, index, total }: Props) {
  const selected = useBuilderStore((s) => s.selectedBlockId === block.id);
  const preview = useBuilderStore((s) => s.preview);
  const device = useBuilderStore((s) => s.device);
  const selectBlock = useBuilderStore((s) => s.selectBlock);
  const updateContent = useBuilderStore((s) => s.updateContent);
  const updateCertificatePoint = useBuilderStore((s) => s.updateCertificatePoint);
  const setElementBox = useBuilderStore((s) => s.setElementBox);

  const [editingKey, setEditingKey] = useState<string | null>(null);
  const interactive = !preview;
  const boundsSelector = `[data-block-id="${CSS.escape(block.id)}"]`;

  const isElementEditing = (id: CertificateElementId): boolean => {
    if (!editingKey) return false;
    if (editingKey === id) return true;
    if (id === 'points' && editingKey.startsWith('cePt:')) return true;
    return false;
  };

  const renderElement = (
    id: CertificateElementId,
    node: ReactNode,
    extra?: { fullWidth?: boolean; lockAspectRatio?: boolean; align?: 'start' | 'center' },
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
        align={extra?.align ?? 'start'}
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

  const renderText = (id: CertificateTextId, className: string) => (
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

  const renderPoint = (point: CertificatePoint, className: string) => {
    const key = `cePt:${point.id}`;
    return (
      <RichText
        key={key}
        value={point.text}
        onChange={(html) =>
          updateCertificatePoint(
            block.id,
            point.id,
            html,
            `certificate:point:${block.id}:${point.id}`,
          )
        }
        editable={interactive}
        editing={interactive && editingKey === key}
        onEditingChange={(e) => setEditingKey(e ? key : null)}
        baseSize={16}
        className={className}
      />
    );
  };

  return (
    <div data-selected={selected && interactive} onPointerDown={() => selectBlock(block.id)}>
      <CertificateSection
        block={block}
        editorMode={interactive}
        toolbar={
          selected &&
          interactive && <BlockToolbar block={block} index={index} total={total} />
        }
        renderElement={renderElement}
        renderText={renderText}
        renderPoint={renderPoint}
      />
    </div>
  );
}
