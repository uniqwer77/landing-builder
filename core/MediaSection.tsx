import { useState, type CSSProperties, type ReactNode } from 'react';
import { EyeOff, Play } from 'lucide-react';
import { buildSiteStyleVars } from './siteStyle';
import {
  extractYoutubeVideoId,
  getMediaVideoEmbedUrl,
  getYoutubeThumbUrl,
} from './mediaDefaults';
import type {
  MediaBlock,
  MediaElementId,
  MediaPhotoItem,
  MediaTextId,
  SiteStyle,
} from './types';
import './media.css';

export interface MediaSlots {
  renderText?: (id: MediaTextId, className: string) => ReactNode;
  renderElement?: (
    id: MediaElementId,
    node: ReactNode,
    extra?: { fullWidth?: boolean; lockAspectRatio?: boolean },
  ) => ReactNode;
  toolbar?: ReactNode;
  siteStyle?: SiteStyle;
  editorMode?: boolean;
}

interface Props extends MediaSlots {
  block: MediaBlock;
}

function stripHtmlText(html: string): string {
  return html.replace(/<[^>]+>/g, '').replace(/&nbsp;/gi, ' ').trim();
}

function ChevronIcon({ dir }: { dir: 'left' | 'right' }) {
  return (
    <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
      <path
        d={dir === 'left' ? 'M13.75 5.5L8.25 11L13.75 16.5' : 'M8.25 5.5L13.75 11L8.25 16.5'}
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function MediaPhotoContent({ item, index }: { item: MediaPhotoItem; index: number }) {
  const label = item.caption.trim() || `фото с занятия ${index + 1}`;
  if (item.image) {
    return <img className="med-img" src={item.image} alt={label} title={label} loading="lazy" />;
  }
  return (
    <div className="med-ph">
      <span className="med-ph-badge">{label}</span>
    </div>
  );
}

export function MediaSection({
  block,
  renderText,
  renderElement,
  toolbar,
  siteStyle,
  editorMode = false,
}: Props) {
  const [playing, setPlaying] = useState(false);
  const [slideIndex, setSlideIndex] = useState(0);

  const photos = block.photos;
  const total = photos.length;
  const safeIndex = total > 0 ? ((slideIndex % total) + total) % total : 0;

  const text =
    renderText ??
    ((id: MediaTextId, className: string) => (
      <div className={className} dangerouslySetInnerHTML={{ __html: block.content[id] }} />
    ));

  const slot =
    renderElement ??
    ((id: MediaElementId, node: ReactNode, extra?: { fullWidth?: boolean }) => {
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
        <div className="med-item-slot" data-cv-el={id} data-resized={s ? 'true' : undefined}>
          <div
            className="med-item-box"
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
  const showTitle = editorMode || stripHtmlText(block.content.title).length > 0;
  const showSubtitle = editorMode || stripHtmlText(block.content.subtitle).length > 0;

  const rawVideoUrl = block.videoUrl.trim();
  const embedUrl = getMediaVideoEmbedUrl(rawVideoUrl);
  const ytId = extractYoutubeVideoId(rawVideoUrl);
  const videoPoster = block.videoPreview.trim() || (ytId ? getYoutubeThumbUrl(ytId) : '');
  const isPlayable = Boolean(embedUrl || /^https?:\/\//i.test(rawVideoUrl));

  const handleVideoPlay = () => {
    if (editorMode) return;
    if (embedUrl) {
      setPlaying(true);
      return;
    }
    if (/^https?:\/\//i.test(rawVideoUrl)) {
      window.open(rawVideoUrl, '_blank', 'noopener,noreferrer');
    }
  };

  const renderVideoBox = () => (
    <div className="med-video" data-site-rect>
      {!editorMode && playing && embedUrl ? (
        <iframe
          className="med-video-iframe"
          src={embedUrl}
          title="Видео с занятия"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
          allowFullScreen
        />
      ) : (
        <button
          type="button"
          className="med-video-trigger"
          data-med-play=""
          data-med-embed-url={embedUrl ?? ''}
          data-med-raw-url={rawVideoUrl}
          data-playable={isPlayable ? 'true' : 'false'}
          aria-label="Смотреть видео с занятия"
          onClick={(e) => {
            if (!editorMode) {
              e.stopPropagation();
              handleVideoPlay();
            }
          }}
        >
          {videoPoster ? (
            <>
              <img className="med-video-img" src={videoPoster} alt="Превью видео" />
              <span className="med-video-scrim" aria-hidden="true" />
            </>
          ) : (
            <div className="med-video-ph" aria-hidden="true">
              <span className="med-video-ph-pill">
                видео с занятия · вставьте ссылку YouTube / VK / Rutube
              </span>
            </div>
          )}

          <span className="med-play-wrap" aria-hidden="true">
            <span className="med-play-btn">
              <Play size={28} strokeWidth={1.75} />
            </span>
          </span>
        </button>
      )}
    </div>
  );

  const goTo = (next: number) => {
    if (total <= 1) return;
    setSlideIndex(((next % total) + total) % total);
  };

  let mediaContent: ReactNode = null;

  if (block.layout === 'videoGrid') {
    mediaContent = (
      <div className="med-video-grid-stack">
        {renderVideoBox()}
        {photos.length > 0 && (
          <div className="med-photo-grid">
            {photos.map((item, idx) => (
              <div key={item.id} className="med-photo" data-site-rect>
                <MediaPhotoContent item={item} index={idx} />
              </div>
            ))}
          </div>
        )}
      </div>
    );
  } else if (block.layout === 'split') {
    const splitPhotos = photos.slice(0, 4);
    mediaContent = (
      <div className="med-split">
        <div>{renderVideoBox()}</div>
        {splitPhotos.length > 0 && (
          <div className="med-split-grid">
            {splitPhotos.map((item, idx) => (
              <div key={item.id} className="med-photo" data-site-rect>
                <MediaPhotoContent item={item} index={idx} />
              </div>
            ))}
          </div>
        )}
      </div>
    );
  } else if (block.layout === 'gallery') {
    mediaContent = (
      <div className="med-masonry">
        {photos.map((item, idx) => (
          <div
            key={item.id}
            className="med-photo med-masonry-item"
            data-m={String(idx % 5)}
            data-site-rect
          >
            <MediaPhotoContent item={item} index={idx} />
          </div>
        ))}
      </div>
    );
  } else if (block.layout === 'carousel') {
    mediaContent = (
      <div className="med-car">
        <div className="med-car-stage">
          <div className="med-car-view" data-med-vp>
            <div
              className="med-car-track"
              data-med-track
              style={{ '--med-index': String(safeIndex) } as CSSProperties}
            >
              {photos.map((item, idx) => (
                <div key={item.id} className="med-car-slide" data-med-slide data-site-rect>
                  <MediaPhotoContent item={item} index={idx} />
                </div>
              ))}
            </div>
          </div>

          {total > 1 && (
            <>
              <button
                type="button"
                className="med-car-nav med-car-prev"
                data-med-prev
                aria-label="Назад"
                onClick={(e) => {
                  e.stopPropagation();
                  goTo(safeIndex - 1);
                }}
              >
                <ChevronIcon dir="left" />
              </button>
              <button
                type="button"
                className="med-car-nav med-car-next"
                data-med-next
                aria-label="Вперёд"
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
          <div className="med-car-dots" role="tablist" aria-label="Слайды">
            {photos.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                className="med-car-dot"
                data-med-dot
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
  }

  return (
    <section
      className="med-block"
      style={sectionStyle}
      data-block-id={block.id}
      data-block-type="media"
      data-layout={block.layout}
      data-theme={block.theme ?? 'auto'}
      data-spacing={block.spacing}
      data-width={block.contentWidth}
      data-hidden={block.hidden ? 'true' : undefined}
    >
      {toolbar}
      {block.hidden && (
        <div className="med-hidden-badge">
          <EyeOff size={14} />
          Скрыт
        </div>
      )}

      <div className="med-wrap">
        <div className="med-inner">
          {(showEyebrow || showTitle || showSubtitle) && (
            <div className="med-head">
              {showEyebrow && slot('eyebrow', text('eyebrow', 'med-eyebrow'))}
              {showTitle && slot('title', text('title', 'med-title'))}
              {showSubtitle && slot('subtitle', text('subtitle', 'med-subtitle'))}
            </div>
          )}

          {block.layout !== 'auto' &&
            slot('media', mediaContent, { fullWidth: true })}
        </div>
      </div>

      {block.layout === 'auto' && photos.length > 0 && (
        <div className="med-auto-rail" aria-label="Лента фотографий">
          <div className="med-auto-track">
            {[0, 1].map((dup) =>
              photos.map((item, idx) => (
                <div
                  key={`${dup}-${item.id}`}
                  className="med-auto-item"
                  aria-hidden={dup === 1 ? 'true' : undefined}
                >
                  <div className="med-photo" data-site-rect>
                    <MediaPhotoContent item={item} index={idx} />
                  </div>
                </div>
              )),
            )}
          </div>
        </div>
      )}
    </section>
  );
}
