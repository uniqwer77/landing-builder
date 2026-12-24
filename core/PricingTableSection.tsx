import type { CSSProperties, ReactNode } from 'react';
import { Check, EyeOff } from 'lucide-react';
import {
  buildSiteStyleVars,
  getContrastColor,
  isValidHexColor,
  normalizeHexColor,
} from './siteStyle';
import type {
  PricingTableBlock,
  PricingTableElementId,
  PricingTablePlan,
  PricingTableRow,
  PricingTableTextId,
  SiteStyle,
} from './types';
import './pricingTable.css';

export interface PricingTableSlots {
  renderText?: (id: PricingTableTextId, className: string) => ReactNode;
  renderPlanField?: (
    plan: PricingTablePlan,
    field: 'name' | 'price' | 'period' | 'buttonText',
    className: string,
  ) => ReactNode;
  renderRowLabel?: (row: PricingTableRow, className: string) => ReactNode;
  renderRowCell?: (
    row: PricingTableRow,
    planIndex: number,
    value: string,
    className: string,
  ) => ReactNode;
  renderElement?: (
    id: PricingTableElementId,
    node: ReactNode,
    extra?: { fullWidth?: boolean; lockAspectRatio?: boolean },
  ) => ReactNode;
  toolbar?: ReactNode;
  siteStyle?: SiteStyle;
  editorMode?: boolean;
}

interface Props extends PricingTableSlots {
  block: PricingTableBlock;
}

function stripHtmlText(html: string): string {
  return html.replace(/<[^>]+>/g, '').replace(/&nbsp;/gi, ' ').trim();
}

export function PricingTableCellDisplay({ value }: { value: string }) {
  const trimmed = value.trim();
  if (trimmed === '✓' || trimmed === '+') {
    return (
      <span className="pt-check" aria-label="Включено">
        <Check size={15} strokeWidth={2.6} />
      </span>
    );
  }
  if (trimmed === '—' || trimmed === '-' || trimmed === '–' || trimmed === '') {
    return (
      <span className="pt-dash" aria-label="Не включено">
        —
      </span>
    );
  }
  return <span className="pt-cell-text">{value}</span>;
}

