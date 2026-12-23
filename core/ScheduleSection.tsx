import type { CSSProperties, ReactNode } from 'react';
import { EyeOff } from 'lucide-react';
import { buildSiteStyleVars, isValidHexColor, normalizeHexColor } from './siteStyle';
import type {
  ScheduleBlock,
  ScheduleElementId,
  ScheduleItem,
  ScheduleTextId,
  SiteStyle,
} from './types';
import './schedule.css';

export type ScheduleItemField = 'time' | 'title' | 'description' | 'tag';

export interface ScheduleSlots {
  renderText?: (id: ScheduleTextId, className: string) => ReactNode;
  renderItemField?: (
    item: ScheduleItem,
    field: ScheduleItemField,
    className: string,
  ) => ReactNode;
  renderElement?: (
    id: ScheduleElementId,
    node: ReactNode,
    extra?: { fullWidth?: boolean },
  ) => ReactNode;
  toolbar?: ReactNode;
  siteStyle?: SiteStyle;
  editorMode?: boolean;
}

interface Props extends ScheduleSlots {
  block: ScheduleBlock;
}

function stripHtmlText(html: string): string {
  return html.replace(/<[^>]+>/g, '').replace(/&nbsp;/gi, ' ').trim();
}

export function ScheduleSection({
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
    ((id: ScheduleTextId, className: string) => (
      <div className={className} dangerouslySetInnerHTML={{ __html: block.content[id] }} />
    ));

  const itemField =
    renderItemField ??
    ((item: ScheduleItem, field: ScheduleItemField, className: string) => (
      <div className={className} dangerouslySetInnerHTML={{ __html: item[field] }} />
    ));

  const slot =
    renderElement ??
    ((id: ScheduleElementId, node: ReactNode, extra?: { fullWidth?: boolean }) => {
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
        <div className="sc-item-slot" data-cv-el={id} data-resized={s ? 'true' : undefined}>
          <div
            className="sc-item-box"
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
                '--sc-accent-override': customAccent,
              }
            : {}),
        } as CSSProperties)
      : undefined;

  const showTitle = editorMode || stripHtmlText(block.content.title).length > 0;
  const showSubtitle = stripHtmlText(block.content.subtitle).length > 0;
  const showHeader = showTitle || showSubtitle;

  return (
    <section
      className="sc-block"
      style={sectionStyle}
      data-block-id={block.id}
      data-block-type="schedule"
      data-layout={block.layout}
      data-theme={block.theme ?? 'auto'}
      data-spacing={block.spacing}
      data-width={block.contentWidth}
      data-hidden={block.hidden ? 'true' : undefined}
    >
      {toolbar}
      {block.hidden && (
        <div className="sc-hidden-badge">
          <EyeOff size={14} />
          Скрыт
        </div>
      )}

      <div className="sc-wrap">
        <div className="sc-inner">
          {showHeader && (
            <div className="sc-head">
              {showTitle && slot('title', text('title', 'sc-title'), { fullWidth: true })}
              {showSubtitle &&
                slot('subtitle', text('subtitle', 'sc-subtitle'), { fullWidth: true })}
            </div>
          )}

          {block.items.length > 0 &&
            slot(
              'items',
              <div className="sc-list">
                {block.items.map((item) => {
                  const showTime = editorMode || stripHtmlText(item.time).length > 0;
                  const showDesc = stripHtmlText(item.description).length > 0;
                  const showTag = stripHtmlText(item.tag).length > 0;

                  return (
                    <article
                      key={item.id}
                      className="sc-row"
                      data-site-rect={block.layout === 'cards' ? '' : undefined}
                    >
                      {showTime && (
                        <div className="sc-time">{itemField(item, 'time', 'sc-time-text')}</div>
                      )}
                      <div className="sc-body">
                        <div className="sc-title-row">
                          {itemField(item, 'title', 'sc-row-title')}
                          {showTag && itemField(item, 'tag', 'sc-tag')}
                        </div>
                        {showDesc && itemField(item, 'description', 'sc-row-desc')}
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
