import type { CSSProperties, ReactNode } from 'react';
import { EyeOff } from 'lucide-react';
import { buildSiteStyleVars, isValidHexColor, normalizeHexColor } from './siteStyle';
import type {
  RoadmapBlock,
  RoadmapElementId,
  RoadmapTextId,
  SiteStyle,
} from './types';
import './roadmap.css';

export interface RoadmapSlots {
  renderText?: (id: RoadmapTextId, className: string) => ReactNode;
  renderElement?: (
    id: RoadmapElementId,
    node: ReactNode,
    extra?: { fullWidth?: boolean },
  ) => ReactNode;
  toolbar?: ReactNode;
  siteStyle?: SiteStyle;
  editorMode?: boolean;
}

interface Props extends RoadmapSlots {
  block: RoadmapBlock;
}

function stripHtmlText(html: string): string {
  return html.replace(/<[^>]+>/g, '').replace(/&nbsp;/gi, ' ').trim();
}

export function RoadmapSection({
  block,
  renderText,
  renderElement,
  toolbar,
  siteStyle,
  editorMode = false,
}: Props) {
  const text =
    renderText ??
    ((id: RoadmapTextId, className: string) => (
      <div className={className} dangerouslySetInnerHTML={{ __html: block.content[id] }} />
    ));

  const slot =
    renderElement ??
    ((id: RoadmapElementId, node: ReactNode) => {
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
        <div className="rm-item-slot" data-cv-el={id} data-resized={s ? 'true' : undefined}>
          <div className="rm-item-box" style={boxStyle}>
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
                '--rm-accent-override': customAccent,
              }
            : {}),
        } as CSSProperties)
      : undefined;

  const showTitle = editorMode || stripHtmlText(block.content.title).length > 0;
  const showSubtitle = stripHtmlText(block.content.subtitle).length > 0;

  const listNode = (
    <div className="rm-list" data-layout={block.layout}>
      {block.items.map((item, idx) => {
        const isLast = idx === block.items.length - 1;
        return (
          <div
            key={item.id}
            className="rm-stage"
            data-layout={block.layout}
            data-last={isLast ? 'true' : undefined}
            data-site-rect={block.layout === 'cards' ? '' : undefined}
          >
            {block.layout !== 'cards' && (
              <span className="rm-dot" aria-hidden="true" />
            )}
            <div className="rm-stage-body">
              {item.period.trim().length > 0 && (
                <div className="rm-period">{item.period}</div>
              )}
              {item.title.trim().length > 0 && (
                <h3 className="rm-stage-title">{item.title}</h3>
              )}
              {item.description.trim().length > 0 && (
                <p className="rm-stage-desc">{item.description}</p>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );

  return (
    <section
      className="rm-block"
      data-block-id={block.id}
      data-block-type="roadmap"
      data-layout={block.layout}
      data-theme={block.theme ?? 'auto'}
      data-spacing={block.spacing}
      data-width={block.contentWidth}
      data-hidden={block.hidden ? 'true' : undefined}
      style={sectionStyle}
    >
      {toolbar}

      {block.hidden && (
        <div className="rm-hidden-badge">
          <EyeOff size={13} />
          Блок скрыт — не виден в превью и публикации
        </div>
      )}

      <div className="rm-wrap">
        <div className="rm-inner">
          {(showTitle || showSubtitle) && (
            <div className="rm-head">
              {showTitle && slot('title', text('title', 'rm-title'), { fullWidth: true })}
              {showSubtitle &&
                slot('subtitle', text('subtitle', 'rm-subtitle'), { fullWidth: true })}
            </div>
          )}

          {block.items.length > 0 && slot('list', listNode, { fullWidth: true })}
        </div>
      </div>
    </section>
  );
}
