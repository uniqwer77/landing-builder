import type { CSSProperties, ReactNode } from 'react';
import { Check, EyeOff } from 'lucide-react';
import { buildSiteStyleVars, isValidHexColor, normalizeHexColor } from './siteStyle';
import type {
  GuaranteeBlock,
  GuaranteeElementId,
  GuaranteeTextId,
  SiteStyle,
} from './types';
import './guarantee.css';

export interface GuaranteeSlots {
  renderText?: (id: GuaranteeTextId, className: string) => ReactNode;
  renderElement?: (
    id: GuaranteeElementId,
    node: ReactNode,
    extra?: { fullWidth?: boolean },
  ) => ReactNode;
  toolbar?: ReactNode;
  siteStyle?: SiteStyle;
  editorMode?: boolean;
}

interface Props extends GuaranteeSlots {
  block: GuaranteeBlock;
}

function stripHtmlText(html: string): string {
  return html.replace(/<[^>]+>/g, '').replace(/&nbsp;/gi, ' ').trim();
}

export function GuaranteeSection({
  block,
  renderText,
  renderElement,
  toolbar,
  siteStyle,
  editorMode = false,
}: Props) {
  const text =
    renderText ??
    ((id: GuaranteeTextId, className: string) => (
      <div className={className} dangerouslySetInnerHTML={{ __html: block.content[id] }} />
    ));

  const slot =
    renderElement ??
    ((id: GuaranteeElementId, node: ReactNode) => {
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
        <div className="gu-item-slot" data-cv-el={id} data-resized={s ? 'true' : undefined}>
          <div className="gu-item-box" style={boxStyle}>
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
                '--gu-accent-override': customAccent,
                '--gu-accent-fg-override': '#ffffff',
              }
            : {}),
        } as CSSProperties)
      : undefined;

  const showTitle = editorMode || stripHtmlText(block.content.title).length > 0;
  const showDesc = editorMode || stripHtmlText(block.content.description).length > 0;
  const showBadge =
    block.badgeValue.trim().length > 0 || block.badgeLabel.trim().length > 0;

  const cardNode = (
    <div
      className="gu-card"
      data-layout={block.layout}
      data-site-rect={block.layout === 'band' ? undefined : ''}
    >
      {showBadge && (
        <div className="gu-badge">
          {block.badgeValue.trim().length > 0 && (
            <span className="gu-badge-value">{block.badgeValue}</span>
          )}
          {block.badgeLabel.trim().length > 0 && (
            <span className="gu-badge-label">{block.badgeLabel}</span>
          )}
        </div>
      )}

      <div className="gu-body">
        {showTitle && text('title', 'gu-title')}
        {showDesc && text('description', 'gu-desc')}

        {block.items.length > 0 && (
          <div className="gu-points">
            {block.items.map((item) => (
              <div key={item.id} className="gu-point">
                <span className="gu-check" aria-hidden="true">
                  <Check size={14} strokeWidth={2.2} />
                </span>
                <span className="gu-point-text">{item.text}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );

  return (
    <section
      className="gu-block"
      data-block-id={block.id}
      data-block-type="guarantee"
      data-layout={block.layout}
      data-theme={block.theme ?? 'auto'}
      data-spacing={block.spacing}
      data-width={block.contentWidth}
      data-hidden={block.hidden ? 'true' : undefined}
      style={sectionStyle}
    >
      {toolbar}

      {block.hidden && (
        <div className="gu-hidden-badge">
          <EyeOff size={13} />
          Блок скрыт — не виден в превью и публикации
        </div>
      )}

      <div className="gu-wrap">
        <div className="gu-inner">
          {slot('card', cardNode, { fullWidth: true })}
        </div>
      </div>
    </section>
  );
}
