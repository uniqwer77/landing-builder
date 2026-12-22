import type { CSSProperties, ReactNode } from 'react';
import { Clock, EyeOff, List } from 'lucide-react';
import { buildSiteStyleVars } from './siteStyle';
import type {
  CoursesBlock,
  CoursesElementId,
  CoursesItem,
  CoursesTextId,
  SiteStyle,
} from './types';
import './courses.css';

export type CoursesItemField = 'tag' | 'title' | 'description' | 'lessons' | 'hours';

export interface CoursesSlots {
  renderText?: (id: CoursesTextId, className: string) => ReactNode;
  renderItemField?: (
    item: CoursesItem,
    field: CoursesItemField,
    className: string,
  ) => ReactNode;
  renderElement?: (
    id: CoursesElementId,
    node: ReactNode,
    extra?: { fullWidth?: boolean; lockAspectRatio?: boolean },
  ) => ReactNode;
  toolbar?: ReactNode;
  siteStyle?: SiteStyle;
  editorMode?: boolean;
}

interface Props extends CoursesSlots {
  block: CoursesBlock;
}

function stripHtmlText(html: string): string {
  return html.replace(/<[^>]+>/g, '').replace(/&nbsp;/gi, ' ').trim();
}

export function CoursesSection({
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
    ((id: CoursesTextId, className: string) => (
      <div className={className} dangerouslySetInnerHTML={{ __html: block.content[id] }} />
    ));

  const itemField =
    renderItemField ??
    ((item: CoursesItem, field: CoursesItemField, className: string) => (
      <div className={className} dangerouslySetInnerHTML={{ __html: item[field] }} />
    ));

  const slot =
    renderElement ??
    ((id: CoursesElementId, node: ReactNode, extra?: { fullWidth?: boolean }) => {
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
        <div className="crs-item-slot" data-cv-el={id} data-resized={s ? 'true' : undefined}>
          <div
            className="crs-item-box"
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
  const effectiveLayout = block.layout === 'dark' ? 'list' : block.layout;
  const effectiveTheme = block.theme ?? (block.layout === 'dark' ? 'dark' : 'auto');

  return (
    <section
      className="crs-block"
      style={sectionStyle}
      data-block-id={block.id}
      data-block-type="courses"
      data-layout={effectiveLayout}
      data-theme={effectiveTheme}
      data-spacing={block.spacing}
      data-width={block.contentWidth}
      data-hidden={block.hidden ? 'true' : undefined}
    >
      {toolbar}
      {block.hidden && (
        <div className="crs-hidden-badge">
          <EyeOff size={14} />
          Скрыт
        </div>
      )}

      <div className="crs-wrap">
        <div className="crs-inner">
          <div className="crs-head">
            {showEyebrow && slot('eyebrow', text('eyebrow', 'crs-eyebrow'))}
            {slot('title', text('title', 'crs-title'))}
            {showSubtitle && slot('subtitle', text('subtitle', 'crs-subtitle'))}
          </div>

          {slot(
            'list',
            <div className="crs-list">
              {block.items.map((item) => {
                const showTag = editorMode || stripHtmlText(item.tag).length > 0;
                const showDesc = editorMode || stripHtmlText(item.description).length > 0;
                const showLessons = editorMode || stripHtmlText(item.lessons).length > 0;
                const showHours = editorMode || stripHtmlText(item.hours).length > 0;
                const showMeta = showLessons || showHours;

                return (
                  <article key={item.id} className="crs-card" data-site-rect>
                    {showTag && (
                      <div className="crs-tag">
                        {itemField(item, 'tag', 'crs-tag-text')}
                      </div>
                    )}

                    <div className="crs-body">
                      {itemField(item, 'title', 'crs-card-title')}
                      {showDesc && itemField(item, 'description', 'crs-card-desc')}
                    </div>

                    {showMeta && (
                      <div className="crs-meta">
                        {showLessons && (
                          <span className="crs-meta-item">
                            <List size={16} strokeWidth={1.6} aria-hidden="true" />
                            {itemField(item, 'lessons', 'crs-meta-text')}
                          </span>
                        )}
                        {showHours && (
                          <span className="crs-meta-item">
                            <Clock size={16} strokeWidth={1.6} aria-hidden="true" />
                            {itemField(item, 'hours', 'crs-meta-text')}
                          </span>
                        )}
                      </div>
                    )}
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
