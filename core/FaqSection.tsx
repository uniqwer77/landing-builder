import { useState, type CSSProperties, type ReactNode } from 'react';
import { EyeOff, Plus } from 'lucide-react';
import { buildSiteStyleVars } from './siteStyle';
import type {
  FaqBlock,
  FaqElementId,
  FaqItem,
  FaqTextId,
  SiteStyle,
} from './types';
import './faq.css';

export type FaqItemField = 'question' | 'answer';

export interface FaqSlots {
  renderText?: (id: FaqTextId, className: string) => ReactNode;
  renderItemField?: (
    item: FaqItem,
    field: FaqItemField,
    className: string,
  ) => ReactNode;
  renderElement?: (
    id: FaqElementId,
    node: ReactNode,
    extra?: { fullWidth?: boolean; lockAspectRatio?: boolean },
  ) => ReactNode;
  toolbar?: ReactNode;
  siteStyle?: SiteStyle;
  editorMode?: boolean;
  editingItemId?: string | null;
}

interface Props extends FaqSlots {
  block: FaqBlock;
}

function stripHtmlText(html: string): string {
  return html.replace(/<[^>]+>/g, '').replace(/&nbsp;/gi, ' ').trim();
}

export function FaqSection({
  block,
  renderText,
  renderItemField,
  renderElement,
  toolbar,
  siteStyle,
  editorMode = false,
  editingItemId = null,
}: Props) {
  const [openIds, setOpenIds] = useState<Record<string, boolean>>(() =>
    block.items[0] ? { [block.items[0].id]: true } : {},
  );

  const toggleItem = (itemId: string) => {
    setOpenIds((prev) => ({ ...prev, [itemId]: !prev[itemId] }));
  };

  const text =
    renderText ??
    ((id: FaqTextId, className: string) => (
      <div className={className} dangerouslySetInnerHTML={{ __html: block.content[id] }} />
    ));

  const itemField =
    renderItemField ??
    ((item: FaqItem, field: FaqItemField, className: string) => (
      <div className={className} dangerouslySetInnerHTML={{ __html: item[field] }} />
    ));

  const slot =
    renderElement ??
    ((id: FaqElementId, node: ReactNode, extra?: { fullWidth?: boolean }) => {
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
        <div className="faq-item-slot" data-cv-el={id} data-resized={s ? 'true' : undefined}>
          <div
            className="faq-item-box"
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
  const showSubtitle = stripHtmlText(block.content.subtitle).length > 0;

  const headNode = (
    <div className="faq-head">
      {showEyebrow && slot('eyebrow', text('eyebrow', 'faq-eyebrow'))}
      {slot('title', text('title', 'faq-title'))}
      {showSubtitle && slot('subtitle', text('subtitle', 'faq-subtitle'))}
    </div>
  );

  const listNode = slot(
    'list',
    <div className="faq-list">
      {block.items.map((item) => {
        const isEditingThis = editingItemId === item.id;
        const isOpen = isEditingThis || Boolean(openIds[item.id]);

        return (
          <article
            key={item.id}
            className="faq-item"
            data-faq-item
            data-open={isOpen ? 'true' : undefined}
            data-site-rect
          >
            {editorMode ? (
              <div
                className="faq-q"
                onClick={() => {
                  if (!isEditingThis) toggleItem(item.id);
                }}
              >
                <div className="faq-q-text">
                  {itemField(item, 'question', 'faq-q-label')}
                </div>
                <button
                  type="button"
                  className="faq-ic"
                  aria-expanded={isOpen}
                  aria-label={isOpen ? 'Свернуть ответ' : 'Раскрыть ответ'}
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleItem(item.id);
                  }}
                >
                  <Plus size={16} strokeWidth={1.8} aria-hidden="true" />
                </button>
              </div>
            ) : (
              <button
                type="button"
                className="faq-q"
                data-faq-trigger
                aria-expanded={isOpen}
                onClick={() => toggleItem(item.id)}
              >
                <span className="faq-q-text">
                  {itemField(item, 'question', 'faq-q-label')}
                </span>
                <span className="faq-ic" aria-hidden="true">
                  <Plus size={16} strokeWidth={1.8} />
                </span>
              </button>
            )}

            <div className="faq-a">
              <div className="faq-a-inner">
                <div className="faq-a-content">
                  {itemField(item, 'answer', 'faq-a-text')}
                </div>
              </div>
            </div>
          </article>
        );
      })}
    </div>,
    { fullWidth: true },
  );

  return (
    <section
      className="faq-block"
      style={sectionStyle}
      data-block-id={block.id}
      data-block-type="faq"
      data-layout={block.layout}
      data-theme={block.theme ?? 'auto'}
      data-spacing={block.spacing}
      data-width={block.contentWidth}
      data-hidden={block.hidden ? 'true' : undefined}
    >
      {toolbar}
      {block.hidden && (
        <div className="faq-hidden-badge">
          <EyeOff size={14} />
          Скрыт
        </div>
      )}

      <div className="faq-wrap">
        <div className="faq-inner">
          {block.layout === 'split' ? (
            <div className="faq-split">
              {headNode}
              {listNode}
            </div>
          ) : (
            <>
              {headNode}
              {listNode}
            </>
          )}
        </div>
      </div>
    </section>
  );
}
