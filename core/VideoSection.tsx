import { useState, type CSSProperties, type ReactNode } from 'react';
import { EyeOff, Play } from 'lucide-react';
import { buildSiteStyleVars } from './siteStyle';
import {
  DEFAULT_VIDEO_PLACEHOLDER,
  extractVideoYoutubeId,
  getVideoEmbedUrl,
  getVideoYoutubeThumbUrl,
  isDirectVideoUrl,
} from './videoDefaults';
import type { SiteStyle, VideoBlock, VideoElementId, VideoTextId } from './types';
import './video.css';

export interface VideoSlots {
  renderText?: (id: VideoTextId, className: string) => ReactNode;
  renderElement?: (
    id: VideoElementId,
    node: ReactNode,
    extra?: { fullWidth?: boolean; lockAspectRatio?: boolean },
  ) => ReactNode;
  toolbar?: ReactNode;
  siteStyle?: SiteStyle;
  editorMode?: boolean;
}

interface Props extends VideoSlots {
  block: VideoBlock;
}

function stripHtmlText(html: string): string {
  return html.replace(/<[^>]+>/g, '').replace(/&nbsp;/gi, ' ').trim();
}

export function VideoSection({
  block,
  renderText,
  renderElement,
  toolbar,
  siteStyle,
  editorMode = false,
}: Props) {
  const [playing, setPlaying] = useState(false);

  const text =
    renderText ??
    ((id: VideoTextId, className: string) => (
      <div className={className} dangerouslySetInnerHTML={{ __html: block.content[id] }} />
    ));

  const slot =
    renderElement ??
    ((id: VideoElementId, node: ReactNode, extra?: { fullWidth?: boolean }) => {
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
        <div
          className="vid-item-slot"
          data-cv-el={id}
          data-resized={s ? 'true' : undefined}
        >
          <div
            className="vid-item-box"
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

  const showTitle = editorMode || stripHtmlText(block.content.title).length > 0;
  const showSubtitle = editorMode || stripHtmlText(block.content.subtitle).length > 0;

  const rawVideoUrl = block.videoUrl.trim();
  const directVideo = isDirectVideoUrl(rawVideoUrl);
  const embedUrl = directVideo ? null : getVideoEmbedUrl(rawVideoUrl);
  const ytId = extractVideoYoutubeId(rawVideoUrl);
  const videoPoster = block.poster.trim() || (ytId ? getVideoYoutubeThumbUrl(ytId) : '');
  const isPlayable = Boolean(directVideo || embedUrl || /^https?:\/\//i.test(rawVideoUrl));

  const handlePlay = () => {
    if (editorMode) return;
    if (directVideo || embedUrl) {
      setPlaying(true);
      return;
    }
    if (/^https?:\/\//i.test(rawVideoUrl)) {
      window.open(rawVideoUrl, '_blank', 'noopener,noreferrer');
    }
  };

  const playerNode = (
    <div className="vid-player-shell">
      <div className="vid-player" data-site-rect>
        {!editorMode && playing && directVideo ? (
          <video
            className="vid-video-el"
            src={rawVideoUrl}
            poster={videoPoster || undefined}
            controls
            autoPlay
            playsInline
          />
        ) : !editorMode && playing && embedUrl ? (
          <iframe
            className="vid-iframe"
            src={embedUrl}
            title="Видео"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
            allowFullScreen
          />
        ) : (
          <button
            type="button"
            className="vid-trigger"
            data-vid-play=""
            data-vid-direct={directVideo ? 'true' : 'false'}
            data-vid-embed-url={embedUrl ?? ''}
            data-vid-raw-url={rawVideoUrl}
            data-vid-poster={videoPoster}
            data-playable={isPlayable ? 'true' : 'false'}
            aria-label="Воспроизвести видео"
            onClick={(e) => {
              if (!editorMode) {
                e.stopPropagation();
                handlePlay();
              }
            }}
          >
            {videoPoster ? (
              <>
                <img className="vid-poster-img" src={videoPoster} alt="Обложка видео" />
                <span className="vid-poster-scrim" aria-hidden="true" />
              </>
            ) : (
              <div className="vid-ph" aria-hidden="true">
                <span className="vid-ph-pill">{DEFAULT_VIDEO_PLACEHOLDER}</span>
              </div>
            )}

            <span className="vid-play-wrap" aria-hidden="true">
              <span className="vid-play-btn">
                <Play size={34} strokeWidth={1.75} />
              </span>
            </span>
          </button>
        )}
      </div>
    </div>
  );

  return (
    <section
      className="vid-block"
      style={sectionStyle}
      data-block-id={block.id}
      data-block-type="video"
      data-theme={block.theme ?? 'auto'}
      data-ratio={block.aspectRatio}
      data-player-width={block.playerWidth}
      data-width={block.contentWidth}
      data-spacing={block.spacing}
      data-hidden={block.hidden ? 'true' : undefined}
    >
      {toolbar}

      {block.hidden && (
        <span className="vid-hidden-badge" aria-hidden="true">
          <EyeOff size={12} /> Скрыт
        </span>
      )}

      <div className="vid-wrap">
        <div className="vid-inner">
          {(showTitle || showSubtitle) && (
            <div className="vid-head">
              {showTitle && slot('title', text('title', 'vid-title'))}
              {showSubtitle && slot('subtitle', text('subtitle', 'vid-subtitle'))}
            </div>
          )}

          {slot('player', playerNode, { fullWidth: true })}
        </div>
      </div>
    </section>
  );
}
