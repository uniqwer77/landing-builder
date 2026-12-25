import type { CSSProperties, ReactNode } from 'react';
import { EyeOff, Gift } from 'lucide-react';
import {
  buildSiteStyleVars,
  getContrastColor,
  isValidHexColor,
  normalizeHexColor,
} from './siteStyle';
import type {
  BonusesBlock,
  BonusesElementId,
  BonusesTextId,
  BonusItem,
  SiteStyle,
} from './types';
import './bonuses.css';

export type BonusItemField = 'title' | 'description' | 'value';

export interface BonusesSlots {
  renderText?: (id: BonusesTextId, className: string) => ReactNode;
  renderItemField?: (
    item: BonusItem,
    field: BonusItemField,
    className: string,
  ) => ReactNode;
  renderElement?: (
    id: BonusesElementId,
    node: ReactNode,
    extra?: { fullWidth?: boolean },
  ) => ReactNode;
  toolbar?: ReactNode;
  siteStyle?: SiteStyle;
  editorMode?: boolean;
}

interface Props extends BonusesSlots {
  block: BonusesBlock;
}

function stripHtmlText(html: string): string {
  return html.replace(/<[^>]+>/g, '').replace(/&nbsp;/gi, ' ').trim();
}

export function BonusesSection({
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
    ((id: BonusesTextId, className: string) => (
      <div className={className} dangerouslySetInnerHTML={{ __html: block.content[id] }} />
    ));

  const itemField =
    renderItemField ??
    ((item: BonusItem, field: BonusItemField, className: string) => (
      <div className={className} dangerouslySetInnerHTML={{ __html: item[field] }} />
    ));

  const slot =
    renderElement ??
    ((id: BonusesElementId, node: ReactNode, extra?: { fullWidth?: boolean }) => {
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
        <div className="bn-item-slot" data-cv-el={id} data-resized={s ? 'true' : undefined}>
          <div
            className="bn-item-box"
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
  const customAccentFg = customAccent ? getContrastColor(customAccent) : '';
  const sectionStyle: CSSProperties | undefined =
    Object.keys(baseVars).length > 0 || customAccent
      ? ({
          ...baseVars,
          ...(customAccent
            ? {
                '--bn-accent-override': customAccent,
                '--bn-accent-fg-override': customAccentFg,
              }
            : {}),
        } as CSSProperties)
      : undefined;

  const showTitle = editorMode || stripHtmlText(block.content.title).length > 0;
  const showSubtitle = stripHtmlText(block.content.subtitle).length > 0;
  const showHeader = showTitle || showSubtitle;
  const isTotal = block.layout === 'total';

  return (
    <section
      className="bn-block"
      style={sectionStyle}
      data-block-id={block.id}
      data-block-type="bonuses"
      data-layout={block.layout}
      data-theme={block.theme ?? 'auto'}
      data-spacing={block.spacing}
      data-width={block.contentWidth}
      data-hidden={block.hidden ? 'true' : undefined}
    >
      {toolbar}
      {block.hidden && (
        <div className="bn-hidden-badge">
          <EyeOff size={14} />
          Скрыт
        </div>
      )}

      <div className="bn-wrap">
        <div className="bn-inner">
          {showHeader && (
            <div className="bn-head">
              {showTitle && slot('title', text('title', 'bn-title'), { fullWidth: true })}
              {showSubtitle &&
                slot('subtitle', text('subtitle', 'bn-subtitle'), { fullWidth: true })}
            </div>
          )}

          {slot(
            'items',
            isTotal ? (
              <div className="bn-total-list">
                {block.items.map((item) => {
                  const hasDesc = editorMode || stripHtmlText(item.description).length > 0;
                  const hasValue = editorMode || stripHtmlText(item.value).length > 0;
                  return (
                    <article key={item.id} className="bn-total-row">
                      <span className="bn-gift" aria-hidden="true">
                        <Gift size={22} strokeWidth={1.75} />
                      </span>
                      <div className="bn-total-body">
                        {itemField(item, 'title', 'bn-card-title')}
                        {hasDesc && itemField(item, 'description', 'bn-card-desc')}
                      </div>
                      <div className="bn-price bn-total-price">
                        {hasValue && itemField(item, 'value', 'bn-price-old')}
                        <span className="bn-price-free">Бесплатно</span>
                      </div>
                    </article>
                  );
                })}
              </div>
            ) : (
              <div className="bn-cards">
                {block.items.map((item) => {
                  const hasDesc = editorMode || stripHtmlText(item.description).length > 0;
                  const hasValue = editorMode || stripHtmlText(item.value).length > 0;
                  return (
                    <article key={item.id} className="bn-card" data-site-rect="">
                      <span className="bn-gift" aria-hidden="true">
                        <Gift size={22} strokeWidth={1.75} />
                      </span>
                      <div className="bn-card-body">
                        {itemField(item, 'title', 'bn-card-title')}
                        {hasDesc && itemField(item, 'description', 'bn-card-desc')}
                      </div>
                      <div className="bn-price">
                        {hasValue && itemField(item, 'value', 'bn-price-old')}
                        <span className="bn-price-free">Бесплатно</span>
                      </div>
                    </article>
                  );
                })}
              </div>
            ),
            { fullWidth: true },
          )}

          {isTotal &&
            slot(
              'summary',
              <div className="bn-summary" data-site-rect="">
                {text('totalLabel', 'bn-summary-label')}
                <div className="bn-summary-values">
                  {(editorMode || stripHtmlText(block.content.totalSum).length > 0) &&
                    text('totalSum', 'bn-summary-old')}
                  <b className="bn-summary-free">0 ₽</b>
                </div>
              </div>,
              { fullWidth: true },
            )}
        </div>
      </div>
    </section>
  );
}
