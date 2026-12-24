import type { CSSProperties, ReactNode } from 'react';
import { EyeOff } from 'lucide-react';
import { buildSiteStyleVars } from './siteStyle';
import type {
  SiteStyle,
  TeachersBlock,
  TeachersElementId,
  TeachersItem,
  TeachersTextId,
} from './types';
import './teachers.css';

export interface TeachersSlots {
  renderText?: (id: TeachersTextId, className: string) => ReactNode;
  renderItemField?: (
    item: TeachersItem,
    field: 'name' | 'role' | 'bio',
    className: string,
  ) => ReactNode;
  renderElement?: (
    id: TeachersElementId,
    node: ReactNode,
    extra?: { fullWidth?: boolean; lockAspectRatio?: boolean },
  ) => ReactNode;
  toolbar?: ReactNode;
  siteStyle?: SiteStyle;
  editorMode?: boolean;
}

interface Props extends TeachersSlots {
  block: TeachersBlock;
}

function stripHtmlText(html: string): string {
  return html.replace(/<[^>]+>/g, '').replace(/&nbsp;/gi, ' ').trim();
}

export function TeachersSection({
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
    ((id: TeachersTextId, className: string) => (
      <div className={className} dangerouslySetInnerHTML={{ __html: block.content[id] }} />
    ));

  const itemField =
    renderItemField ??
    ((item: TeachersItem, field: 'name' | 'role' | 'bio', className: string) => (
      <div className={className} dangerouslySetInnerHTML={{ __html: item[field] }} />
    ));

  const slot =
    renderElement ??
    ((id: TeachersElementId, node: ReactNode, extra?: { fullWidth?: boolean }) => {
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

  const showEyebrow = editorMode || stripHtmlText(block.content.eyebrow).length > 0;
  const showSubtitle = editorMode || stripHtmlText(block.content.subtitle).length > 0;

  return (
    <section
      className="tc-block"
      style={sectionStyle}
      data-block-id={block.id}
      data-block-type="teachers"
      data-theme={block.theme ?? 'auto'}
      data-layout={block.layout}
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
          <div className="tc-head">
            {showEyebrow && slot('eyebrow', text('eyebrow', 'tc-eyebrow'))}
            {slot('title', text('title', 'tc-title'))}
            {showSubtitle && slot('subtitle', text('subtitle', 'tc-subtitle'))}
          </div>

          {slot(
            'grid',
            <div className="tc-grid">
              {block.items.map((item) => {
                const plainName = stripHtmlText(item.name) || 'Преподаватель';
                const showRole = editorMode || stripHtmlText(item.role).length > 0;
                const showBio = editorMode || stripHtmlText(item.bio).length > 0;
                return (
                  <article key={item.id} className="tc-card">
                    <div className="tc-media">
                      {item.image ? (
                        <img src={item.image} alt={plainName} className="tc-img" />
                      ) : (
                        <div className="tc-ph">
                          <span className="tc-ph-label">фото · {plainName}</span>
                        </div>
                      )}
                    </div>
                    <div className="tc-body">
                      {itemField(item, 'name', 'tc-name')}
                      {showRole && itemField(item, 'role', 'tc-role')}
                      {showBio && itemField(item, 'bio', 'tc-bio')}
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
