import type { CSSProperties, ReactNode } from 'react';
import { EyeOff } from 'lucide-react';
import { buildSiteStyleVars, isValidHexColor, normalizeHexColor } from './siteStyle';
import type {
  AudienceBlock,
  AudienceElementId,
  AudienceItem,
  AudienceTextId,
  SiteStyle,
} from './types';
import './audience.css';

export type AudienceItemField = 'tag' | 'title' | 'text';

export interface AudienceSlots {
  renderText?: (id: AudienceTextId, className: string) => ReactNode;
  renderItemField?: (
    item: AudienceItem,
    field: AudienceItemField,
    className: string,
  ) => ReactNode;
  renderElement?: (
    id: AudienceElementId,
    node: ReactNode,
    extra?: { fullWidth?: boolean },
  ) => ReactNode;
  toolbar?: ReactNode;
  siteStyle?: SiteStyle;
  editorMode?: boolean;
}

interface Props extends AudienceSlots {
  block: AudienceBlock;
}

function stripHtmlText(html: string): string {
  return html.replace(/<[^>]+>/g, '').replace(/&nbsp;/gi, ' ').trim();
}

export function AudienceSection({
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
    ((id: AudienceTextId, className: string) => (
      <div className={className} dangerouslySetInnerHTML={{ __html: block.content[id] }} />
    ));

  const itemField =
    renderItemField ??
    ((item: AudienceItem, field: AudienceItemField, className: string) => (
      <div className={className} dangerouslySetInnerHTML={{ __html: item[field] }} />
    ));

  const slot =
    renderElement ??
    ((id: AudienceElementId, node: ReactNode, extra?: { fullWidth?: boolean }) => {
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
        <div className="au-item-slot" data-cv-el={id} data-resized={s ? 'true' : undefined}>
          <div
            className="au-item-box"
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
                '--au-accent-override': customAccent,
              }
            : {}),
        } as CSSProperties)
      : undefined;

  const showTitle = editorMode || stripHtmlText(block.content.title).length > 0;
  const showSubtitle = stripHtmlText(block.content.subtitle).length > 0;
  const showHeader = showTitle || showSubtitle;
  const isPhotoLayout = block.layout === 'photo';

  return (
    <section
      className="au-block"
      style={sectionStyle}
      data-block-id={block.id}
      data-block-type="audience"
      data-layout={block.layout}
      data-theme={block.theme ?? 'auto'}
      data-spacing={block.spacing}
      data-width={block.contentWidth}
      data-hidden={block.hidden ? 'true' : undefined}
    >
      {toolbar}
      {block.hidden && (
        <div className="au-hidden-badge">
          <EyeOff size={14} />
          Скрыт
        </div>
      )}

      <div className="au-wrap">
        <div className="au-inner">
          {showHeader && (
            <div className="au-head">
              {showTitle && slot('title', text('title', 'au-title'), { fullWidth: true })}
              {showSubtitle &&
                slot('subtitle', text('subtitle', 'au-subtitle'), { fullWidth: true })}
            </div>
          )}

          {block.items.length > 0 &&
            slot(
              'items',
              <div className="au-grid">
                {block.items.map((item) => {
                  const altText = stripHtmlText(item.title) || 'фото';
                  const showTag = editorMode || stripHtmlText(item.tag).length > 0;
                  const showText = editorMode || stripHtmlText(item.text).length > 0;

                  if (isPhotoLayout) {
                    return (
                      <article key={item.id} className="au-card" data-site-rect>
                        <div className="au-media">
                          {item.image ? (
                            <img className="au-img" src={item.image} alt={altText} />
                          ) : (
                            <div className="au-ph">
                              <span className="au-ph-badge">фото</span>
                            </div>
                          )}
                        </div>
                        <div className="au-card-body">
                          {showTag && itemField(item, 'tag', 'au-tag')}
                          <div className="au-card-content">
                            {itemField(item, 'title', 'au-card-title')}
                            {showText && itemField(item, 'text', 'au-card-text')}
                          </div>
                        </div>
                      </article>
                    );
                  }

                  return (
                    <article key={item.id} className="au-card" data-site-rect>
                      {showTag && itemField(item, 'tag', 'au-tag')}
                      <div className="au-card-content">
                        {itemField(item, 'title', 'au-card-title')}
                        {showText && itemField(item, 'text', 'au-card-text')}
                      </div>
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
