import type { CSSProperties, ReactNode } from 'react';
import { Check, EyeOff } from 'lucide-react';
import { buildSiteStyleVars, isValidHexColor, normalizeHexColor } from './siteStyle';
import type {
  ChecklistBlock,
  ChecklistElementId,
  ChecklistItem,
  ChecklistTextId,
  SiteStyle,
} from './types';
import './checklist.css';

export interface ChecklistSlots {
  renderText?: (id: ChecklistTextId, className: string) => ReactNode;
  renderItemText?: (item: ChecklistItem, className: string) => ReactNode;
  renderElement?: (
    id: ChecklistElementId,
    node: ReactNode,
    extra?: { fullWidth?: boolean; align?: 'left' | 'center' },
  ) => ReactNode;
  toolbar?: ReactNode;
  siteStyle?: SiteStyle;
  editorMode?: boolean;
}

interface Props extends ChecklistSlots {
  block: ChecklistBlock;
}

function stripHtmlText(html: string): string {
  return html.replace(/<[^>]+>/g, '').replace(/&nbsp;/gi, ' ').trim();
}

export function ChecklistSection({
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
    ((id: ChecklistTextId, className: string) => (
      <div className={className} dangerouslySetInnerHTML={{ __html: block.content[id] }} />
    ));

  const itemText =
    renderItemText ??
    ((item: ChecklistItem, className: string) => (
      <div className={className} dangerouslySetInnerHTML={{ __html: item.text }} />
    ));

  const slot =
    renderElement ??
    ((
      id: ChecklistElementId,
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
          className="cl-item-slot"
          data-cv-el={id}
          data-align={extra?.align}
          data-resized={s ? 'true' : undefined}
        >
          <div
            className="cl-item-box"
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
                '--cl-accent-override': customAccent,
              }
            : {}),
        } as CSSProperties)
      : undefined;

  const isCardLayout = block.layout === 'card';
  const headAlign: 'left' | 'center' = isCardLayout ? 'left' : 'center';
  const showTitle = editorMode || stripHtmlText(block.content.title).length > 0;
  const showSubtitle = stripHtmlText(block.content.subtitle).length > 0;
  const showHeader = showTitle || showSubtitle;

  const contentNode = (
    <>
      {showHeader && (
        <div className="cl-head">
          {showTitle &&
            slot('title', text('title', 'cl-title'), { fullWidth: true, align: headAlign })}
          {showSubtitle &&
            slot('subtitle', text('subtitle', 'cl-subtitle'), {
              fullWidth: true,
              align: headAlign,
            })}
        </div>
      )}

      {block.items.length > 0 &&
        slot(
          'list',
          <ul className="cl-grid">
            {block.items.map((item) => (
              <li key={item.id} className="cl-item">
                <span className="cl-check" aria-hidden="true">
                  <Check size={14} strokeWidth={2.2} />
                </span>
                {itemText(item, 'cl-item-text')}
              </li>
            ))}
          </ul>,
          { fullWidth: true, align: 'center' },
        )}
    </>
  );

  return (
    <section
      className="cl-block"
      style={sectionStyle}
      data-block-id={block.id}
      data-block-type="checklist"
      data-layout={block.layout}
      data-cols={block.columns}
      data-theme={block.theme ?? 'auto'}
      data-spacing={block.spacing}
      data-width={block.contentWidth}
      data-hidden={block.hidden ? 'true' : undefined}
    >
      {toolbar}
      {block.hidden && (
        <div className="cl-hidden-badge">
          <EyeOff size={14} />
          Скрыт
        </div>
      )}

      <div className="cl-wrap">
        <div className="cl-inner">
          {isCardLayout ? <div className="cl-card">{contentNode}</div> : contentNode}
        </div>
      </div>
    </section>
  );
}
