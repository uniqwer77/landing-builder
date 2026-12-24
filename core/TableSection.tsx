import type { CSSProperties, ReactNode } from 'react';
import { EyeOff } from 'lucide-react';
import { buildSiteStyleVars } from './siteStyle';
import { parseTableCells } from './tableDefaults';
import type {
  SiteStyle,
  TableBlock,
  TableElementId,
  TableRow,
  TableTextId,
} from './types';
import './table.css';

export interface TableSlots {
  renderText?: (id: TableTextId, className: string) => ReactNode;
  renderHeaderCell?: (cellIndex: number, value: string) => ReactNode;
  renderBodyCell?: (row: TableRow, cellIndex: number, value: string) => ReactNode;
  renderElement?: (
    id: TableElementId,
    node: ReactNode,
    extra?: { fullWidth?: boolean; align?: 'left' | 'center' },
  ) => ReactNode;
  toolbar?: ReactNode;
  siteStyle?: SiteStyle;
  editorMode?: boolean;
}

interface Props extends TableSlots {
  block: TableBlock;
}

function stripHtmlText(html: string): string {
  return html.replace(/<[^>]+>/g, '').replace(/&nbsp;/gi, ' ').trim();
}

export function TableSection({
  block,
  renderText,
  renderHeaderCell,
  renderBodyCell,
  renderElement,
  toolbar,
  siteStyle,
  editorMode = false,
}: Props) {
  const text =
    renderText ??
    ((id: TableTextId, className: string) => (
      <div className={className} dangerouslySetInnerHTML={{ __html: block.content[id] }} />
    ));

  const headerCell = renderHeaderCell ?? ((_cellIndex: number, value: string) => value);
  const bodyCell = renderBodyCell ?? ((_row: TableRow, _cellIndex: number, value: string) => value);

  const slot =
    renderElement ??
    ((
      id: TableElementId,
      node: ReactNode,
      extra?: { fullWidth?: boolean; align?: 'left' | 'center' },
    ) => {
      const o = block.offsets[id];
      const s = block.sizes[id];
      const boxStyle: CSSProperties | undefined =
        o || s
          ? {
              ...(o ? { transform: `translate(${o.x}px, ${o.y}px)` } : {}),
              ...(s ? { width: `${s.width}px`, height: `${s.height}px` } : {}),
            }
          : undefined;
      return (
        <div
          className="tb-item-slot"
          data-cv-el={id}
          data-align={extra?.align}
          data-resized={s ? 'true' : undefined}
        >
          <div
            className="tb-item-box"
            data-full={extra?.fullWidth ? 'true' : undefined}
            style={boxStyle}
          >
            {node}
          </div>
        </div>
      );
    });

  const baseVars = siteStyle
    ? (buildSiteStyleVars(siteStyle) as Record<string, string | number>)
    : {};
  const sectionStyle: CSSProperties | undefined =
    Object.keys(baseVars).length > 0 ? (baseVars as CSSProperties) : undefined;

  const showTitle = editorMode || stripHtmlText(block.content.title).length > 0;
  const showSubtitle = stripHtmlText(block.content.subtitle).length > 0;
  const showHeader = showTitle || showSubtitle;

  const rawHeaderCells = parseTableCells(block.headerRow);
  const parsedRows = block.rows.map((row) => ({
    row,
    cells: parseTableCells(row.cells),
  }));

  const hasHeaderContent = rawHeaderCells.some((cell) => cell.length > 0);
  const colCount = Math.max(
    hasHeaderContent ? rawHeaderCells.length : 0,
    ...parsedRows.map((entry) => entry.cells.length),
    1,
  );

  const headerCells = Array.from({ length: colCount }, (_, idx) => rawHeaderCells[idx] ?? '');
  const showThead = hasHeaderContent;
  const showTable = showThead || parsedRows.length > 0;

  return (
    <section
      className="tb-block"
      style={sectionStyle}
      data-block-id={block.id}
      data-block-type="table"
      data-layout={block.layout}
      data-theme={block.theme ?? 'auto'}
      data-spacing={block.spacing}
      data-width={block.contentWidth}
      data-hidden={block.hidden ? 'true' : undefined}
    >
      {toolbar}
      {block.hidden && (
        <div className="tb-hidden-badge">
          <EyeOff size={14} />
          Скрыт
        </div>
      )}

      <div className="tb-wrap">
        <div className="tb-inner">
          {showHeader && (
            <div className="tb-head">
              {showTitle &&
                slot('title', text('title', 'tb-title'), { fullWidth: true, align: 'center' })}
              {showSubtitle &&
                slot('subtitle', text('subtitle', 'tb-subtitle'), {
                  fullWidth: true,
                  align: 'center',
                })}
            </div>
          )}

          {showTable &&
            slot(
              'table',
              <div className="tb-table-wrap">
                <table className="tb-table">
                  {showThead && (
                    <thead className="tb-thead">
                      <tr>
                        {headerCells.map((cell, colIdx) => (
                          <th key={colIdx} className="tb-th" scope="col">
                            {headerCell(colIdx, cell)}
                          </th>
                        ))}
                      </tr>
                    </thead>
                  )}
                  {parsedRows.length > 0 && (
                    <tbody className="tb-tbody">
                      {parsedRows.map(({ row, cells }) => (
                        <tr key={row.id}>
                          {Array.from({ length: colCount }, (_, colIdx) => (
                            <td key={colIdx} className="tb-td">
                              {bodyCell(row, colIdx, cells[colIdx] ?? '')}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  )}
                </table>
              </div>,
              { fullWidth: true, align: 'center' },
            )}
        </div>
      </div>
    </section>
  );
}
