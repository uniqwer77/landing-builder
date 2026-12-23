import { useEffect, useRef, useState, type ReactNode } from 'react';
import {
  PricingTableCellDisplay,
  PricingTableSection,
} from '../../../../../core/PricingTableSection';
import type {
  PricingTableBlock,
  PricingTableElementId,
  PricingTablePlan,
  PricingTableRow,
  PricingTableTextId,
  Size,
} from '../../../../../core/types';
import { BlockToolbar } from '../../components/BlockToolbar';
import { ResizableElement } from '../../components/ResizableElement';
import { RichText } from '../../editor/RichText';
import { useBuilderStore, type DeviceMode } from '../../store/builderStore';
import '../../../../../core/pricingTable.css';

const TEXT_SIZES_BY_DEVICE: Record<DeviceMode, Record<PricingTableTextId, number>> = {
  desktop: {
    title: 42,
    subtitle: 18,
  },
  tablet: {
    title: 34,
    subtitle: 16,
  },
  mobile: {
    title: 28,
    subtitle: 15,
  },
};

const MIN_SIZE: Record<PricingTableElementId, Size> = {
  title: { width: 140, height: 32 },
  subtitle: { width: 160, height: 24 },
  table: { width: 320, height: 220 },
};

interface InlinePlainTextProps {
  value: string;
  className: string;
  editable: boolean;
  editing: boolean;
  onStartEdit: () => void;
  onStopEdit: () => void;
  onChange: (next: string) => void;
  renderDisplay?: (val: string) => ReactNode;
}

function InlinePlainText({
  value,
  className,
  editable,
  editing,
  onStartEdit,
  onStopEdit,
  onChange,
  renderDisplay,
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
        className={`${className} pt-inline-input`}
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
      className={editable ? `${className} pt-editable-inline` : className}
      onDoubleClick={(e) => {
        if (!editable) return;
        e.stopPropagation();
        onStartEdit();
      }}
    >
      {renderDisplay ? renderDisplay(value) : value}
    </span>
  );
}

interface Props {
  block: PricingTableBlock;
  index: number;
  total: number;
}

export function PricingTableBlockView({ block, index, total }: Props) {
  const selected = useBuilderStore((s) => s.selectedBlockId === block.id);
  const preview = useBuilderStore((s) => s.preview);
  const device = useBuilderStore((s) => s.device);
  const selectBlock = useBuilderStore((s) => s.selectBlock);
  const updateContent = useBuilderStore((s) => s.updateContent);
  const updatePricingTablePlan = useBuilderStore((s) => s.updatePricingTablePlan);
  const updatePricingTableRow = useBuilderStore((s) => s.updatePricingTableRow);
  const setElementBox = useBuilderStore((s) => s.setElementBox);

  const [editingKey, setEditingKey] = useState<string | null>(null);
  const interactive = !preview;
  const boundsSelector = `[data-block-id="${CSS.escape(block.id)}"]`;

  const isElementEditing = (id: PricingTableElementId): boolean => {
    if (!editingKey) return false;
    if (editingKey === id) return true;
    if (
      id === 'table' &&
      (editingKey.startsWith('plan:') || editingKey.startsWith('row:'))
    ) {
      return true;
    }
    return false;
  };

  const renderElement = (
    id: PricingTableElementId,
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

  const renderText = (id: PricingTableTextId, className: string) => (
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

  const renderPlanField = (
    plan: PricingTablePlan,
    field: 'name' | 'price' | 'period' | 'buttonText',
    className: string,
  ) => {
    const key = `plan:${plan.id}:${field}`;
    return (
      <InlinePlainText
        value={plan[field]}
        className={className}
        editable={interactive}
        editing={interactive && editingKey === key}
        onStartEdit={() => setEditingKey(key)}
        onStopEdit={() => setEditingKey(null)}
        onChange={(next) =>
          updatePricingTablePlan(
            block.id,
            plan.id,
            { [field]: next },
            `pt:plan:${field}:${block.id}:${plan.id}`,
          )
        }
      />
    );
  };

  const renderRowLabel = (row: PricingTableRow, className: string) => {
    const key = `row:${row.id}:label`;
    return (
      <InlinePlainText
        value={row.label}
        className={className}
        editable={interactive}
        editing={interactive && editingKey === key}
        onStartEdit={() => setEditingKey(key)}
        onStopEdit={() => setEditingKey(null)}
        onChange={(next) =>
          updatePricingTableRow(
            block.id,
            row.id,
            { label: next },
            `pt:row:label:${block.id}:${row.id}`,
          )
        }
      />
    );
  };

  const renderRowCell = (
    row: PricingTableRow,
    planIndex: number,
    value: string,
    className: string,
  ) => {
    const key = `row:${row.id}:val:${planIndex}`;
    return (
      <InlinePlainText
        value={value}
        className={className}
        editable={interactive}
        editing={interactive && editingKey === key}
        onStartEdit={() => setEditingKey(key)}
        onStopEdit={() => setEditingKey(null)}
        renderDisplay={(val) => <PricingTableCellDisplay value={val} />}
        onChange={(next) => {
          const nextValues = block.plans.map((_, idx) =>
            idx === planIndex ? next : (row.values[idx] ?? '—'),
          );
          updatePricingTableRow(
            block.id,
            row.id,
            { values: nextValues },
            `pt:row:val:${block.id}:${row.id}:${planIndex}`,
          );
        }}
      />
    );
  };

  return (
    <div data-selected={selected && interactive} onPointerDown={() => selectBlock(block.id)}>
      <PricingTableSection
        block={block}
        editorMode={interactive}
        toolbar={
          selected &&
          interactive && <BlockToolbar block={block} index={index} total={total} />
        }
        renderElement={renderElement}
        renderText={renderText}
        renderPlanField={renderPlanField}
        renderRowLabel={renderRowLabel}
        renderRowCell={renderRowCell}
      />
    </div>
  );
}
