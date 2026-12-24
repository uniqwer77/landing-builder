import { useState, type CSSProperties, type ReactNode } from 'react';
import { Clock, EyeOff, MapPin, Phone } from 'lucide-react';
import { buildSiteStyleVars, isValidHexColor, normalizeHexColor } from './siteStyle';
import type {
  LocationsBlock,
  LocationsElementId,
  LocationsItem,
  LocationsTextId,
  SiteStyle,
} from './types';
import './locations.css';

export type LocationsItemField = 'name' | 'address' | 'phone' | 'hours';

export interface LocationsSlots {
  renderText?: (id: LocationsTextId, className: string) => ReactNode;
  renderItemField?: (
    item: LocationsItem,
    field: LocationsItemField,
    className: string,
  ) => ReactNode;
  renderElement?: (
    id: LocationsElementId,
    node: ReactNode,
    extra?: { fullWidth?: boolean; lockAspectRatio?: boolean },
  ) => ReactNode;
  toolbar?: ReactNode;
  siteStyle?: SiteStyle;
  editorMode?: boolean;
}

interface Props extends LocationsSlots {
  block: LocationsBlock;
}

function stripHtmlText(html: string): string {
  return html.replace(/<[^>]+>/g, '').replace(/&nbsp;/gi, ' ').trim();
}

/** Извлекает безопасный URL для iframe из ссылки или HTML-кода <iframe>. */
function extractSafeMapUrl(raw: string): string {
  const trimmed = raw.trim();
  if (!trimmed) return '';

  let url = trimmed;
  const iframeSrcMatch = trimmed.match(/<iframe[^>]+src=["']([^"']+)["']/i);
  if (iframeSrcMatch?.[1]) {
    url = iframeSrcMatch[1].trim();
  }

  if (/^https?:\/\//i.test(url)) {
    return url;
  }
  return '';
}

