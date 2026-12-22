import type { CSSProperties, ReactNode } from 'react';
import { EyeOff } from 'lucide-react';
import { buildSiteStyleVars } from './siteStyle';
import type {
  SiteStyle,
  TextColsBlock,
  TextColsElementId,
  TextColsItem,
  TextColsTextId,
} from './types';
import './textCols.css';

export interface TextColsSlots {
  renderText?: (id: TextColsTextId, className: string) => ReactNode;
  renderItemField?: (
    item: TextColsItem,
    field: 'title' | 'text',
    className: string,
  ) => ReactNode;
  renderElement?: (
    id: TextColsElementId,
    node: ReactNode,
    extra?: { fullWidth?: boolean; lockAspectRatio?: boolean },
  ) => ReactNode;
  toolbar?: ReactNode;
  siteStyle?: SiteStyle;
  editorMode?: boolean;
}

interface Props extends TextColsSlots {
  block: TextColsBlock;
}

function stripHtmlText(html: string): string {
  return html.replace(/<[^>]+>/g, '').replace(/&nbsp;/gi, ' ').trim();
}

function formatColNumber(index: number): string {
  return String(index + 1).padStart(2, '0');
}

function getInitials(html: string): string {
  const plain = stripHtmlText(html);
  if (!plain) return 'А';
  const words = plain.split(/\s+/).filter(Boolean);
  if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
  return `${words[0][0] ?? ''}${words[1][0] ?? ''}`.toUpperCase();
}

function QuoteMarkIcon() {
  return (
    <svg
      className="tc-quote-svg"
      width="40"
      height="40"
      viewBox="0 0 40 40"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M17.5 22.5V12.5H11.5V19.5H15C15 23.2 13.6 25.8 11.2 27.5"
        stroke="currentColor"
        strokeWidth="2.67"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M30.5 22.5V12.5H24.5V19.5H28C28 23.2 26.6 25.8 24.2 27.5"
        stroke="currentColor"
        strokeWidth="2.67"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function TextColsSection({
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
    ((id: TextColsTextId, className: string) => (
      <div className={className} dangerouslySetInnerHTML={{ __html: block.content[id] }} />
    ));

  const itemField =
    renderItemField ??
    ((item: TextColsItem, field: 'title' | 'text', className: string) => (
      <div className={className} dangerouslySetInnerHTML={{ __html: item[field] }} />
    ));

  const slot =
    renderElement ??
    ((id: TextColsElementId, node: ReactNode, extra?: { fullWidth?: boolean }) => {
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
        <div className="tc-item-slot" data-cv-el={id} data-resized={s ? 'true' : undefined}>
          <div
            className="tc-item-box"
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

  const showTitle = editorMode || stripHtmlText(block.content.title).length > 0;
  const showSubtitle = editorMode || stripHtmlText(block.content.subtitle).length > 0;
  const showAuthorName = editorMode || stripHtmlText(block.content.authorName).length > 0;
  const showAuthorRole = editorMode || stripHtmlText(block.content.authorRole).length > 0;
  const showAuthor = showAuthorName || showAuthorRole;
  const initials = getInitials(block.content.authorName);

  return (
    <section
      className="tc-block"
      style={sectionStyle}
      data-block-id={block.id}
      data-block-type="textCols"
      data-mode={block.mode}
      data-numbered={block.numbered ? 'true' : undefined}
      data-head-align={block.headAlign}
      data-quote-align={block.quoteAlign}
      data-quote-size={block.quoteSize}
      data-theme={block.theme ?? 'auto'}
      data-spacing={block.spacing}
      data-width={block.contentWidth}
      data-hidden={block.hidden ? 'true' : undefined}
    >
      {toolbar}
      {block.hidden && (
        <div className="tc-hidden-badge">
          <EyeOff size={14} />
          Скрыт
        </div>
      )}

      <div className="tc-wrap">
        <div className="tc-inner">
          {block.mode === 'cols' ? (
            <>
              {(showTitle || showSubtitle) && (
                <div className="tc-head">
                  {showTitle && slot('title', text('title', 'tc-title'))}
                  {showSubtitle && slot('subtitle', text('subtitle', 'tc-subtitle'))}
                </div>
              )}

              {slot(
                'grid',
                <div className="tc-grid">
                  {block.items.map((item, idx) => {
                    const showText = editorMode || stripHtmlText(item.text).length > 0;
                    return (
                      <article key={item.id} className="tc-col">
                        <div className="tc-col-head">
                          {block.numbered && (
                            <span className="tc-col-num" aria-hidden="true">
                              {formatColNumber(idx)}
                            </span>
                          )}
                          {itemField(item, 'title', 'tc-col-title')}
                        </div>
                        {showText && itemField(item, 'text', 'tc-col-text')}
                      </article>
                    );
                  })}
                </div>,
                { fullWidth: true },
              )}
            </>
          ) : (
            slot(
              'quoteCard',
              <figure className="tc-quote">
                <div className="tc-quote-mark" aria-hidden="true">
                  <QuoteMarkIcon />
                </div>

                <blockquote className="tc-quote-blockquote">
                  {text('quote', 'tc-quote-text')}
                </blockquote>

                {showAuthor && (
                  <figcaption className="tc-quote-author">
                    <div className="tc-quote-avatar" aria-hidden="true">
                      {initials}
                    </div>
                    <div className="tc-quote-meta">
                      {showAuthorName && text('authorName', 'tc-quote-name')}
                      {showAuthorRole && text('authorRole', 'tc-quote-role')}
                    </div>
                  </figcaption>
                )}
              </figure>,
              { fullWidth: true },
            )
          )}
        </div>
      </div>
    </section>
  );
}
