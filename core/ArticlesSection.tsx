import type { CSSProperties, ReactNode } from 'react';
import { EyeOff } from 'lucide-react';
import { buildSiteStyleVars, isValidHexColor, normalizeHexColor } from './siteStyle';
import type {
  ArticlesBlock,
  ArticlesElementId,
  ArticlesTextId,
  SiteStyle,
} from './types';
import './articles.css';

export interface ArticlesSlots {
  renderText?: (id: ArticlesTextId, className: string) => ReactNode;
  renderElement?: (
    id: ArticlesElementId,
    node: ReactNode,
    extra?: { fullWidth?: boolean },
  ) => ReactNode;
  toolbar?: ReactNode;
  siteStyle?: SiteStyle;
  editorMode?: boolean;
}

interface Props extends ArticlesSlots {
  block: ArticlesBlock;
}

function stripHtmlText(html: string): string {
  return html.replace(/<[^>]+>/g, '').replace(/&nbsp;/gi, ' ').trim();
}

export function ArticlesSection({
  block,
  renderText,
  renderElement,
  toolbar,
  siteStyle,
  editorMode = false,
}: Props) {
  const text =
    renderText ??
    ((id: ArticlesTextId, className: string) => (
      <div className={className} dangerouslySetInnerHTML={{ __html: block.content[id] }} />
    ));

  const slot =
    renderElement ??
    ((id: ArticlesElementId, node: ReactNode) => {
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
        <div className="ar-item-slot" data-cv-el={id} data-resized={s ? 'true' : undefined}>
          <div className="ar-item-box" style={boxStyle}>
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
          ...(customAccent ? { '--ar-accent-override': customAccent } : {}),
        } as CSSProperties)
      : undefined;

  const showTitle = editorMode || stripHtmlText(block.content.title).length > 0;
  const showSubtitle = stripHtmlText(block.content.subtitle).length > 0;

  const listNode = (
    <div className="ar-list" data-layout={block.layout}>
      {block.items.map((item, idx) => {
        const isLast = idx === block.items.length - 1;
        const isFeatured = block.layout === 'featured' && idx === 0;
        const hasHref = !editorMode && item.href.trim().length > 0;
        const cardInner = (
          <>
            <div className="ar-cover">
              {item.image ? (
                <img src={item.image} alt={item.title || ''} />
              ) : (
                <div className="ar-ph">
                  <span>обложка статьи</span>
                </div>
              )}
            </div>
            <div className="ar-body">
              {(item.category.trim().length > 0 || item.date.trim().length > 0) && (
                <div className="ar-meta">
                  {item.category.trim().length > 0 && (
                    <b className="ar-category">{item.category}</b>
                  )}
                  {item.date.trim().length > 0 && (
                    <span className="ar-date">{item.date}</span>
                  )}
                </div>
              )}
              {item.title.trim().length > 0 && (
                <h3 className="ar-card-title">{item.title}</h3>
              )}
              {item.excerpt.trim().length > 0 && (
                <p className="ar-card-excerpt">{item.excerpt}</p>
              )}
            </div>
          </>
        );

        if (hasHref) {
          return (
            <a
              key={item.id}
              href={item.href.trim()}
              className="ar-card"
              data-layout={block.layout}
              data-featured={isFeatured ? 'true' : undefined}
              data-last={isLast ? 'true' : undefined}
              data-site-rect={block.layout !== 'list' ? '' : undefined}
            >
              {cardInner}
            </a>
          );
        }

        return (
          <article
            key={item.id}
            className="ar-card"
            data-layout={block.layout}
            data-featured={isFeatured ? 'true' : undefined}
            data-last={isLast ? 'true' : undefined}
            data-site-rect={block.layout !== 'list' ? '' : undefined}
          >
            {cardInner}
          </article>
        );
      })}
    </div>
  );

  return (
    <section
      className="ar-block"
      data-block-id={block.id}
      data-block-type="articles"
      data-layout={block.layout}
      data-theme={block.theme ?? 'auto'}
      data-spacing={block.spacing}
      data-width={block.contentWidth}
      data-hidden={block.hidden ? 'true' : undefined}
      style={sectionStyle}
    >
      {toolbar}

      {block.hidden && (
        <div className="ar-hidden-badge">
          <EyeOff size={13} />
          Блок скрыт — не виден в превью и публикации
        </div>
      )}

      <div className="ar-wrap">
        <div className="ar-inner">
          {(showTitle || showSubtitle) && (
            <div className="ar-head">
              {showTitle && slot('title', text('title', 'ar-title'), { fullWidth: true })}
              {showSubtitle &&
                slot('subtitle', text('subtitle', 'ar-subtitle'), { fullWidth: true })}
            </div>
          )}

          {block.items.length > 0 && slot('list', listNode, { fullWidth: true })}
        </div>
      </div>
    </section>
  );
}
