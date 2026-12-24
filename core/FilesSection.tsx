import type { CSSProperties, ReactNode } from 'react';
import { ArrowRight, Download, EyeOff } from 'lucide-react';
import { buildSiteStyleVars, isValidHexColor, normalizeHexColor } from './siteStyle';
import type {
  FilesBlock,
  FilesElementId,
  FilesItem,
  FilesTextId,
  SiteStyle,
} from './types';
import './files.css';

export interface FilesSlots {
  renderText?: (id: FilesTextId, className: string) => ReactNode;
  renderItemField?: (
    item: FilesItem,
    field: 'title' | 'meta',
    className: string,
  ) => ReactNode;
  renderElement?: (
    id: FilesElementId,
    node: ReactNode,
    extra?: { fullWidth?: boolean; align?: 'left' | 'center' },
  ) => ReactNode;
  toolbar?: ReactNode;
  siteStyle?: SiteStyle;
  editorMode?: boolean;
}

interface Props extends FilesSlots {
  block: FilesBlock;
}

function stripHtmlText(html: string): string {
  return html.replace(/<[^>]+>/g, '').replace(/&nbsp;/gi, ' ').trim();
}

function sanitizeHref(raw: string): string {
  const trimmed = raw.trim();
  if (!trimmed) return '';
  if (/^(https?:|mailto:|tel:|\/|#)/i.test(trimmed)) return trimmed;
  return '';
}

export function FilesSection({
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
    ((id: FilesTextId, className: string) => (
      <div className={className} dangerouslySetInnerHTML={{ __html: block.content[id] }} />
    ));

  const itemField =
    renderItemField ??
    ((item: FilesItem, field: 'title' | 'meta', className: string) => (
      <div className={className} dangerouslySetInnerHTML={{ __html: item[field] }} />
    ));

  const slot =
    renderElement ??
    ((
      id: FilesElementId,
      node: ReactNode,
      extra?: { fullWidth?: boolean; align?: 'left' | 'center' },
    ) => {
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
        <div
          className="fl-item-slot"
          data-cv-el={id}
          data-align={extra?.align}
          data-resized={s ? 'true' : undefined}
        >
          <div
            className="fl-item-box"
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
                '--fl-accent-override': customAccent,
              }
            : {}),
        } as CSSProperties)
      : undefined;

  const showTitle = editorMode || stripHtmlText(block.content.title).length > 0;
  const showSubtitle = stripHtmlText(block.content.subtitle).length > 0;
  const showHeader = showTitle || showSubtitle;

  return (
    <section
      className="fl-block"
      style={sectionStyle}
      data-block-id={block.id}
      data-block-type="files"
      data-layout={block.layout}
      data-theme={block.theme ?? 'auto'}
      data-spacing={block.spacing}
      data-width={block.contentWidth}
      data-hidden={block.hidden ? 'true' : undefined}
    >
      {toolbar}
      {block.hidden && (
        <div className="fl-hidden-badge">
          <EyeOff size={14} />
          Скрыт
        </div>
      )}

      <div className="fl-wrap">
        <div className="fl-inner">
          {showHeader && (
            <div className="fl-head">
              {showTitle &&
                slot('title', text('title', 'fl-title'), { fullWidth: true, align: 'center' })}
              {showSubtitle &&
                slot('subtitle', text('subtitle', 'fl-subtitle'), {
                  fullWidth: true,
                  align: 'center',
                })}
            </div>
          )}

          {block.items.length > 0 &&
            slot(
              'list',
              <div className="fl-list">
                {block.items.map((item) => {
                  const safeHref = !editorMode ? sanitizeHref(item.href) : '';
                  const cardInner = (
                    <>
                      <span className="fl-icon" aria-hidden="true">
                        <Download size={22} strokeWidth={1.8} />
                      </span>
                      <div className="fl-info">
                        {itemField(item, 'title', 'fl-item-title')}
                        {(editorMode || stripHtmlText(item.meta).length > 0) &&
                          itemField(item, 'meta', 'fl-item-meta')}
                      </div>
                      <span className="fl-arrow" aria-hidden="true">
                        <ArrowRight size={20} strokeWidth={1.75} />
                      </span>
                    </>
                  );

                  if (safeHref) {
                    return (
                      <a
                        key={item.id}
                        className="fl-card fl-card--link"
                        href={safeHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        download
                      >
                        {cardInner}
                      </a>
                    );
                  }

                  return (
                    <div key={item.id} className="fl-card">
                      {cardInner}
                    </div>
                  );
                })}
              </div>,
              { fullWidth: true, align: 'center' },
            )}
        </div>
      </div>
    </section>
  );
}
