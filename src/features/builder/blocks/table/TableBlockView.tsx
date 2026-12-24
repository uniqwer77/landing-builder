import { useState, type ReactNode } from 'react';
import { TableSection } from '../../../../../core/TableSection';
import { formatTableCells, parseTableCells } from '../../../../../core/tableDefaults';
import type {
  Size,
  TableBlock,
  TableElementId,
  TableRow,
  TableTextId,
} from '../../../../../core/types';
import { BlockToolbar } from '../../components/BlockToolbar';
import { ResizableElement } from '../../components/ResizableElement';
import { RichText } from '../../editor/RichText';
import { useBuilderStore, type DeviceMode } from '../../store/builderStore';
import '../../../../../core/table.css';

const TEXT_SIZES_BY_DEVICE: Record<DeviceMode, Record<TableTextId, number>> = {
  desktop: {
    title: 42,
    subtitle: 16,
  },
  tablet: {
    title: 34,
    subtitle: 16,
  },
  mobile: {
    title: 30,
    subtitle: 16,
  },
};

const MIN_SIZE: Record<TableElementId, Size> = {
  title: { width: 160, height: 32 },
  subtitle: { width: 180, height: 28 },
  table: { width: 260, height: 100 },
};

function replaceCellAt(raw: string, colIdx: number, nextValue: string): string {
  const cells = parseTableCells(raw);
  while (cells.length <= colIdx) {
    cells.push('');
  }
  cells[colIdx] = nextValue.replace(/\|/g, '');
  return formatTableCells(cells);
}

interface Props {
  block: TableBlock;
  index: number;
  total: number;
}

export function TableBlockView({ block, index, total }: Props) {
  const selected = useBuilderStore((s) => s.selectedBlockId === block.id);
  const preview = useBuilderStore((s) => s.preview);
  const device = useBuilderStore((s) => s.device);
  const selectBlock = useBuilderStore((s) => s.selectBlock);
  const updateBlock = useBuilderStore((s) => s.updateBlock);
  const updateContent = useBuilderStore((s) => s.updateContent);
  const updateTableRow = useBuilderStore((s) => s.updateTableRow);
  const setElementBox = useBuilderStore((s) => s.setElementBox);

  const [editingKey, setEditingKey] = useState<string | null>(null);
  const interactive = !preview;
  const boundsSelector = `[data-block-id="${CSS.escape(block.id)}"]`;

  const isElementEditing = (id: TableElementId): boolean => {
    if (!editingKey) return false;
    if (editingKey === id) return true;
    if (id === 'table' && (editingKey.startsWith('th:') || editingKey.startsWith('td:'))) {
      return true;
    }
    return false;
  };

  const renderElement = (
    id: TableElementId,
    node: ReactNode,
    extra?: { fullWidth?: boolean; align?: 'left' | 'center' },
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
        align={extra?.align === 'left' ? 'start' : 'center'}
        fullWidth={extra?.fullWidth}
        disabled={!interactive || activeEdit}
        raised={activeEdit}
        onChange={(box) => setElementBox(block.id, id, box)}
      >
        {node}
      </ResizableElement>
    );
  };

  const renderText = (id: TableTextId, className: string) => (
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

  const renderHeaderCell = (colIdx: number, value: string) => {
    const key = `th:${colIdx}`;
    if (interactive && editingKey === key) {
      return (
        <input
          type="text"
          className="tb-cell-input"
          value={value}
          autoFocus
          onPointerDown={(e) => e.stopPropagation()}
          onChange={(e) =>
            updateBlock(
              block.id,
              { headerRow: replaceCellAt(block.headerRow, colIdx, e.target.value) },
              `table:header:${block.id}:${colIdx}`,
            )
          }
          onBlur={() => setEditingKey(null)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === 'Escape') {
              e.preventDefault();
              setEditingKey(null);
            }
          }}
        />
      );
    }

    return (
      <span
        className={interactive ? 'tb-cell-editable' : undefined}
        onDoubleClick={
          interactive
            ? (e) => {
                e.stopPropagation();
                setEditingKey(key);
              }
            : undefined
        }
      >
        {value || (interactive ? '\u00A0' : '')}
      </span>
    );
  };

  const renderBodyCell = (row: TableRow, colIdx: number, value: string) => {
    const key = `td:${row.id}:${colIdx}`;
    if (interactive && editingKey === key) {
      return (
        <input
          type="text"
          className="tb-cell-input"
          value={value}
          autoFocus
          onPointerDown={(e) => e.stopPropagation()}
          onChange={(e) =>
            updateTableRow(
              block.id,
              row.id,
              { cells: replaceCellAt(row.cells, colIdx, e.target.value) },
              `table:row:${block.id}:${row.id}:${colIdx}`,
            )
          }
          onBlur={() => setEditingKey(null)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === 'Escape') {
              e.preventDefault();
              setEditingKey(null);
            }
          }}
        />
      );
    }

    return (
      <span
        className={interactive ? 'tb-cell-editable' : undefined}
        onDoubleClick={
          interactive
            ? (e) => {
                e.stopPropagation();
                setEditingKey(key);
              }
            : undefined
        }
      >
        {value || (interactive ? '\u00A0' : '')}
      </span>
    );
  };

  return (
    <div data-selected={selected && interactive} onPointerDown={() => selectBlock(block.id)}>
      <TableSection
        block={block}
        editorMode={interactive}
        toolbar={
          selected &&
          interactive && <BlockToolbar block={block} index={index} total={total} />
        }
        renderElement={renderElement}
        renderText={renderText}
        renderHeaderCell={renderHeaderCell}
        renderBodyCell={renderBodyCell}
      />
    </div>
  );
}
