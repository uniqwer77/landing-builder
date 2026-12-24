import type { CSSProperties, ReactNode } from 'react';
import { EyeOff, X } from 'lucide-react';
import {
  buildSiteStyleVars,
  getContrastColor,
  isValidHexColor,
  normalizeHexColor,
} from './siteStyle';
import type {
  PromoBarBlock,
  PromoBarElementId,
  PromoBarTextId,
  SiteStyle,
} from './types';
import './promoBar.css';

export interface PromoBarSlots {
  renderText?: (id: PromoBarTextId, className: string) => ReactNode;
  renderElement?: (
    id: PromoBarElementId,
    node: ReactNode,
    extra?: { fullWidth?: boolean },
  ) => ReactNode;
  toolbar?: ReactNode;
  siteStyle?: SiteStyle;
  editorMode?: boolean;
}

interface Props extends PromoBarSlots {
  block: PromoBarBlock;
}

function stripHtmlText(html: string): string {
  return html.replace(/<[^>]+>/g, '').replace(/&nbsp;/gi, ' ').trim();
}

export function PromoBarSection({
  block,
  renderText,
  renderElement,
  toolbar,
  siteStyle,
  editorMode = false,
}: Props) {
  const text =
    renderText ??
    ((id: PromoBarTextId, className: string) => (
      <div className={className} dangerouslySetInnerHTML={{ __html: block.content[id] }} />
    ));

  const slot =
    renderElement ??
    ((id: PromoBarElementId, node: ReactNode) => {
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
        <div className="pb-item-slot" data-cv-el={id} data-resized={s ? 'true' : undefined}>
          <div className="pb-item-box" style={boxStyle}>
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
                '--pb-accent-override': customAccent,
                '--pb-accent-override-fg': getContrastColor(customAccent),
              }
            : {}),
        } as CSSProperties)
      : undefined;

  const badgeText = block.badge.trim();
  const ctaLabel = block.ctaLabel.trim();
  const ctaUrl = block.ctaUrl.trim() || '#';
  const showText = editorMode || stripHtmlText(block.content.text).length > 0;

  const contentNode = (
    <div className="pb-content">
      {badgeText.length > 0 && <span className="pb-badge">{badgeText}</span>}
      {showText && text('text', 'pb-text')}
      {ctaLabel.length > 0 &&
        (editorMode ? (
          <span className="pb-cta">{ctaLabel}&nbsp;&rarr;</span>
        ) : (
          <a className="pb-cta" href={ctaUrl}>
            {ctaLabel}&nbsp;&rarr;
          </a>
        ))}
    </div>
  );

  return (
    <section
      className="pb-block"
      data-block-id={block.id}
      data-block-type="promoBar"
      data-variant={block.variant}
      data-theme={block.theme ?? 'auto'}
      data-spacing={block.spacing}
      data-width={block.contentWidth}
      data-dismissible={block.dismissible ? 'true' : 'false'}
      data-hidden={block.hidden ? 'true' : undefined}
      style={sectionStyle}
    >
      {toolbar}

      {block.hidden && (
        <div className="pb-hidden-badge">
          <EyeOff size={12} />
          Скрыт
        </div>
      )}

      <div className="pb-wrap">
        <div className="pb-inner">{slot('content', contentNode)}</div>

        {block.dismissible && (
          <button
            type="button"
            className="pb-close"
            aria-label="Закрыть промо-полосу"
            title={editorMode ? 'Кнопка закрытия (работает в превью и на сайте)' : 'Закрыть'}
          >
            <X size={15} strokeWidth={1.6} />
          </button>
        )}
      </div>
    </section>
  );
}
