import type { CSSProperties, HTMLAttributes, ReactNode } from 'react';
import { Map as MapIcon } from 'lucide-react';
import { cx } from './cx';
import type { MapBlock, MapElementId, MapTextId } from './types';

export interface MapSectionProps {
  block: MapBlock;
  renderText?: (key: MapTextId, className: string) => ReactNode;
  renderElement?: (
    id: MapElementId,
    node: ReactNode,
    extra?: { fullWidth?: boolean; lockAspectRatio?: boolean },
  ) => ReactNode;
  editorMode?: boolean;
  className?: string;
  wrapperProps?: HTMLAttributes<HTMLElement>;
  children?: ReactNode;
}

function defaultRenderText(block: MapBlock, key: MapTextId, className: string) {
  return <div className={className} dangerouslySetInnerHTML={{ __html: block.content[key] }} />;
}

function stripHtmlText(html: string): string {
  return html.replace(/<[^>]+>/g, '').replace(/&nbsp;/gi, ' ').trim();
}

/** Извлекает безопасный http(s) URL для iframe из HTML-кода <iframe> или прямой ссылки. */
export function extractSafeMapEmbedUrl(raw: string): string {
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

export function MapSection({
  block,
  renderText,
  renderElement,
  editorMode = false,
  className,
  wrapperProps,
  children,
}: MapSectionProps) {
  const txt = (key: MapTextId, cls: string) =>
    renderText ? renderText(key, cls) : defaultRenderText(block, key, cls);

  const wrapEl = (
    id: MapElementId,
    node: ReactNode,
    extra?: { fullWidth?: boolean; lockAspectRatio?: boolean },
  ) => {
    if (renderElement) return renderElement(id, node, extra);

    const offset = block.offsets[id];
    const size = block.sizes[id];
    const hasOffset = !!offset && (offset.x !== 0 || offset.y !== 0);
    const hasSize = !!size;

    const style: CSSProperties = {};
    if (hasOffset) {
      style.transform = `translate(${offset.x}px, ${offset.y}px)`;
    }
    if (hasSize) {
      style.width = `${size.width}px`;
      style.height = `${size.height}px`;
    }

    return (
      <div
        className="mp-item-slot"
        data-cv-el={id}
        data-resized={hasSize ? 'true' : undefined}
      >
        <div
          className="mp-item-box"
          data-full={extra?.fullWidth ? 'true' : undefined}
          style={Object.keys(style).length ? style : undefined}
        >
          {node}
        </div>
      </div>
    );
  };

  const isFull = block.view === 'full';
  const showCard = block.view !== 'only';
  const hasTitle = stripHtmlText(block.content.title).length > 0;
  const hasSubtitle = stripHtmlText(block.content.subtitle).length > 0;
  const hasAddress = stripHtmlText(block.content.address).length > 0;
  const hasHint = stripHtmlText(block.content.hint).length > 0;
  const hasButtonText = stripHtmlText(block.content.buttonText).length > 0;

  const showSectionHead = !isFull && (editorMode || hasTitle || hasSubtitle);
  const safeEmbedUrl = extractSafeMapEmbedUrl(block.embedCode);
  const plainAddress = stripHtmlText(block.content.address);
  const routeHref = plainAddress
    ? `https://yandex.ru/maps/?text=${encodeURIComponent(plainAddress)}`
    : 'https://yandex.ru/maps/';

  const routeButtonContent = (
    <>
      <MapIcon size={16} strokeWidth={1.6} className="mp-btn-icon" aria-hidden="true" />
      {txt('buttonText', 'mp-btn-label')}
    </>
  );

  const mapNode = (
    <div className="mp-map" data-site-rect={isFull ? undefined : ''}>
      {safeEmbedUrl ? (
        <iframe
          className={cx('mp-iframe', editorMode && 'mp-iframe-editor')}
          src={safeEmbedUrl}
          title={stripHtmlText(block.content.title) || 'Карта'}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
      ) : (
        <>
          <div className="mp-fake" aria-hidden="true" />
          <div className="mp-pin" aria-hidden="true">
            <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
              <path
                d="M24 6C16.268 6 10 12.268 10 20C10 30.5 24 44 24 44C24 44 38 30.5 38 20C38 12.268 31.732 6 24 6ZM24 25C21.2386 25 19 22.7614 19 20C19 17.2386 21.2386 15 24 15C26.7614 15 29 17.2386 29 20C29 22.7614 26.7614 25 24 25Z"
                fill="currentColor"
              />
            </svg>
          </div>
          <div className="mp-emb">вставьте embed-код карты</div>
        </>
      )}

      {showCard && (
        <div className="mp-card" data-site-rect>
          {isFull && (editorMode || hasTitle) && (
            <div className="mp-card-title-wrap">{txt('title', 'mp-card-title')}</div>
          )}
          {isFull && hasSubtitle && (
            <div className="mp-card-sub-wrap">{txt('subtitle', 'mp-card-sub')}</div>
          )}
          {(editorMode || hasAddress) && (
            <div className="mp-addr-wrap">{txt('address', 'mp-addr')}</div>
          )}
          {(editorMode || hasHint) && (
            <div className="mp-hint-wrap">{txt('hint', 'mp-hint')}</div>
          )}
          {(editorMode || hasButtonText) &&
            (editorMode ? (
              <div className="mp-btn cv-btn">{routeButtonContent}</div>
            ) : (
              <a
                className="mp-btn cv-btn"
                href={routeHref}
                target="_blank"
                rel="noopener noreferrer"
              >
                {routeButtonContent}
              </a>
            ))}
        </div>
      )}
    </div>
  );

  return (
    <section
      {...wrapperProps}
      className={cx('mp-block', className, wrapperProps?.className)}
      data-theme={block.theme ?? 'auto'}
      data-view={block.view}
      data-height={block.height}
      data-spacing={block.spacing}
    >
      {children}
      <div className="mp-wrap">
        {showSectionHead && (
          <div className="mp-head">
            {(editorMode || hasTitle) && wrapEl('title', txt('title', 'mp-title'))}
            {hasSubtitle && wrapEl('subtitle', txt('subtitle', 'mp-subtitle'))}
          </div>
        )}
        <div className="mp-body">{wrapEl('map', mapNode, { fullWidth: true })}</div>
      </div>
    </section>
  );
}
