import type { CSSProperties, ReactNode } from 'react';
import { Check, EyeOff, X } from 'lucide-react';
import { buildSiteStyleVars, isValidHexColor, normalizeHexColor } from './siteStyle';
import type {
  BeforeAfterBlock,
  BeforeAfterElementId,
  BeforeAfterItem,
  BeforeAfterTextId,
  SiteStyle,
} from './types';
import './beforeAfter.css';

export type BeforeAfterSide = 'left' | 'right';

export interface BeforeAfterSlots {
  renderText?: (id: BeforeAfterTextId, className: string) => ReactNode;
  renderItemText?: (
    side: BeforeAfterSide,
    item: BeforeAfterItem,
    className: string,
  ) => ReactNode;
  renderElement?: (
    id: BeforeAfterElementId,
    node: ReactNode,
    extra?: { fullWidth?: boolean },
  ) => ReactNode;
  toolbar?: ReactNode;
  siteStyle?: SiteStyle;
  editorMode?: boolean;
}

interface Props extends BeforeAfterSlots {
  block: BeforeAfterBlock;
}

function stripHtmlText(html: string): string {
  return html.replace(/<[^>]+>/g, '').replace(/&nbsp;/gi, ' ').trim();
}

export function BeforeAfterSection({
  block,
  renderText,
  renderItemText,
  renderElement,
  toolbar,
  siteStyle,
  editorMode = false,
}: Props) {
  const text =
    renderText ??
    ((id: BeforeAfterTextId, className: string) => (
      <div className={className} dangerouslySetInnerHTML={{ __html: block.content[id] }} />
    ));

  const itemText =
    renderItemText ??
    ((_side: BeforeAfterSide, item: BeforeAfterItem, className: string) => (
      <div className={className} dangerouslySetInnerHTML={{ __html: item.text }} />
    ));

  const slot =
    renderElement ??
    ((id: BeforeAfterElementId, node: ReactNode, extra?: { fullWidth?: boolean }) => {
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
        <div className="ba-item-slot" data-cv-el={id} data-resized={s ? 'true' : undefined}>
          <div
            className="ba-item-box"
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
                '--ba-accent-override': customAccent,
              }
            : {}),
        } as CSSProperties)
      : undefined;

  const showTitle = editorMode || stripHtmlText(block.content.title).length > 0;
  const showSubtitle = stripHtmlText(block.content.subtitle).length > 0;
  const showHeader = showTitle || showSubtitle;
  const rowCount = Math.max(block.leftItems.length, block.rightItems.length);

  return (
    <section
      className="ba-block"
      style={sectionStyle}
      data-block-id={block.id}
      data-block-type="beforeAfter"
      data-layout={block.layout}
      data-theme={block.theme ?? 'auto'}
      data-spacing={block.spacing}
      data-width={block.contentWidth}
      data-hidden={block.hidden ? 'true' : undefined}
    >
      {toolbar}
      {block.hidden && (
        <div className="ba-hidden-badge">
          <EyeOff size={14} />
          Скрыт
        </div>
      )}

      <div className="ba-wrap">
        <div className="ba-inner">
          {showHeader && (
            <div className="ba-head">
              {showTitle && slot('title', text('title', 'ba-title'), { fullWidth: true })}
              {showSubtitle &&
                slot('subtitle', text('subtitle', 'ba-subtitle'), { fullWidth: true })}
            </div>
          )}

          {slot(
            'comparison',
            block.layout === 'rows' ? (
              <div className="ba-rows">
                <div className="ba-rows-head">
                  <div className="ba-rows-col-title ba-rows-col-bad">
                    {text('leftTitle', 'ba-rows-heading')}
                  </div>
                  <div className="ba-rows-col-title ba-rows-col-good">
                    {text('rightTitle', 'ba-rows-heading ba-rows-heading-good')}
                  </div>
                </div>

                {Array.from({ length: rowCount }).map((_, idx) => {
                  const leftItem = block.leftItems[idx];
                  const rightItem = block.rightItems[idx];
                  const rowKey = `${leftItem?.id ?? 'empty-l'}:${rightItem?.id ?? 'empty-r'}:${idx}`;
                  return (
                    <div key={rowKey} className="ba-row">
                      <div className="ba-row-cell ba-row-cell-bad">
                        {leftItem && (
                          <>
                            <span className="ba-row-icon ba-icon-bad" aria-hidden="true">
                              <X size={18} strokeWidth={1.9} />
                            </span>
                            {itemText('left', leftItem, 'ba-row-text')}
                          </>
                        )}
                      </div>
                      <div className="ba-row-cell ba-row-cell-good">
                        {rightItem && (
                          <>
                            <span className="ba-row-icon ba-icon-good" aria-hidden="true">
                              <Check size={18} strokeWidth={1.9} />
                            </span>
                            {itemText('right', rightItem, 'ba-row-text')}
                          </>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="ba-cols">
                <article className="ba-card ba-card-bad" data-site-rect="">
                  <div className="ba-card-head">
                    <span className="ba-card-head-icon ba-icon-bad" aria-hidden="true">
                      <X size={20} strokeWidth={2} />
                    </span>
                    {text('leftTitle', 'ba-card-title')}
                  </div>
                  <ul className="ba-list">
                    {block.leftItems.map((item) => (
                      <li key={item.id} className="ba-list-item">
                        <span className="ba-list-icon ba-icon-bad" aria-hidden="true">
                          <X size={16} strokeWidth={1.9} />
                        </span>
                        {itemText('left', item, 'ba-list-text')}
                      </li>
                    ))}
                  </ul>
                </article>

                <article className="ba-card ba-card-good" data-site-rect="">
                  <div className="ba-card-head">
                    <span className="ba-card-head-icon ba-icon-good" aria-hidden="true">
                      <Check size={20} strokeWidth={2} />
                    </span>
                    {text('rightTitle', 'ba-card-title')}
                  </div>
                  <ul className="ba-list">
                    {block.rightItems.map((item) => (
                      <li key={item.id} className="ba-list-item">
                        <span className="ba-list-icon ba-icon-good" aria-hidden="true">
                          <Check size={16} strokeWidth={1.9} />
                        </span>
                        {itemText('right', item, 'ba-list-text')}
                      </li>
                    ))}
                  </ul>
                </article>
              </div>
            ),
            { fullWidth: true },
          )}
        </div>
      </div>
    </section>
  );
}
