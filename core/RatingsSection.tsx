import type { CSSProperties, ReactNode } from 'react';
import { EyeOff, Star } from 'lucide-react';
import { buildSiteStyleVars, isValidHexColor, normalizeHexColor } from './siteStyle';
import type {
  RatingItem,
  RatingsBlock,
  RatingsElementId,
  RatingsTextId,
  SiteStyle,
} from './types';
import './ratings.css';

export interface RatingsSlots {
  renderText?: (id: RatingsTextId, className: string) => ReactNode;
  renderElement?: (
    id: RatingsElementId,
    node: ReactNode,
    extra?: { fullWidth?: boolean },
  ) => ReactNode;
  toolbar?: ReactNode;
  siteStyle?: SiteStyle;
  editorMode?: boolean;
}

interface Props extends RatingsSlots {
  block: RatingsBlock;
}

function stripHtmlText(html: string): string {
  return html.replace(/<[^>]+>/g, '').replace(/&nbsp;/gi, ' ').trim();
}

function parseRatingScore(raw: string): number {
  const num = Number.parseFloat(raw.replace(',', '.'));
  if (!Number.isFinite(num)) return 5;
  return Math.max(0, Math.min(5, num));
}

function isSafeHref(raw: string): boolean {
  const trimmed = raw.trim();
  if (!trimmed) return false;
  return /^https?:\/\//i.test(trimmed);
}

function StarsRow({ rating }: { rating: string }) {
  const score = parseRatingScore(rating);
  const fullCount = Math.round(score);
  return (
    <div className="rt-stars" aria-label={`Оценка ${rating} из 5`}>
      {[1, 2, 3, 4, 5].map((index) => (
        <Star
          key={index}
          className="rt-star"
          size={14}
          strokeWidth={1.6}
          color="#FFB020"
          fill={index <= fullCount ? 'none' : 'none'}
          style={{ opacity: index <= fullCount ? 1 : 0.32 }}
        />
      ))}
    </div>
  );
}

export function RatingsSection({
  block,
  renderText,
  renderElement,
  toolbar,
  siteStyle,
  editorMode = false,
}: Props) {
  const text =
    renderText ??
    ((id: RatingsTextId, className: string) => (
      <div className={className} dangerouslySetInnerHTML={{ __html: block.content[id] }} />
    ));

  const slot =
    renderElement ??
    ((id: RatingsElementId, node: ReactNode, extra?: { fullWidth?: boolean }) => {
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
        <div className="rt-item-slot" data-cv-el={id} data-resized={s ? 'true' : undefined}>
          <div
            className="rt-item-box"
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
                '--rt-accent-override': customAccent,
                '--rt-accent-fg-override': '#ffffff',
              }
            : {}),
        } as CSSProperties)
      : undefined;

  const showTitle = editorMode || stripHtmlText(block.content.title).length > 0;
  const showSubtitle = stripHtmlText(block.content.subtitle).length > 0;

  const renderCard = (item: RatingItem) => {
    const inner = (
      <>
        <div className="rt-score">{item.rating || '5.0'}</div>
        <div className="rt-meta">
          <StarsRow rating={item.rating || '5.0'} />
          <div className="rt-platform">{item.platform}</div>
          {item.reviewsCount && <div className="rt-count">{item.reviewsCount}</div>}
        </div>
      </>
    );

    if (!editorMode && isSafeHref(item.url)) {
      return (
        <a
          key={item.id}
          className="rt-card"
          href={item.url.trim()}
          target="_blank"
          rel="noopener noreferrer"
          data-site-rect
        >
          {inner}
        </a>
      );
    }

    return (
      <article key={item.id} className="rt-card" data-site-rect>
        {inner}
      </article>
    );
  };

  const containerClass =
    block.layout === 'cards' ? 'rt-cards' : block.layout === 'strip' ? 'rt-strip' : 'rt-row';

  const listNode =
    block.items.length === 0 ? (
      <div className="rt-empty">Добавьте площадки в панели настроек справа</div>
    ) : (
      <div className={containerClass}>{block.items.map(renderCard)}</div>
    );

  return (
    <section
      className="rt-block"
      data-block-id={block.id}
      data-block-type="ratings"
      data-layout={block.layout}
      data-theme={block.theme ?? 'auto'}
      data-spacing={block.spacing}
      data-width={block.contentWidth}
      data-hidden={block.hidden ? 'true' : undefined}
      style={sectionStyle}
    >
      {toolbar}

      {block.hidden && (
        <div className="rt-hidden-badge">
          <EyeOff size={13} />
          Блок скрыт — не виден в превью и публикации
        </div>
      )}

      <div className="rt-wrap">
        <div className="rt-inner">
          <div className="rt-stack">
            {(showTitle || showSubtitle) && (
              <div className="rt-head">
                {showTitle && slot('title', text('title', 'rt-title'))}
                {showSubtitle && slot('subtitle', text('subtitle', 'rt-subtitle'))}
              </div>
            )}

            <div className="rt-content-wrap">
              {slot('list', listNode, { fullWidth: true })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
