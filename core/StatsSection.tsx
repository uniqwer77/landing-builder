import type { CSSProperties, ReactNode } from 'react';
import { EyeOff } from 'lucide-react';
import {
  buildSiteStyleVars,
  getContrastColor,
  isValidHexColor,
  normalizeHexColor,
} from './siteStyle';
import type {
  SiteStyle,
  StatsBlock,
  StatsElementId,
  StatsMetric,
  StatsTextId,
} from './types';
import './stats.css';

export interface StatsSlots {
  renderText?: (id: StatsTextId, className: string) => ReactNode;
  renderMetricField?: (
    metric: StatsMetric,
    field: 'value' | 'suffix' | 'label',
    className: string,
  ) => ReactNode;
  renderElement?: (
    id: StatsElementId,
    node: ReactNode,
    extra?: { fullWidth?: boolean; lockAspectRatio?: boolean },
  ) => ReactNode;
  toolbar?: ReactNode;
  siteStyle?: SiteStyle;
  editorMode?: boolean;
  editingKey?: string | null;
}

interface Props extends StatsSlots {
  block: StatsBlock;
}

function stripHtmlText(html: string): string {
  return html.replace(/<[^>]+>/g, '').replace(/&nbsp;/gi, ' ').trim();
}

function getDesktopColumns(count: number): number {
  if (count <= 1) return 1;
  if (count === 2) return 2;
  if (count === 3) return 3;
  return 4;
}

function isSpacedSuffix(html: string): boolean {
  const trimmed = stripHtmlText(html);
  if (!trimmed) return false;
  return !/^[%+₽$€°.,;:!?]/.test(trimmed);
}

export function StatsSection({
  block,
  renderText,
  renderMetricField,
  renderElement,
  toolbar,
  siteStyle,
  editingKey,
}: Props) {
  const text =
    renderText ??
    ((id: StatsTextId, className: string) => (
      <div className={className} dangerouslySetInnerHTML={{ __html: block.content[id] }} />
    ));

  const metricField =
    renderMetricField ??
    ((metric: StatsMetric, field: 'value' | 'suffix' | 'label', className: string) => (
      <div className={className} dangerouslySetInnerHTML={{ __html: metric[field] }} />
    ));

  const item =
    renderElement ??
    ((id: StatsElementId, node: ReactNode, extra?: { fullWidth?: boolean }) => {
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
        <div className="stats-item-slot" data-cv-el={id} data-resized={s ? 'true' : undefined}>
          <div
            className="stats-item-box"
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

  const sectionStyle: CSSProperties | undefined =
    customAccent || siteStyle
      ? ({
          ...baseVars,
          ...(customAccent
            ? {
                '--stats-accent': customAccent,
                '--stats-accent-fg': getContrastColor(customAccent),
              }
            : {}),
        } as CSSProperties)
      : undefined;

  const showSubtitle =
    editingKey === 'subtitle' || stripHtmlText(block.content.subtitle).length > 0;
  const cols = getDesktopColumns(block.metrics.length);

  return (
    <section
      className="stats-block"
      style={sectionStyle}
      data-block-id={block.id}
      data-block-type="stats"
      data-theme={block.theme ?? 'auto'}
      data-spacing={block.spacing}
      data-width={block.contentWidth}
      data-hidden={block.hidden ? 'true' : undefined}
    >
      {toolbar}
      {block.hidden && (
        <div className="stats-hidden-badge">
          <EyeOff size={14} />
          Скрыт
        </div>
      )}

      <div className="stats-wrap">
        <div className="stats-inner">
          <div className="stats-head">
            {item('title', text('title', 'stats-title'))}
            {showSubtitle && item('subtitle', text('subtitle', 'stats-subtitle'))}
          </div>

          {block.metrics.length > 0 && (
            <div className="stats-grid-wrap">
              {item(
                'grid',
                <div
                  className="stats-grid"
                  style={{ '--stats-cols': String(cols) } as CSSProperties}
                  data-single={block.metrics.length === 1 ? 'true' : undefined}
                >
                  {block.metrics.map((metric) => {
                    const hasSuffix =
                      editingKey === `metric:${metric.id}:suffix` ||
                      stripHtmlText(metric.suffix).length > 0;
                    const hasLabel =
                      editingKey === `metric:${metric.id}:label` ||
                      stripHtmlText(metric.label).length > 0;
                    const spaced = isSpacedSuffix(metric.suffix);
                    return (
                      <div key={metric.id} className="stats-metric">
                        <div className="stats-num">
                          {metricField(metric, 'value', 'stats-value')}
                          {hasSuffix &&
                            metricField(
                              metric,
                              'suffix',
                              spaced ? 'stats-suffix stats-suffix-spaced' : 'stats-suffix',
                            )}
                        </div>
                        {hasLabel && metricField(metric, 'label', 'stats-label')}
                      </div>
                    );
                  })}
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
