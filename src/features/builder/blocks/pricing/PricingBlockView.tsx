import { useEffect, useRef, useState, type ReactNode } from 'react';
import { PricingSection } from '../../../../../core/PricingSection';
import type {
  PricingBlock,
  PricingElementId,
  PricingPackage,
  PricingStat,
  PricingTextId,
  Size,
} from '../../../../../core/types';
import { BlockToolbar } from '../../components/BlockToolbar';
import { ResizableElement } from '../../components/ResizableElement';
import { RichText } from '../../editor/RichText';
import { useBuilderStore, type DeviceMode } from '../../store/builderStore';
import '../../../../../core/pricing.css';

const TEXT_SIZES_BY_DEVICE: Record<DeviceMode, Record<PricingTextId, number>> = {
  desktop: {
    eyebrow: 13,
    title: 42,
    subtitle: 18,
    buttonText: 17,
    buttonNote: 13.5,
  },
  tablet: {
    eyebrow: 13,
    title: 36,
    subtitle: 18,
    buttonText: 17,
    buttonNote: 13.5,
  },
  mobile: {
    eyebrow: 13,
    title: 30,
    subtitle: 15,
    buttonText: 17,
    buttonNote: 13.5,
  },
};

const MIN_SIZE: Record<PricingElementId, Size> = {
  eyebrow: { width: 80, height: 20 },
  title: { width: 140, height: 32 },
  subtitle: { width: 160, height: 24 },
  stats: { width: 240, height: 64 },
  packages: { width: 260, height: 180 },
  cta: { width: 180, height: 56 },
};

const CTA_TEXT_IDS: ReadonlySet<string> = new Set(['buttonText', 'buttonNote']);

interface InlinePlainTextProps {
  value: string;
  className: string;
  editable: boolean;
  editing: boolean;
  onStartEdit: () => void;
  onStopEdit: () => void;
  onChange: (next: string) => void;
}

function InlinePlainText({
  value,
  className,
  editable,
  editing,
  onStartEdit,
  onStopEdit,
  onChange,
}: InlinePlainTextProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (editing && inputRef.current) {
      inputRef.current.focus();
      inputRef.current.select();
    }
  }, [editing]);

  if (editing) {
    return (
      <input
        ref={inputRef}
        type="text"
        className={`${className} pr-inline-input`}
        value={value}
        size={Math.max(value.length + 1, 4)}
        onPointerDown={(e) => e.stopPropagation()}
        onClick={(e) => e.stopPropagation()}
        onChange={(e) => onChange(e.target.value)}
        onBlur={onStopEdit}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === 'Escape') {
            e.preventDefault();
            onStopEdit();
          }
        }}
      />
    );
  }

  return (
    <span
      className={editable ? `${className} pr-editable-inline` : className}
      onDoubleClick={(e) => {
        if (!editable) return;
        e.stopPropagation();
        onStartEdit();
      }}
    >
      {value}
    </span>
  );
}

interface Props {
  block: PricingBlock;
  index: number;
  total: number;
}

export function PricingBlockView({ block, index, total }: Props) {
  const selected = useBuilderStore((s) => s.selectedBlockId === block.id);
  const preview = useBuilderStore((s) => s.preview);
  const device = useBuilderStore((s) => s.device);
  const selectBlock = useBuilderStore((s) => s.selectBlock);
  const updateContent = useBuilderStore((s) => s.updateContent);
  const updatePricingStat = useBuilderStore((s) => s.updatePricingStat);
  const updatePricingPackage = useBuilderStore((s) => s.updatePricingPackage);
  const setElementBox = useBuilderStore((s) => s.setElementBox);

  const [editingKey, setEditingKey] = useState<string | null>(null);
  const interactive = !preview;
  const boundsSelector = `[data-block-id="${CSS.escape(block.id)}"]`;

  const isElementEditing = (id: PricingElementId): boolean => {
    if (!editingKey) return false;
    if (editingKey === id) return true;
    if (id === 'stats' && editingKey.startsWith('stat:')) return true;
    if (id === 'packages' && editingKey.startsWith('pkg:')) return true;
    if (id === 'cta' && CTA_TEXT_IDS.has(editingKey)) return true;
    return false;
  };

  const renderElement = (
    id: PricingElementId,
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
        align="center"
        disabled={!interactive || activeEdit}
        raised={activeEdit}
        onChange={(box) => setElementBox(block.id, id, box)}
        {...extra}
      >
        {node}
      </ResizableElement>
    );
  };

  const renderText = (id: PricingTextId, className: string) => (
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

  const renderStatField = (
    stat: PricingStat,
    field: 'label' | 'value',
    className: string,
  ) => {
    const key = `stat:${stat.id}:${field}`;
    return (
      <InlinePlainText
        value={stat[field]}
        className={className}
        editable={interactive}
        editing={interactive && editingKey === key}
        onStartEdit={() => setEditingKey(key)}
        onStopEdit={() => setEditingKey(null)}
        onChange={(next) =>
          updatePricingStat(
            block.id,
            stat.id,
            { [field]: next },
            `pr:stat:${field}:${block.id}:${stat.id}`,
          )
        }
      />
    );
  };

  const renderPackageField = (
    pkg: PricingPackage,
    field: 'name' | 'price' | 'oldPrice' | 'discount' | 'note',
    className: string,
  ) => {
    const key = `pkg:${pkg.id}:${field}`;
    return (
      <InlinePlainText
        value={pkg[field]}
        className={className}
        editable={interactive}
        editing={interactive && editingKey === key}
        onStartEdit={() => setEditingKey(key)}
        onStopEdit={() => setEditingKey(null)}
        onChange={(next) =>
          updatePricingPackage(
            block.id,
            pkg.id,
            { [field]: next },
            `pr:pkg:${field}:${block.id}:${pkg.id}`,
          )
        }
      />
    );
  };

  return (
    <div data-selected={selected && interactive} onPointerDown={() => selectBlock(block.id)}>
      <PricingSection
        block={block}
        editorMode={interactive}
        toolbar={
          selected &&
          interactive && <BlockToolbar block={block} index={index} total={total} />
        }
        renderElement={renderElement}
        renderText={renderText}
        renderStatField={renderStatField}
        renderPackageField={renderPackageField}
      />
    </div>
  );
}