export function LocationsSection({
  block,
  renderText,
  renderItemField,
  renderElement,
  toolbar,
  siteStyle,
  editorMode = false,
}: Props) {
  const [activeId, setActiveId] = useState<string | null>(null);

  const text =
    renderText ??
    ((id: LocationsTextId, className: string) => (
      <div className={className} dangerouslySetInnerHTML={{ __html: block.content[id] }} />
    ));

  const itemField =
    renderItemField ??
    ((item: LocationsItem, field: LocationsItemField, className: string) => (
      <div className={className} dangerouslySetInnerHTML={{ __html: item[field] }} />
    ));

  const slot =
    renderElement ??
    ((id: LocationsElementId, node: ReactNode, extra?: { fullWidth?: boolean }) => {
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
        <div className="loc-item-slot" data-cv-el={id} data-resized={s ? 'true' : undefined}>
          <div
            className="loc-item-box"
            data-full={extra?.fullWidth ? 'true' : undefined}
            style={boxStyle}
          >
            {node}
          </div>
        </div>
      );
    });

  const baseVars = siteStyle ? (buildSiteStyleVars(siteStyle) as Record<string, string | number>) : {};
  const customAccent =
    block.accentColor && isValidHexColor(block.accentColor)
      ? normalizeHexColor(block.accentColor)
      : '';
  const sectionStyle: CSSProperties | undefined =
    Object.keys(baseVars).length > 0 || customAccent
      ? ({
          ...baseVars,
          ...(customAccent ? { '--loc-accent-override': customAccent } : {}),
        } as CSSProperties)
      : undefined;

  const showEyebrow = editorMode || stripHtmlText(block.content.eyebrow).length > 0;
  const showSubtitle = editorMode || stripHtmlText(block.content.subtitle).length > 0;
  const safeMapUrl = extractSafeMapUrl(block.mapUrl);
  const resolvedActiveId =
    activeId && block.items.some((it) => it.id === activeId)
      ? activeId
      : (block.items[0]?.id ?? null);

  const isBigCards = block.layout === 'cards';
  const isCompactCards = block.layout === 'top';

  const renderCard = (item: LocationsItem) => {
    const isActive = item.id === resolvedActiveId;
    const showAddress = editorMode || stripHtmlText(item.address).length > 0;
    const showPhone = editorMode || stripHtmlText(item.phone).length > 0;
    const showHours = editorMode || stripHtmlText(item.hours).length > 0;

    if (isBigCards) {
      return (
        <article
          key={item.id}
          className="loc-card loc-card-big"
          data-loc-card
          data-active={isActive ? 'true' : undefined}
          data-site-rect
          onClick={() => setActiveId(item.id)}
        >
          <div className="loc-pin" aria-hidden="true">
            <MapPin size={18} strokeWidth={1.85} />
          </div>
          {itemField(item, 'name', 'loc-name')}
          {showAddress && itemField(item, 'address', 'loc-addr')}
          {(showPhone || showHours) && (
            <div className="loc-info loc-info-col">
              {showPhone && (
                <div className="loc-meta-row">
                  <Phone size={14} strokeWidth={1.7} aria-hidden="true" />
                  {itemField(item, 'phone', 'loc-meta-text')}
                </div>
              )}
              {showHours && (
                <div className="loc-meta-row">
                  <Clock size={14} strokeWidth={1.7} aria-hidden="true" />
                  {itemField(item, 'hours', 'loc-meta-text')}
                </div>
              )}
            </div>
          )}
        </article>
      );
    }

    return (
      <article
        key={item.id}
        className={`loc-card${isCompactCards ? ' loc-card-compact' : ''}`}
        data-loc-card
        data-active={isActive ? 'true' : undefined}
        data-site-rect
        onClick={() => setActiveId(item.id)}
      >
        <div className="loc-pin" aria-hidden="true">
          <MapPin size={18} strokeWidth={1.85} />
        </div>
        <div className="loc-meta">
          {itemField(item, 'name', 'loc-name')}
          {showAddress && itemField(item, 'address', 'loc-addr')}
          {(showPhone || showHours) && (
            <div className="loc-info">
              {showPhone && (
                <div className="loc-meta-row">
                  <Phone size={14} strokeWidth={1.7} aria-hidden="true" />
                  {itemField(item, 'phone', 'loc-meta-text')}
                </div>
              )}
              {showHours && (
                <div className="loc-meta-row">
                  <Clock size={14} strokeWidth={1.7} aria-hidden="true" />
                  {itemField(item, 'hours', 'loc-meta-text')}
                </div>
              )}
            </div>
          )}
        </div>
      </article>
    );
  };

  const renderMap = (extraClass = '') => (
    <div className={`loc-map${extraClass ? ` ${extraClass}` : ''}`} data-site-rect>
      {safeMapUrl ? (
        <iframe
          className="loc-map-iframe"
          src={safeMapUrl}
          title="Карта центров"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
      ) : block.mapImage ? (
        <img className="loc-map-img" src={block.mapImage} alt="Карта центров" />
      ) : (
        <div className="loc-mapph">
          <div className="loc-mapgrid" aria-hidden="true" />
          <div className="loc-mapph-center">
            <div className="loc-mappin" aria-hidden="true">
              <MapPin size={30} strokeWidth={2} />
            </div>
            <span className="loc-mapph-badge">
              карта центров · вставьте ссылку Яндекс / 2ГИС
            </span>
          </div>
        </div>
      )}
    </div>
  );

  const renderBody = () => {
    if (block.layout === 'cards') {
      return <div className="loc-cards">{block.items.map(renderCard)}</div>;
    }

    if (block.layout === 'top') {
      return (
        <div className="loc-top-wrap">
          {renderMap('loc-map-top')}
          <div className="loc-cards">{block.items.map(renderCard)}</div>
        </div>
      );
    }

    if (block.layout === 'overlay') {
      return (
        <div className="loc-overlay-wrap">
          {renderMap('loc-map-overlay')}
          <div className="loc-overlay-panel">
            <div className="loc-list">{block.items.map(renderCard)}</div>
          </div>
        </div>
      );
    }

    if (block.layout === 'left') {
      return (
        <div className="loc-grid loc-grid-rev">
          {renderMap()}
          <div className="loc-list">{block.items.map(renderCard)}</div>
        </div>
      );
    }

    return (
      <div className="loc-grid">
        <div className="loc-list">{block.items.map(renderCard)}</div>
        {renderMap()}
      </div>
    );
  };

  return (
    <section
      className="loc-block"
      style={sectionStyle}
      data-block-id={block.id}
      data-block-type="locations"
      data-layout={block.layout}
      data-theme={block.theme ?? 'auto'}
      data-spacing={block.spacing}
      data-width={block.contentWidth}
      data-hidden={block.hidden ? 'true' : undefined}
    >
      {toolbar}
      {block.hidden && (
        <div className="loc-hidden-badge">
          <EyeOff size={14} />
          Скрыт
        </div>
      )}

      <div className="loc-wrap">
        <div className="loc-inner">
          <div className="loc-head">
            {showEyebrow &&
              slot(
                'eyebrow',
                <div className="loc-eyebrow-row">
                  <MapPin size={15} strokeWidth={1.85} className="loc-eyebrow-icon" aria-hidden="true" />
                  {text('eyebrow', 'loc-eyebrow')}
                </div>,
              )}
            {slot('title', text('title', 'loc-title'))}
            {showSubtitle && slot('subtitle', text('subtitle', 'loc-subtitle'))}
          </div>

          {slot('content', renderBody(), { fullWidth: true })}
        </div>
      </div>
    </section>
  );
}
