import type { CSSProperties, ReactNode } from 'react';
import { ArrowRight, EyeOff, Star } from 'lucide-react';
import { buildSiteStyleVars } from './siteStyle';
import type {
  ReviewsBlock,
  ReviewsElementId,
  ReviewsItem,
  ReviewsTextId,
  SiteStyle,
} from './types';
import './reviews.css';

export type ReviewsItemField = 'name' | 'role' | 'text' | 'sourceLabel';

export interface ReviewsSlots {
  renderText?: (id: ReviewsTextId, className: string) => ReactNode;
  renderItemField?: (
    item: ReviewsItem,
    field: ReviewsItemField,
    className: string,
  ) => ReactNode;
  renderElement?: (
    id: ReviewsElementId,
    node: ReactNode,
    extra?: { fullWidth?: boolean; lockAspectRatio?: boolean },
  ) => ReactNode;
  toolbar?: ReactNode;
  siteStyle?: SiteStyle;
  editorMode?: boolean;
}

interface Props extends ReviewsSlots {
  block: ReviewsBlock;
}

const STARS = [0, 1, 2, 3, 4] as const;

function stripHtmlText(html: string): string {
  return html.replace(/<[^>]+>/g, '').replace(/&nbsp;/gi, ' ').trim();
}

function getAvatarInitial(nameHtml: string): string {
  const plain = stripHtmlText(nameHtml);
  return plain ? plain.charAt(0).toUpperCase() : '?';
}

function sanitizeHref(raw: string): string {
  const trimmed = raw.trim();
  if (!trimmed) return '';
  if (/^(https?:\/\/|mailto:|tel:|\/|#)/i.test(trimmed)) return trimmed;
  return `https://${trimmed}`;
}

export function ReviewsSection({
  block,
  renderText,
  renderItemField,
  renderElement,
  toolbar,
  siteStyle,
  editorMode = false,
}: Props) {
  const text =
    renderText ??
    ((id: ReviewsTextId, className: string) => (
      <div className={className} dangerouslySetInnerHTML={{ __html: block.content[id] }} />
    ));

  const itemField =
    renderItemField ??
    ((item: ReviewsItem, field: ReviewsItemField, className: string) => (
      <div className={className} dangerouslySetInnerHTML={{ __html: item[field] }} />
    ));

  const slot =
    renderElement ??
    ((id: ReviewsElementId, node: ReactNode, extra?: { fullWidth?: boolean }) => {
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
        <div className="rev-item-slot" data-cv-el={id} data-resized={s ? 'true' : undefined}>
          <div
            className="rev-item-box"
            data-full={extra?.fullWidth ? 'true' : undefined}
            style={boxStyle}
          >
            {node}
          </div>
        </div>
      );
    });

  const sectionStyle: CSSProperties | undefined = siteStyle
    ? (buildSiteStyleVars(siteStyle) as CSSProperties)
    : undefined;

  const showEyebrow = editorMode || stripHtmlText(block.content.eyebrow).length > 0;
  const showSubtitle = editorMode || stripHtmlText(block.content.subtitle).length > 0;
  const effectiveLayout = block.layout === 'dark' ? 'grid3' : block.layout;
  const effectiveTheme = block.theme ?? (block.layout === 'dark' ? 'dark' : 'auto');

  return (
    <section
      className="rev-block"
      style={sectionStyle}
      data-block-id={block.id}
      data-block-type="reviews"
      data-layout={effectiveLayout}
      data-theme={effectiveTheme}
      data-spacing={block.spacing}
      data-width={block.contentWidth}
      data-hidden={block.hidden ? 'true' : undefined}
    >
      {toolbar}
      {block.hidden && (
        <div className="rev-hidden-badge">
          <EyeOff size={14} />
          Скрыт
        </div>
      )}

      <div className="rev-wrap">
        <div className="rev-inner">
          <div className="rev-head">
            {showEyebrow && slot('eyebrow', text('eyebrow', 'rev-eyebrow'))}
            {slot('title', text('title', 'rev-title'))}
            {showSubtitle && slot('subtitle', text('subtitle', 'rev-subtitle'))}
          </div>

          {slot(
            'grid',
            <div className="rev-grid">
              {block.items.map((item) => {
                const showRole = editorMode || stripHtmlText(item.role).length > 0;
                const hasSourceLabel = stripHtmlText(item.sourceLabel).length > 0;
                const showLink = editorMode || hasSourceLabel;
                const href = sanitizeHref(item.sourceUrl);
                const hasQuoteText = stripHtmlText(item.text).length > 0;

                const linkInner = (
                  <>
                    {itemField(item, 'sourceLabel', 'rev-link-text')}
                    <ArrowRight size={15} strokeWidth={1.8} aria-hidden="true" />
                  </>
                );

                return (
                  <article key={item.id} className="rev-card" data-site-rect>
                    <div className="rev-stars" aria-label="Оценка 5 из 5">
                      {STARS.map((i) => (
                        <Star
                          key={i}
                          size={15}
                          fill="#FFB020"
                          color="#FFB020"
                          strokeWidth={1.5}
                          aria-hidden="true"
                        />
                      ))}
                    </div>

                    <div className="rev-text-wrap" data-quoted={hasQuoteText ? 'true' : undefined}>
                      {itemField(item, 'text', 'rev-text')}
                    </div>

                    <div className="rev-foot">
                      <div className="rev-avatar" aria-hidden="true">
                        {getAvatarInitial(item.name)}
                      </div>
                      <div className="rev-author">
                        {itemField(item, 'name', 'rev-name')}
                        {showRole && itemField(item, 'role', 'rev-role')}
                      </div>
                    </div>

                    {showLink &&
                      (editorMode || !href ? (
                        <div className="rev-link">{linkInner}</div>
                      ) : (
                        <a
                          className="rev-link"
                          href={href}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          {linkInner}
                        </a>
                      ))}
                  </article>
                );
              })}
            </div>,
            { fullWidth: true },
          )}
        </div>
      </div>
    </section>
  );
}
