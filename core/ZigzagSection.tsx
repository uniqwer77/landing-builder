import type { CSSProperties, ReactNode } from 'react';
import { EyeOff } from 'lucide-react';
import { buildSiteStyleVars, isValidHexColor, normalizeHexColor } from './siteStyle';
import type {
  SiteStyle,
  ZigzagBlock,
  ZigzagElementId,
  ZigzagItem,
  ZigzagTextId,
} from './types';
import './zigzag.css';

export type ZigzagItemField = 'title' | 'text';

export interface ZigzagSlots {
  renderText?: (id: ZigzagTextId, className: string) => ReactNode;
  renderItemField?: (
    item: ZigzagItem,
    field: ZigzagItemField,
    className: string,
  ) => ReactNode;
  renderElement?: (
    id: ZigzagElementId,
    node: ReactNode,
    extra?: { fullWidth?: boolean },
  ) => ReactNode;
  toolbar?: ReactNode;
  siteStyle?: SiteStyle;
  editorMode?: boolean;
}

interface Props extends ZigzagSlots {
  block: ZigzagBlock;
}

function stripHtmlText(html: string): string {
  return html.replace(/<[^>]+>/g, '').replace(/&nbsp;/gi, ' ').trim();
}

export function ZigzagSection({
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
    ((id: ZigzagTextId, className: string) => (
      <div className={className} dangerouslySetInnerHTML={{ __html: block.content[id] }} />
    ));

  const itemField =
    renderItemField ??
    ((item: ZigzagItem, field: ZigzagItemField, className: string) => (
      <div className={className} dangerouslySetInnerHTML={{ __html: item[field] }} />
    ));

  const slot =
    renderElement ??
    ((id: ZigzagElementId, node: ReactNode, extra?: { fullWidth?: boolean }) => {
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
        <div className="zz-item-slot" data-cv-el={id} data-resized={s ? 'true' : undefined}>
          <div
            className="zz-item-box"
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
                '--zz-accent-override': customAccent,
              }
            : {}),
        } as CSSProperties)
      : undefined;

  const showTitle = editorMode || stripHtmlText(block.content.title).length > 0;
  const showSubtitle = stripHtmlText(block.content.subtitle).length > 0;
  const showHeader = showTitle || showSubtitle;

  return (
    <section
      className="zz-block"
      style={sectionStyle}
      data-block-id={block.id}
      data-block-type="zigzag"
      data-layout={block.layout}
      data-theme={block.theme ?? 'auto'}
      data-spacing={block.spacing}
      data-width={block.contentWidth}
      data-hidden={block.hidden ? 'true' : undefined}
    >
      {toolbar}
      {block.hidden && (
        <div className="zz-hidden-badge">
          <EyeOff size={14} />
          Скрыт
        </div>
      )}

      <div className="zz-wrap">
        <div className="zz-inner">
          {showHeader && (
            <div className="zz-head">
              {showTitle && slot('title', text('title', 'zz-title'), { fullWidth: true })}
              {showSubtitle &&
                slot('subtitle', text('subtitle', 'zz-subtitle'), { fullWidth: true })}
            </div>
          )}

          {block.items.length > 0 &&
            slot(
              'list',
              <div className="zz-list">
                {block.items.map((item, idx) => {
                  const num = String(idx + 1).padStart(2, '0');
                  const placeholderText = item.imagePlaceholder.trim() || 'фото';
                  return (
                    <div key={item.id} className="zz-row">
                      <div className="zz-text-col">
                        <div className="zz-num">{num}</div>
                        {itemField(item, 'title', 'zz-item-title')}
                        {itemField(item, 'text', 'zz-item-text')}
                      </div>

                      <div className="zz-media" data-site-rect>
                        {item.image ? (
                          <img className="zz-img" src={item.image} alt={placeholderText} />
                        ) : (
                          <div className="zz-ph">
                            <span className="zz-ph-badge">{placeholderText}</span>
                          </div>
                        )}
                      </div>
                    </div>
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
