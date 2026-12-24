import { useState, type CSSProperties, type ReactNode } from 'react';
import { EyeOff, Play } from 'lucide-react';
import { buildSiteStyleVars, isValidHexColor, normalizeHexColor } from './siteStyle';
import {
  extractYoutubeId,
  getYoutubeEmbedUrl,
  getYoutubeThumbUrl,
} from './videoReviewsDefaults';
import type {
  SiteStyle,
  VideoReviewItem,
  VideoReviewsBlock,
  VideoReviewsElementId,
  VideoReviewsTextId,
} from './types';
import './videoReviews.css';

export interface VideoReviewsSlots {
  renderText?: (id: VideoReviewsTextId, className: string) => ReactNode;
  renderElement?: (
    id: VideoReviewsElementId,
    node: ReactNode,
    extra?: { fullWidth?: boolean },
  ) => ReactNode;
  toolbar?: ReactNode;
  siteStyle?: SiteStyle;
  editorMode?: boolean;
}

interface Props extends VideoReviewsSlots {
  block: VideoReviewsBlock;
}

function stripHtmlText(html: string): string {
  return html.replace(/<[^>]+>/g, '').replace(/&nbsp;/gi, ' ').trim();
}

export function VideoReviewsSection({
  block,
  renderText,
  renderElement,
  toolbar,
  siteStyle,
  editorMode = false,
}: Props) {
  const [playingIds, setPlayingIds] = useState<Record<string, boolean>>({});

  const text =
    renderText ??
    ((id: VideoReviewsTextId, className: string) => (
      <div className={className} dangerouslySetInnerHTML={{ __html: block.content[id] }} />
    ));

  const slot =
    renderElement ??
    ((id: VideoReviewsElementId, node: ReactNode, extra?: { fullWidth?: boolean }) => {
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
        <div className="vr-item-slot" data-cv-el={id} data-resized={s ? 'true' : undefined}>
          <div
            className="vr-item-box"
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
                '--vr-accent-override': customAccent,
                '--vr-accent-fg-override': '#ffffff',
              }
            : {}),
        } as CSSProperties)
      : undefined;

  const showTitle = editorMode || stripHtmlText(block.content.title).length > 0;
  const showSubtitle = stripHtmlText(block.content.subtitle).length > 0;

  const handlePlay = (item: VideoReviewItem) => {
    if (editorMode) return;
    const ytId = extractYoutubeId(item.videoUrl);
    if (ytId) {
      setPlayingIds((prev) => ({ ...prev, [item.id]: true }));
      return;
    }
    const rawUrl = item.videoUrl.trim();
    if (/^https?:\/\//i.test(rawUrl)) {
      window.open(rawUrl, '_blank', 'noopener,noreferrer');
    }
  };

  const renderCard = (item: VideoReviewItem) => {
    const ytId = extractYoutubeId(item.videoUrl);
    const isPlaying = !editorMode && Boolean(ytId && playingIds[item.id]);
    const coverSrc = item.cover.trim() || (ytId ? getYoutubeThumbUrl(ytId) : '');
    const isPlayable = Boolean(ytId || /^https?:\/\//i.test(item.videoUrl.trim()));

    return (
      <article key={item.id} className="vr-card" data-site-rect>
        <div className="vr-frame" data-vr-frame="">
          {isPlaying && ytId ? (
            <iframe
              className="vr-iframe"
              src={getYoutubeEmbedUrl(ytId)}
              title={item.name || 'Видео-отзыв'}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          ) : (
            <button
              type="button"
              className="vr-frame-btn"
              data-vr-play=""
              data-vr-youtube-id={ytId ?? ''}
              data-vr-url={item.videoUrl.trim()}
              data-vr-title={item.name || 'Видео-отзыв'}
              data-playable={isPlayable ? 'true' : 'false'}
              aria-label={`Смотреть видео-отзыв: ${item.name || 'видео'}`}
              onClick={() => handlePlay(item)}
            >
              {coverSrc ? (
                <>
                  <img className="vr-cover-img" src={coverSrc} alt={item.name || 'Обложка видео'} />
                  <span className="vr-cover-scrim" aria-hidden="true" />
                </>
              ) : (
                <div className="vr-ph" aria-hidden="true">
                  <span className="vr-ph-pill">обложка видео</span>
                </div>
              )}

              <span className="vr-play-wrap" aria-hidden="true">
                <span className="vr-play">
                  <Play size={22} strokeWidth={1.75} />
                </span>
              </span>
            </button>
          )}
        </div>

        <div className="vr-body">
          <div className="vr-name">{item.name}</div>
          {item.role && <div className="vr-role">{item.role}</div>}
        </div>
      </article>
    );
  };

  const listNode =
    block.items.length === 0 ? (
      <div className="vr-empty">Добавьте видео-отзывы в панели настроек справа</div>
    ) : block.layout === 'carousel' ? (
      <div className="vr-carousel">{block.items.map(renderCard)}</div>
    ) : (
      <div className="vr-grid">{block.items.map(renderCard)}</div>
    );

  return (
    <section
      className="vr-block"
      data-block-id={block.id}
      data-block-type="videoReviews"
      data-layout={block.layout}
      data-theme={block.theme ?? 'auto'}
      data-spacing={block.spacing}
      data-width={block.contentWidth}
      data-hidden={block.hidden ? 'true' : undefined}
      style={sectionStyle}
    >
      {toolbar}

      {block.hidden && (
        <div className="vr-hidden-badge">
          <EyeOff size={13} />
          Блок скрыт — не виден в превью и публикации
        </div>
      )}

      <div className="vr-wrap">
        <div className="vr-inner">
          <div className="vr-stack">
            {(showTitle || showSubtitle) && (
              <div className="vr-head">
                {showTitle && slot('title', text('title', 'vr-title'))}
                {showSubtitle && slot('subtitle', text('subtitle', 'vr-subtitle'))}
              </div>
            )}

            <div className="vr-content-wrap">
              {slot('list', listNode, { fullWidth: true })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