export function PricingTableSection({
  block,
  renderText,
  renderPlanField,
  renderRowLabel,
  renderRowCell,
  renderElement,
  toolbar,
  siteStyle,
  editorMode = false,
}: Props) {
  const text =
    renderText ??
    ((id: PricingTableTextId, className: string) => (
      <div className={className} dangerouslySetInnerHTML={{ __html: block.content[id] }} />
    ));

  const planField =
    renderPlanField ??
    ((
      plan: PricingTablePlan,
      field: 'name' | 'price' | 'period' | 'buttonText',
      className: string,
    ) => <span className={className}>{plan[field]}</span>);

  const rowLabel =
    renderRowLabel ??
    ((row: PricingTableRow, className: string) => <span className={className}>{row.label}</span>);

  const rowCell =
    renderRowCell ??
    ((_row: PricingTableRow, _planIndex: number, value: string, className: string) => (
      <div className={className}>
        <PricingTableCellDisplay value={value} />
      </div>
    ));

  const item =
    renderElement ??
    ((id: PricingTableElementId, node: ReactNode, extra?: { fullWidth?: boolean }) => {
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
        <div className="pt-item-slot" data-cv-el={id} data-resized={s ? 'true' : undefined}>
          <div
            className="pt-item-box"
            data-full={extra?.fullWidth ? 'true' : undefined}
            style={boxStyle}
          >
            {node}
          </div>
        </div>
      );
    });

  const baseVars = siteStyle ? (buildSiteStyleVars(siteStyle) as Record<string, string>) : {};
  const customAccent =
    block.accentColor && isValidHexColor(block.accentColor)
      ? normalizeHexColor(block.accentColor)
      : '';

  const sectionStyle: CSSProperties = {
    ...baseVars,
    ...(customAccent
      ? {
          '--pt-accent': customAccent,
          '--pt-accent-fg': getContrastColor(customAccent),
        }
      : {}),
  } as CSSProperties;

  const showSubtitle = editorMode || stripHtmlText(block.content.subtitle).length > 0;

  const handlePlanCtaClick = (plan: PricingTablePlan) => {
    if (editorMode) return;
    try {
      window.dispatchEvent(
        new CustomEvent('lb:pricing-table-cta-click', {
          detail: {
            blockId: block.id,
            planId: plan.id,
            planName: plan.name,
            price: plan.price,
            period: plan.period,
          },
        }),
      );
    } catch {
      // ignore
    }

    const leadSection = document.querySelector('[data-block-type="leadForm"]');
    if (leadSection && typeof leadSection.scrollIntoView === 'function') {
      leadSection.scrollIntoView({ behavior: 'smooth', block: 'center' });
      const firstInput = leadSection.querySelector<HTMLElement>('[data-lf-input]');
      if (firstInput) {
        window.setTimeout(() => firstInput.focus(), 350);
      }
    }
  };

  return (
    <section
      className="pt-block"
      style={sectionStyle}
      data-block-id={block.id}
      data-block-type="pricingTable"
      data-theme={block.theme ?? 'auto'}
      data-variant={block.variant}
      data-spacing={block.spacing}
      data-width={block.contentWidth}
      data-hidden={block.hidden ? 'true' : undefined}
    >
      {toolbar}
      {block.hidden && (
        <div className="pt-hidden-badge">
          <EyeOff size={14} />
          Скрыт
        </div>
      )}

      <div className="pt-wrap">
        <div className="pt-inner">
          <div className="pt-head">
            {item('title', text('title', 'pt-title'))}
            {showSubtitle && item('subtitle', text('subtitle', 'pt-subtitle'))}
          </div>

          {block.plans.length > 0 && (
            <div className="pt-table-wrap">
              {item(
                'table',
                <div className="pt-table-scroll">
                  <table className="pt-table" data-cols={block.plans.length}>
                    <thead>
                      <tr>
                        <th className="pt-corner-cell" scope="col">
                          <span className="pt-corner-label">Параметры</span>
                        </th>
                        {block.plans.map((plan) => (
                          <th
                            key={plan.id}
                            scope="col"
                            className="pt-plan-th"
                            data-featured={plan.featured ? 'true' : undefined}
                          >
                            <div className="pt-plan-head">
                              {plan.featured && (
                                <span className="pt-plan-badge">Популярный</span>
                              )}
                              {planField(plan, 'name', 'pt-plan-name')}
                              <div className="pt-plan-price-row">
                                {planField(plan, 'price', 'pt-plan-price')}
                                {plan.period.trim() !== '' &&
                                  planField(plan, 'period', 'pt-plan-period')}
                              </div>
                            </div>
                          </th>
                        ))}
                      </tr>
                    </thead>

                    <tbody>
                      {block.rows.map((row) => (
                        <tr key={row.id} className="pt-row">
                          <th scope="row" className="pt-row-label-cell">
                            {rowLabel(row, 'pt-row-label')}
                          </th>
                          {block.plans.map((plan, planIndex) => {
                            const cellVal = row.values[planIndex] ?? '—';
                            return (
                              <td
                                key={plan.id}
                                className="pt-cell"
                                data-featured={plan.featured ? 'true' : undefined}
                              >
                                {rowCell(row, planIndex, cellVal, 'pt-cell-inner')}
                              </td>
                            );
                          })}
                        </tr>
                      ))}
                    </tbody>

                    <tfoot>
                      <tr className="pt-foot-row">
                        <td className="pt-foot-empty" />
                        {block.plans.map((plan) => (
                          <td
                            key={plan.id}
                            className="pt-foot-cell"
                            data-featured={plan.featured ? 'true' : undefined}
                          >
                            <button
                              type="button"
                              className="pt-plan-btn"
                              data-pt-cta-btn
                              data-pt-plan-id={plan.id}
                              data-pt-plan-name={plan.name}
                              data-pt-plan-price={plan.price}
                              data-pt-plan-period={plan.period}
                              data-featured={plan.featured ? 'true' : undefined}
                              data-editor-mode={editorMode ? 'true' : undefined}
                              tabIndex={editorMode ? -1 : undefined}
                              onClick={() => handlePlanCtaClick(plan)}
                            >
                              {planField(plan, 'buttonText', 'pt-plan-btn-text')}
                            </button>
                          </td>
                        ))}
                      </tr>
                    </tfoot>
                  </table>
                </div>,
                { fullWidth: true },
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
