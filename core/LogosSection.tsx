import type { CSSProperties, HTMLAttributes, ReactNode } from 'react';
import { cx } from './cx';
import type {
  LogosBlock,
  LogosElementId,
  LogosItem,
  LogosTextId,
} from './types';

export interface LogosSectionProps {
  block: LogosBlock;
  renderText?: (key: LogosTextId, className: string) => ReactNode;
  renderItem?: (item: LogosItem, duplicate?: boolean) => ReactNode;
  renderElement?: (
    id: LogosElementId,
    node: ReactNode,
    extra?: { fullWidth?: boolean; lockAspectRatio?: boolean },
  ) => ReactNode;
  className?: string;
  wrapperProps?: HTMLAttributes<HTMLElement>;
  children?: ReactNode;
}

function defaultRenderText(block: LogosBlock, key: LogosTextId, className: string) {
  return <div className={className} dangerouslySetInnerHTML={{ __html: block.content[key] }} />;
}

function hasText(html: string): boolean {
  return html.replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ').trim().length > 0;
}

function defaultRenderItem(item: LogosItem) {
  if (item.image) {
    return (
      <img
        className="lg-card-img"
        src={item.image}
        alt={item.name || 'Логотип партнёра'}
        loading="lazy"
      />
    );
  }
  return <span className="lg-card-name">{item.name || 'Партнёр'}</span>;
}

export function LogosSection({
  block,
  renderText,
  renderItem,
  renderElement,
  className,
  wrapperProps,
  children,
}: LogosSectionProps) {
  const txt = (key: LogosTextId, cls: string) =>
    renderText ? renderText(key, cls) : defaultRenderText(block, key, cls);

  const itemContent = (item: LogosItem, duplicate = false) =>
    renderItem ? renderItem(item, duplicate) : defaultRenderItem(item);

  const wrapEl = (
    id: LogosElementId,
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
        className="lg-item-slot"
        data-cv-el={id}
        data-resized={hasSize ? 'true' : undefined}
      >
        <div
          className="lg-item-box"
          data-full={extra?.fullWidth ? 'true' : undefined}
          style={Object.keys(style).length ? style : undefined}
        >
          {node}
        </div>
      </div>
    );
  };

  const showLabel = renderText !== undefined || hasText(block.content.label);
  const marqueeDuration = Math.max(16, block.items.length * 4);

  const logosNode =
    block.layout === 'marquee' ? (
      <div
        className="lg-marquee"
        style={{ '--lg-marquee-duration': `${marqueeDuration}s` } as CSSProperties}
      >
        <div className="lg-track">
          <div className="lg-group">
            {block.items.map((item) => (
              <div key={item.id} className="lg-card lg-card-marquee">
                {itemContent(item, false)}
              </div>
            ))}
          </div>
          <div className="lg-group" aria-hidden="true">
            {block.items.map((item) => (
              <div key={`dup-${item.id}`} className="lg-card lg-card-marquee">
                {itemContent(item, true)}
              </div>
            ))}
          </div>
        </div>
      </div>
    ) : (
      <div className="lg-grid">
        {block.items.map((item) => (
          <div key={item.id} className="lg-card lg-card-grid">
            {itemContent(item, false)}
          </div>
        ))}
      </div>
    );

  return (
    <section
      {...wrapperProps}
      className={cx('lg-block', className, wrapperProps?.className)}
      data-theme={block.theme ?? 'auto'}
      data-layout={block.layout}
      data-spacing={block.spacing}
      data-grayscale={block.grayscale ? 'true' : 'false'}
    >
      {children}
      <div className="lg-wrap">
        <div className="lg-inner">
          {showLabel && (
            <div className="lg-head">{wrapEl('label', txt('label', 'lg-label'))}</div>
          )}
          <div className="lg-body">
            {wrapEl('logos', logosNode, { fullWidth: true })}
          </div>
        </div>
      </div>
    </section>
  );
}
