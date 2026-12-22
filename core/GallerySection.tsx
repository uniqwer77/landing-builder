import { useState, type CSSProperties, type ReactNode } from 'react';
import { EyeOff } from 'lucide-react';
import { buildSiteStyleVars } from './siteStyle';
import type {
  GalleryAspect,
  GalleryBlock,
  GalleryElementId,
  GalleryItem,
  GalleryTextId,
  SiteStyle,
} from './types';
import './gallery.css';

export interface GallerySlots {
  renderText?: (id: GalleryTextId, className: string) => ReactNode;
  renderElement?: (
    id: GalleryElementId,
    node: ReactNode,
    extra?: { fullWidth?: boolean; lockAspectRatio?: boolean },
  ) => ReactNode;
  toolbar?: ReactNode;
  siteStyle?: SiteStyle;
  editorMode?: boolean;
}

interface Props extends GallerySlots {
  block: GalleryBlock;
}

const ASPECT_RATIO_VALUE: Record<GalleryAspect, string> = {
  '1:1': '1 / 1',
  '4:3': '4 / 3',
  '3:2': '3 / 2',
  '16:9': '16 / 9',
};

function stripHtmlText(html: string): string {
  return html.replace(/<[^>]+>/g, '').replace(/&nbsp;/gi, ' ').trim();
}

function ChevronIcon({ dir }: { dir: 'left' | 'right' }) {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 20 20"
      fill="none"
      aria-hidden="true"
    >
      <path
        d={dir === 'left' ? 'M12.5 5L7.5 10L12.5 15' : 'M7.5 5L12.5 10L7.5 15'}
        stroke="currentColor"
        strokeWidth="1.83333"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function GalleryPhotoContent({ item, index }: { item: GalleryItem; index: number }) {
  const label = item.caption.trim() || `фото ${index + 1}`;
  if (item.image) {
    return <img className="gal-img" src={item.image} alt={label} title={label} loading="lazy" />;
  }
  return (
    <div className="gal-ph">
      <span className="gal-ph-badge">{label}</span>
    </div>
  );
}

export function GallerySection({
  block,
  renderText,
  renderElement,
  toolbar,
  siteStyle,
  editorMode = false,
}: Props) {
  const [slideIndex, setSlideIndex] = useState(0);
  const items = block.items;
  const total = items.length;
  const safeIndex = total > 0 ? ((slideIndex % total) + total) % total : 0;

  const text =
    renderText ??
    ((id: GalleryTextId, className: string) => (
      <div className={className} dangerouslySetInnerHTML={{ __html: block.content[id] }} />
    ));

  const slot =
    renderElement ??
    ((id: GalleryElementId, node: ReactNode, extra?: { fullWidth?: boolean }) => {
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
        <div className="gal-item-slot" data-cv-el={id} data-resized={s ? 'true' : undefined}>
          <div
            className="gal-item-box"
            data-full={extra?.fullWidth ? 'true' : undefined}
            style={boxStyle}
          >
            {node}
          </div>
        </div>
      );
    });

  const sectionStyle: CSSProperties = {
    ...(siteStyle ? (buildSiteStyleVars(siteStyle) as CSSProperties) : {}),
    '--gal-cols': String(block.columns),
    '--gal-gap': `${block.gap}px`,
    '--gal-aspect': ASPECT_RATIO_VALUE[block.aspect] ?? '4 / 3',
  } as CSSProperties;

  const showTitle = editorMode || stripHtmlText(block.content.title).length > 0;
  const showSubtitle = editorMode || stripHtmlText(block.content.subtitle).length > 0;

  const goTo = (next: number) => {
    if (total <= 1) return;
    setSlideIndex(((next % total) + total) % total);
  };

  let galleryNode: ReactNode;
  if (block.layout === 'slider') {
    galleryNode = (
      <div className="gal-slider">
        <div className="gal-slider-vp" data-gal-vp>
          <div
            className="gal-slider-track"
            data-gal-track
            style={{ '--gal-index': String(safeIndex) } as CSSProperties}
          >
            {items.map((item, idx) => (
              <div key={item.id} className="gal-slide" data-gal-slide data-site-rect>
                <GalleryPhotoContent item={item} index={idx} />
              </div>
            ))}
          </div>

          {total > 1 && (
            <>
              <button
                type="button"
                className="gal-nav gal-nav-prev"
                data-gal-prev
                aria-label="Предыдущее фото"
                onClick={(e) => {
                  e.stopPropagation();
                  goTo(safeIndex - 1);
                }}
              >
                <ChevronIcon dir="left" />
              </button>
              <button
                type="button"
                className="gal-nav gal-nav-next"
                data-gal-next
                aria-label="Следующее фото"
                onClick={(e) => {
                  e.stopPropagation();
                  goTo(safeIndex + 1);
                }}
              >
                <ChevronIcon dir="right" />
              </button>
            </>
          )}
        </div>

        {total > 1 && (
          <div className="gal-dots" role="tablist" aria-label="Слайды галереи">
            {items.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                className="gal-dot"
                data-gal-dot
                data-active={idx === safeIndex ? 'true' : undefined}
                aria-selected={idx === safeIndex}
                aria-label={`Фото ${idx + 1}`}
                onClick={(e) => {
                  e.stopPropagation();
                  goTo(idx);
                }}
              />
            ))}
          </div>
        )}
      </div>
    );
  } else if (block.layout === 'masonry') {
    galleryNode = (
      <div className="gal-masonry">
        {items.map((item, idx) => (
          <div key={item.id} className="gal-item gal-masonry-item" data-site-rect>
            <GalleryPhotoContent item={item} index={idx} />
          </div>
        ))}
      </div>
    );
  } else {
    galleryNode = (
      <div className="gal-grid">
        {items.map((item, idx) => (
          <div key={item.id} className="gal-item gal-grid-item" data-site-rect>
            <GalleryPhotoContent item={item} index={idx} />
          </div>
        ))}
      </div>
    );
  }

  return (
    <section
      className="gal-block"
      style={sectionStyle}
      data-block-id={block.id}
      data-block-type="gallery"
      data-layout={block.layout}
      data-cols={block.columns}
      data-aspect={block.aspect}
      data-theme={block.theme ?? 'auto'}
      data-spacing={block.spacing}
      data-width={block.contentWidth}
      data-hidden={block.hidden ? 'true' : undefined}
    >
      {toolbar}
      {block.hidden && (
        <div className="gal-hidden-badge">
          <EyeOff size={14} />
          Скрыт
        </div>
      )}

      <div className="gal-wrap">
        <div className="gal-inner">
          {(showTitle || showSubtitle) && (
            <div className="gal-head">
              {showTitle && slot('title', text('title', 'gal-title'))}
              {showSubtitle && slot('subtitle', text('subtitle', 'gal-subtitle'))}
            </div>
          )}

          {slot('gallery', galleryNode, { fullWidth: true })}
        </div>
      </div>
    </section>
  );
}
