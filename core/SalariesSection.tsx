import type { CSSProperties, ReactNode } from 'react';
import { EyeOff } from 'lucide-react';
import { buildSiteStyleVars, isValidHexColor, normalizeHexColor } from './siteStyle';
import type {
  SalariesBlock,
  SalariesElementId,
  SalariesTextId,
  SiteStyle,
} from './types';
import './salaries.css';

export interface SalariesSlots {
  renderText?: (id: SalariesTextId, className: string) => ReactNode;
  renderElement?: (
    id: SalariesElementId,
    node: ReactNode,
    extra?: { fullWidth?: boolean },
  ) => ReactNode;
  toolbar?: ReactNode;
  siteStyle?: SiteStyle;
  editorMode?: boolean;
}

interface Props extends SalariesSlots {
  block: SalariesBlock;
}

function stripHtmlText(html: string): string {
  return html.replace(/<[^>]+>/g, '').replace(/&nbsp;/gi, ' ').trim();
}

function clampPercent(value: number): number {
  if (!Number.isFinite(value)) return 0;
  return Math.max(0, Math.min(100, Math.round(value)));
}

export function SalariesSection({
  block,
  renderText,
  renderElement,
  toolbar,
  siteStyle,
  editorMode = false,
}: Props) {
  const text =
    renderText ??
    ((id: SalariesTextId, className: string) => (
      <div className={className} dangerouslySetInnerHTML={{ __html: block.content[id] }} />
    ));

  const slot =
    renderElement ??
    ((id: SalariesElementId, node: ReactNode) => {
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
        <div className="sal-item-slot" data-cv-el={id} data-resized={s ? 'true' : undefined}>
          <div className="sal-item-box" style={boxStyle}>
            {node}
          </div>
        </div>
      );
    });

  const baseVars = siteStyle
    ? (buildSiteStyleVars(siteStyle) as Record<string, string | number>)
    : {};
  const customAccent =
    block.accentColor && isValidHexColor(block.accentColor)
      ? normalizeHexColor(block.accentColor)
      : '';
  const sectionStyle: CSSProperties | undefined =
    Object.keys(baseVars).length > 0 || customAccent
      ? ({
          ...baseVars,
          ...(customAccent
            ? {
                '--sal-accent-override': customAccent,
              }
            : {}),
        } as CSSProperties)
      : undefined;

  const showTitle = editorMode || stripHtmlText(block.content.title).length > 0;
  const showSubtitle = stripHtmlText(block.content.subtitle).length > 0;
  const showNote = block.note.trim().length > 0;

  const listNode = (
    <div className="sal-list" data-layout={block.layout}>
      {block.items.map((item) => {
        const pct = clampPercent(item.percent);
        return (
          <div
            key={item.id}
            className="sal-row"
            data-layout={block.layout}
            data-site-rect={block.layout === 'cards' ? '' : undefined}
          >
            <div className="sal-lv">
              <div className="sal-level">{item.level}</div>
              {item.experience.trim().length > 0 && (
                <div className="sal-exp">{item.experience}</div>
              )}
            </div>

            <div className="sal-bar" aria-hidden="true">
              <span className="sal-bar-fill" style={{ width: `${pct}%` }} />
            </div>

            <div className="sal-sum">{item.salary}</div>
          </div>
        );
      })}
    </div>
  );

  return (
    <section
      className="sal-block"
      data-block-id={block.id}
      data-block-type="salaries"
      data-layout={block.layout}
      data-theme={block.theme ?? 'auto'}
      data-spacing={block.spacing}
      data-width={block.contentWidth}
      data-hidden={block.hidden ? 'true' : undefined}
      style={sectionStyle}
    >
      {toolbar}

      {block.hidden && (
        <div className="sal-hidden-badge">
          <EyeOff size={13} />
          Блок скрыт — не виден в превью и публикации
        </div>
      )}

      <div className="sal-wrap">
        <div className="sal-inner">
          {(showTitle || showSubtitle) && (
            <div className="sal-head">
              {showTitle && slot('title', text('title', 'sal-title'), { fullWidth: true })}
              {showSubtitle &&
                slot('subtitle', text('subtitle', 'sal-subtitle'), { fullWidth: true })}
            </div>
          )}

          {block.items.length > 0 && slot('list', listNode, { fullWidth: true })}

          {showNote && <p className="sal-note">{block.note}</p>}
        </div>
      </div>
    </section>
  );
}
