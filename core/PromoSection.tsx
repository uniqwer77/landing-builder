import type { CSSProperties, ReactNode } from 'react';
import { Check, Copy, EyeOff } from 'lucide-react';
import { buildSiteStyleVars, isValidHexColor, normalizeHexColor } from './siteStyle';
import type {
  PromoBlock,
  PromoElementId,
  PromoTextId,
  SiteStyle,
} from './types';
import './promo.css';

export interface PromoSlots {
  renderText?: (id: PromoTextId, className: string) => ReactNode;
  renderElement?: (
    id: PromoElementId,
    node: ReactNode,
    extra?: { fullWidth?: boolean },
  ) => ReactNode;
  toolbar?: ReactNode;
  siteStyle?: SiteStyle;
  editorMode?: boolean;
  copied?: boolean;
  onCopy?: () => void;
}

interface Props extends PromoSlots {
  block: PromoBlock;
}

function stripHtmlText(html: string): string {
  return html.replace(/<[^>]+>/g, '').replace(/&nbsp;/gi, ' ').trim();
}

export function PromoSection({
  block,
  renderText,
  renderElement,
  toolbar,
  siteStyle,
  editorMode = false,
  copied = false,
  onCopy,
}: Props) {
  const text =
    renderText ??
    ((id: PromoTextId, className: string) => (
      <div className={className} dangerouslySetInnerHTML={{ __html: block.content[id] }} />
    ));

  const slot =
    renderElement ??
    ((id: PromoElementId, node: ReactNode) => {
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
        <div className="pm-item-slot" data-cv-el={id} data-resized={s ? 'true' : undefined}>
          <div className="pm-item-box" style={boxStyle}>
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
                '--pm-accent-override': customAccent,
                '--pm-accent-fg-override': '#ffffff',
              }
            : {}),
        } as CSSProperties)
      : undefined;

  const showEyebrow = editorMode || stripHtmlText(block.content.eyebrow).length > 0;
  const showTitle = editorMode || stripHtmlText(block.content.title).length > 0;
  const showDesc = editorMode || stripHtmlText(block.content.description).length > 0;
  const showCode = block.code.trim().length > 0;
  const showCopyBtn = showCode && block.copyLabel.trim().length > 0;
  const showNote = block.note.trim().length > 0;

  const cardNode = (
    <div
      className="pm-card"
      data-layout={block.layout}
      data-site-rect={block.layout === 'card' ? '' : undefined}
    >
      {showEyebrow && text('eyebrow', 'pm-eyebrow')}
      {showTitle && text('title', 'pm-title')}
      {showDesc && text('description', 'pm-desc')}

      {showCode && (
        <div className="pm-code-box">
          <span className="pm-code-value">{block.code}</span>
          {showCopyBtn && (
            <button
              type="button"
              className="pm-copy-btn"
              data-promo-code={block.code}
              data-copied={copied ? 'true' : undefined}
              onClick={onCopy}
            >
              <span className="pm-copy-icon pm-copy-icon-copy" aria-hidden="true">
                <Copy size={16} strokeWidth={1.8} />
              </span>
              <span className="pm-copy-icon pm-copy-icon-done" aria-hidden="true">
                <Check size={16} strokeWidth={2.2} />
              </span>
              <span className="pm-copy-label">
                {copied ? 'Скопировано' : block.copyLabel}
              </span>
            </button>
          )}
        </div>
      )}

      {showNote && <p className="pm-note">{block.note}</p>}
    </div>
  );

  return (
    <section
      className="pm-block"
      data-block-id={block.id}
      data-block-type="promo"
      data-layout={block.layout}
      data-theme={block.theme ?? 'auto'}
      data-spacing={block.spacing}
      data-width={block.contentWidth}
      data-hidden={block.hidden ? 'true' : undefined}
      style={sectionStyle}
    >
      {toolbar}

      {block.hidden && (
        <div className="pm-hidden-badge">
          <EyeOff size={13} />
          Блок скрыт — не виден в превью и публикации
        </div>
      )}

      <div className="pm-wrap">
        <div className="pm-inner">
          {slot('card', cardNode, { fullWidth: true })}
        </div>
      </div>
    </section>
  );
}
